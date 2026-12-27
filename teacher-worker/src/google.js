/* Checks a "Sign in with Google" ID token (a signed JWT) without any library.
   Google signs it with one of the keys published at CERTS_URL; we check the
   signature, that it was made for OUR client id, that it has not expired,
   and that Google has verified the e-mail address. */

const CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs";
let cache = { at: 0, keys: null };

function b64urlToBytes(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const b64urlJson = (s) => JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));

async function googleKeys(env, fresh) {
  /* Local tests only: DEV_JWKS holds a test key set, so no call to Google is needed. */
  if (env.DEV_JWKS) return JSON.parse(atob(env.DEV_JWKS)).keys; /* base64 of {"keys":[...]} */
  if (cache.keys && Date.now() - cache.at < (fresh ? 60_000 : 3600_000)) return cache.keys; /* fresh: at most one extra download a minute */
  const r = await fetch(CERTS_URL);
  if (!r.ok) throw new Error("Could not load Google keys");
  cache = { at: Date.now(), keys: (await r.json()).keys };
  return cache.keys;
}

export async function verifyGoogleIdToken(token, env, now = Math.floor(Date.now() / 1000)) {
  if (typeof token !== "string") throw new Error("No token");
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Bad token");
  const header = b64urlJson(parts[0]);
  const claims = b64urlJson(parts[1]);
  if (header.alg !== "RS256") throw new Error("Bad algorithm");

  let jwk = (await googleKeys(env)).find((k) => k.kid === header.kid);
  if (!jwk) jwk = (await googleKeys(env, true)).find((k) => k.kid === header.kid); /* Google has just changed its keys: ask again instead of refusing sign-ins for up to an hour */
  if (!jwk) throw new Error("Unknown key");
  const key = await crypto.subtle.importKey(
    "jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true },
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!ok) throw new Error("Bad signature");

  if (claims.iss !== "accounts.google.com" && claims.iss !== "https://accounts.google.com") throw new Error("Bad issuer");
  if (!env.GOOGLE_CLIENT_ID || claims.aud !== env.GOOGLE_CLIENT_ID) throw new Error("Wrong app");
  if (typeof claims.exp !== "number" || claims.exp < now - 60) throw new Error("Expired");
  if (claims.email_verified !== true && claims.email_verified !== "true") throw new Error("E-mail not verified");
  if (!claims.sub || !claims.email) throw new Error("Missing account");
  return { id: String(claims.sub), email: String(claims.email).toLowerCase(), name: String(claims.name || claims.given_name || "") };
}
