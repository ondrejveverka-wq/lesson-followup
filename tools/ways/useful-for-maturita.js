/* Which exercises on the site help which part of the maturita state test.
   0-9 = Part 1-10, 10 = Spelling, 11 = Change the word, 12 = Rewrite the sentence (10-12 train Parts 3 and 10), 13 = Words by theme.
   One exercise has ONE main place, so the parts add up to the total. */
const L={0:'wedding-photo-b1 old-photo-b1 house-viewing-b1 chef-b1 camping-b1 renovation-b1 class-trip-b1 places-tourist lost-tourist-b1 grandma-b1',
1:'eiffel-b1 shortest-war-b1 inventor-b1 monday-b1 hobby-b1 island-year-b1 night-train-b1 lost-meeting-b1 secret-recipe-b1 irregular-eiffel pvonoff-monday pvupdown-monday usedto-grandma adverbs-inventor tenses-yearoff',
2:'numbers-flats time-nighttrain errands-b1 viewing-b1 clinic-visit-b1 delay-b1 nouns-library',
3:'two-cafes-b1 saturday-plans-b1 after-film-b1 borrow-tent-b1 neighbours-b1 smalltalk-neighbours career-advice-b1 interview-advice-b1'};
const ONE={0:'mat-l1-everyday mat-l1-plans mat-l1-weekend mat-l1-town b1x-l1-home b1x-l1-travel b1x-l1-shopping b1x-l1-people',1:'mat-l2-bakery mat-l2-driver mat-l2-flatmates mat-l2-year-off b1x-l4-baker b1s-l4-swim b1x-l4-escape b1x-l4-referee',2:'mat-l3-lighthouse mat-l3-chocolate mat-l3-race mat-l3-library b1x-l3-club b1s-l3-club b1x-l3-nightwalk b1x-l3-radio',3:'mat-l4-daily mat-l4-short b1x-l2-short b1s-l2-short b1x-l2-friends b1x-l2-plans',
4:'mat-5-short mat-5-town mat-5-school mat-5-travel b1x-r1-notices-1 b1x-r1-notices-2 b1x-r1-notices-3 b1s-r1-school',5:'mat-6-farm mat-6-ferry mat-6-market mat-6-dice mat-6-island mat-6-swap mat-6-hostel',6:'mat-7-letters mat-7-translator mat-7-clock b1x-r3-clothes b1s-r3-dog b1x-r4-postbox b1s-r4-bake b1x-r3-late b1x-r4-shop b1x-r4-piano story-sixteen-minutes-b1 story-stuck-in-the-lift-b1',7:'mat-8-rooms mat-8-presents mat-8-volunteers mat-8-gifts mat-8-tours b1x-r2-courses b1s-r2-clubs b1x-r2-podcasts b1x-r2-jobs',
10:'spell-calls-licence-plates spell-calls-phone-numbers spell-calls-tracking'};
const BY={};for(const i in L)L[i].split(' ').forEach(s=>BY['listen-'+s]=+i);for(const i in ONE)ONE[i].split(' ').forEach(s=>BY[s]=+i);
/* grammar and words the state test asks for; the rest (business, accounting, lesson packs, names, advanced tenses) does not count */
const GRAM=/^(Present Perfect|Linking [Ww]ords.*|Prepositions.*|Conditionals.*|Passive voice|Gerund or infinitive|Phrasal verbs.*|Present perfect.*|Present tenses for the future|Past simple and past continuous|Modal verbs.*|Conjunctions.*|Yes, but only if…|Present simple.*|Relative clauses.*|too, enough.*|a few, a little.*|Question tags|both, either.*|Polite questions.*|Past perfect|Articles.*|Words \+ prepositions.*|when, as soon as.*|say or tell.*|Czech false friends|Typical Czech mistakes|Collocations.*|must, might.*|Step by step: present perfect.*|B1 Preliminary.*|Maturita.*|Why\? to.*|Common mistakes.*|Past continuous|Reported speech|Verbs with -ing or to|Adjectives and adverbs|Bored or boring|All, every.*|Still, yet.*|Dependent prepositions|During, for.*|To, for, so that|Would rather.*|Like, as.*|Quite, pretty.*|Worth doing.*|Irregular verbs|Be used to.*|Make or do|So, such.*|Wishes|Used to|Say, tell.*|False friends|Must be, might.*|Should, ought.*|Would|Unless, as long as.*|Countable.*|Both, either.*|In, on, .*|All English tenses|Short forms|Present continuous|Future forms|Articles|Comparatives.*|Word formation|Spelling rules)$/;
const WORDS=/^(Money and banking|School and education|Health: at the doctor's|Describing people.*|Work and jobs.*|Travel and holidays.*|Travel problems.*|Housing|Shopping|Family and relationships)$/;
const CHOOSE=['quiz','circle','sort'];
const DRILLS=/^drill-(feelings|family|money|environment|crime|holidays)/;
function place(slug,e){
  if(slug in BY)return BY[slug];
  if(/^words-.+-(quiz|gap)$/.test(slug))return /gap$/.test(slug)?10:13;
  if(e.level!=='B1')return -1;
  const p=e.pack||'';if(DRILLS.test(slug))return 13;if(!GRAM.test(p)&&!WORDS.test(p)||/business/i.test(p+e.title))return -1;
  if(WORDS.test(p)&&[...CHOOSE,'gap','write'].includes(e.type))return 13;
  if(p==='Spelling rules')return ['gap','write','quiz','circle'].includes(e.type)?10:-1;
  if(/^(Word formation|Adjectives and adverbs|Bored or boring|Common mistakes: bored)/.test(p)&&['gap','write','quiz','circle','sort'].includes(e.type))return 11;
  if(e.type==='write')return 12;
  if(e.type==='gap')return 9;
  return CHOOSE.includes(e.type)?8:-1;
}
module.exports={place};
