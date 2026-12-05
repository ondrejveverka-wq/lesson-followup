/* Step by step grammar (A1–B1). Each topic is one small thing, in three steps that get harder:
   Step 1 · Choose (circle the right form) → Step 2 · Write (whole sentences from a cue) → Step 3 · Conversation (a short true story).
   The rule shows after the student has tried (English + Czech). 🗣️ = a speaking question.
   Order of topics after a typical beginner–elementary course; every sentence written for this site. Added 6 Dec 2026. */
(function () {
const G = 'grammar';
const STEPS = 'step by step';
const ex = (o) => Object.assign({ area: G }, o, { tags: [STEPS].concat(o.tags || []) });
const ADD = {};
function pack(id, level, pack, tags, rule, s1, s2, s3) {
  ADD[id + '-1'] = ex({ type: 'circle', level, pack, tags, rule, title: 'Step 1 · Choose: ' + s1.title, description: s1.description, instructions: 'Tap the right form.', items: s1.items });
  ADD[id + '-2'] = ex({ type: 'write', level, pack, tags, rule, title: 'Step 2 · Write: ' + s2.title, description: s2.description, instructions: s2.instructions, items: s2.items, exact: s2.exact });
  ADD[id + '-3'] = ex({ type: 'dialogue', level, pack, tags, rule, title: 'Step 3 · Conversation: ' + s3.title, description: s3.description, instructions: s3.instructions || 'Write the missing words. The verb in brackets helps. Then read it out loud with a partner.', lines: s3.lines, ask: s3.ask });
}
const W = '➕ = positive, ➖ = negative, ❓ = question. ';

/* 1 · verb be */
pack('steps-be', 'A1', 'Step by step: verb be (am / is / are)', ['be'],
  { en: ['I am (I’m) · you / we / they are (you’re) · he / she / it is (he’s).', 'Negative: I’m not, isn’t, aren’t. Question: turn it round – Are you…? Is she…?'],
    cz: ['be = být. I am = já jsem, he is = on je, they are = oni jsou.', 'Otázka: sloveso jde dopředu – Are you tired? (Jsi unavený?)'] },
  { title: 'am, is or are?', description: 'I am, she is, they are – and the short forms.', items: [
    { text: 'I {am|is|are} from Brno.' },
    { text: 'My parents {are|is|am} teachers.' },
    { text: 'It {is|are|am} cold today.', ask: 'What is the weather like today where you are?' },
    { text: '{Are|Is|Am} you a student?' },
    { text: 'We {aren’t|isn’t|am not} at home. We’re at work.' },
    { text: 'My brother {isn’t|aren’t|not} married.' },
    { text: 'Where {is|are|am} your phone?' },
    { text: '{Is|Are|Am} your sister older than you?', ask: 'Have you got brothers or sisters? Are they older or younger?' },
  ] },
  { title: '➕ ➖ ❓ sentences with be', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➖ I / tired → I’m not tired.', items: [
    { sign: '+', prompt: 'she / a doctor', answer: ["She's a doctor.", 'She is a doctor.'] },
    { sign: '-', prompt: 'I / hungry', answer: ["I'm not hungry.", 'I am not hungry.'] },
    { sign: '?', prompt: 'you / from Prague', answer: ['Are you from Prague?'] },
    { sign: '-', prompt: 'they / at school today', answer: ["They aren't at school today.", "They're not at school today.", 'They are not at school today.'] },
    { sign: '?', prompt: 'it / expensive', answer: ['Is it expensive?'] },
    { sign: '+', prompt: 'we / late', answer: ["We're late.", 'We are late.'] },
    { sign: '?', prompt: 'where / your keys', answer: ['Where are your keys?'] },
    { sign: '-', prompt: 'my car / new', answer: ["My car isn't new.", "My car's not new.", 'My car is not new.'], ask: 'Is your phone new or old? Do you like it?' },
  ] },
  { title: 'Taller in summer?', description: 'A strange fact about the Eiffel Tower.', lines: [
    ['A', 'Look at this photo. {It’s|It is} (be) the Eiffel Tower in July.'],
    ['B', 'Wow. {Is} (be) it really taller in summer?'],
    ['A', 'Yes, it {is}! The metal {is} (be) hot, so it grows about fifteen centimetres.'],
    ['B', 'That’s crazy. {Are} (be) you sure?'],
    ['A', 'Yes, I {am}. {I’m|I am} (be) an engineer, remember?'],
    ['B', 'Ha! {You aren’t|You are not|You’re not} (be, ➖) an engineer, you’re a chef!'],
  ], ask: 'Tell your partner one surprising fact you know.' });

/* 2 · present simple I / you / we / they */
pack('steps-ps1', 'A1', 'Step by step: present simple I / you / we / they', ['present simple', 'do / does'],
  { en: ['I / you / we / they + verb: I work. Negative: don’t + verb: I don’t work.', 'Question: Do you work? Short answers: Yes, I do. / No, I don’t.'],
    cz: ['Přítomný čas prostý = co děláme normálně, pravidelně.', 'Zápor: don’t + sloveso. Otázka začíná Do: Do you like coffee?'] },
  { title: 'do or don’t?', description: 'I like, I don’t like, Do you like…?', items: [
    { text: 'I {don’t|doesn’t|not} eat meat.' },
    { text: '{Do|Does|Are} you work at the weekend?', ask: 'What do you do at the weekend?' },
    { text: 'We {live|lives|living} in a small flat.' },
    { text: 'They {don’t|aren’t|doesn’t} speak French.' },
    { text: 'Where {do|are|does} you work?' },
    { text: '"Do you like jazz?" "No, I {don’t|doesn’t|am not}."' },
    { text: 'My friends and I {play|plays|are play} football on Fridays.' },
    { text: 'What time {do|are|does} you get up?', ask: 'What time do you get up on Monday? And on Sunday?' },
  ] },
  { title: '➕ ➖ ❓ in the present simple', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➖ I / like tea → I don’t like tea.', items: [
    { sign: '+', prompt: 'I / drink coffee every day', answer: ['I drink coffee every day.'] },
    { sign: '-', prompt: 'we / have a car', answer: ["We don't have a car.", 'We do not have a car.'] },
    { sign: '?', prompt: 'you / like cooking', answer: ['Do you like cooking?'], ask: 'Do you like cooking? What do you cook?' },
    { sign: '-', prompt: 'they / watch TV', answer: ["They don't watch TV.", 'They do not watch TV.'] },
    { sign: '?', prompt: 'where / you / live', answer: ['Where do you live?'] },
    { sign: '+', prompt: 'my parents / work in a hospital', answer: ['My parents work in a hospital.'] },
    { sign: '?', prompt: 'what music / you / listen to', answer: ['What music do you listen to?'] },
    { sign: '-', prompt: 'I / understand this word', answer: ["I don't understand this word.", 'I do not understand this word.'] },
  ] },
  { title: 'No tips in Japan', description: 'Why a waiter ran after a tourist.', lines: [
    ['A', 'In Japan, people {don’t|do not} (tip, ➖) in restaurants.'],
    ['B', 'Really? {Do} you (know) why?'],
    ['A', 'They {think} (think) good service is normal. A tip is strange for them.'],
    ['B', 'So what {do} you (do) at the end?'],
    ['A', 'You {say} (say) thank you and you go. Some tourists {leave} (leave) money on the table…'],
    ['B', '…and the waiter {runs|run} after them with it!'],
  ], ask: 'Do people tip in your country? How much?' });

/* 3 · present simple he / she / it */
pack('steps-ps2', 'A1', 'Step by step: present simple he / she / it', ['present simple', 'do / does'],
  { en: ['he / she / it + verb + -s: she works, he watches, it goes, she has.', 'Negative: doesn’t + verb (no -s): she doesn’t work. Question: Does she work?'],
    cz: ['U he / she / it přidej -s: works, plays. Pozor: has, goes, watches.', 'V záporu a otázce už -s není: She doesn’t work. Does he play?'] },
  { title: 'works or work? does or do?', description: 'The -s, doesn’t and does.', items: [
    { text: 'My sister {works|work|working} in a bank.' },
    { text: 'He {doesn’t|don’t|isn’t} like football.' },
    { text: '{Does|Do|Is} your dad cook?', ask: 'Who cooks in your family?' },
    { text: 'She {watches|watchs|watch} TV every evening.' },
    { text: 'The shop {closes|close|closing} at six.' },
    { text: 'My boss {has|haves|have} three dogs.' },
    { text: 'Does he {live|lives|living} near here?' },
    { text: 'My grandma {goes|gos|go} swimming every morning.', ask: 'Do you know an older person with a great hobby?' },
  ] },
  { title: 'Change the sentence', description: 'I → she / he: change the verb.', instructions: 'Start with the new word. Change the verb. Example: I work in Prague. (She) → She works in Prague.', items: [
    { prompt: 'I go to the gym on Mondays.', start: 'My brother', answer: ['My brother goes to the gym on Mondays.'] },
    { prompt: 'We have two children.', start: 'She', answer: ['She has two children.'] },
    { prompt: "I don't eat fish.", start: 'My son', answer: ["My son doesn't eat fish.", 'My son does not eat fish.'] },
    { prompt: 'Do you speak German?', start: 'Does', answer: ['Does she speak German?', 'Does he speak German?'], hint: 'Does she / Does he…' },
    { prompt: 'They study at night.', start: 'He', answer: ['He studies at night.'] },
    { prompt: "We don't work on Saturdays.", start: 'My friend', answer: ["My friend doesn't work on Saturdays.", 'My friend does not work on Saturdays.'] },
    { prompt: 'I watch the news in the morning.', start: 'My dad', answer: ['My dad watches the news in the morning.'] },
    { prompt: 'Where do you live?', start: 'Where does', answer: ['Where does she live?', 'Where does he live?'] },
  ] },
  { title: 'Three hearts', description: 'Meet Tereza and the octopus.', lines: [
    ['A', 'What {does} your sister (do)?'],
    ['B', 'She {works} (work) at an aquarium. She {feeds} (feed) the octopus every morning.'],
    ['A', '{Does} it (like) her?'],
    ['B', 'Yes! It {opens} (open) its box and {takes} (take) the food from her hand.'],
    ['A', 'Cool. Is it true that an octopus {has} (have) three hearts?'],
    ['B', 'Yes, and its blood {is} (be) blue. My sister {doesn’t|does not} (get, ➖) bored at work!'],
  ], ask: 'Tell your partner about someone’s job. What does he or she do every day?' });

/* 4 · can / can't */
pack('steps-can', 'A1', 'Step by step: can / can’t', ['modal verbs', 'can'],
  { en: ['can + verb (no to, no -s): I can swim. She can drive.', 'Negative: can’t. Question: Can you…? – Yes, I can. / No, I can’t.'],
    cz: ['can = umět, moct. Po can není to ani -s: He can cook (ne can to cook).', 'Can I…? = Můžu…? (prosba)'] },
  { title: 'can, can’t or can to?', description: 'I can swim. Can you drive?', items: [
    { text: 'She {can speak|can to speak|cans speak} three languages.', ask: 'How many languages can you speak? Which one is the hardest?' },
    { text: 'I {can’t|don’t can|not can} swim very well.' },
    { text: '{Can you|Do you can|You can} play the guitar?' },
    { text: 'He can {drive|drives|to drive}, but he hasn’t got a car.' },
    { text: '"Can you cook?" "Yes, I {can|do|cook}."' },
    { text: '{Can I|Do I can|I can} open the window?' },
    { text: 'We {can’t|can’t to|don’t can} come tonight, sorry.' },
    { text: 'My cat {can|cans|can to} open the fridge!' },
  ] },
  { title: '➕ ➖ ❓ with can', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➖ I / ski → I can’t ski.', items: [
    { sign: '+', prompt: 'my son / read', answer: ['My son can read.'] },
    { sign: '-', prompt: 'I / sing', answer: ["I can't sing.", 'I cannot sing.', 'I can not sing.'], ask: 'Can you sing? Do you sing in the car?' },
    { sign: '?', prompt: 'you / ride a horse', answer: ['Can you ride a horse?'] },
    { sign: '-', prompt: 'we / park here', answer: ["We can't park here.", 'We cannot park here.'] },
    { sign: '?', prompt: 'I / pay by card', answer: ['Can I pay by card?'] },
    { sign: '+', prompt: 'she / run ten kilometres', answer: ['She can run ten kilometres.'] },
    { sign: '?', prompt: 'your dog / swim', answer: ['Can your dog swim?'] },
    { sign: '-', prompt: 'he / come to the party', answer: ["He can't come to the party.", 'He cannot come to the party.'] },
  ] },
  { title: 'What can animals do?', description: 'Two surprising animal facts.', lines: [
    ['A', '{Can} penguins (fly)?'],
    ['B', 'No, they {can’t|cannot}, but they {can} (swim) really fast.'],
    ['A', 'And elephants? {Can} they (jump)?'],
    ['B', 'No, they {can’t|cannot}. They are too heavy.'],
    ['A', 'Here’s a strange one. Cats {can’t|cannot} (taste, ➖) sweet things.'],
    ['B', 'Really? So my cat {can’t|cannot} (love, ➖) my cake. It just {loves} (love) me!'],
  ], ask: 'What can your pet (or a friend’s pet) do?' });

/* 5 · present continuous */
pack('steps-pc', 'A1', 'Step by step: present continuous (I’m doing)', ['present continuous'],
  { en: ['be + verb-ing = now, at the moment: I’m working. She isn’t sleeping. Are you listening?', 'Spelling: make → making, sit → sitting, lie → lying.'],
    cz: ['Průběhový čas = co se děje právě teď.', 'am / is / are + -ing. Otázka: Are you cooking? (Vaříš?)'] },
  { title: 'Which form is right?', description: 'I’m working, she isn’t sleeping, are you listening?', items: [
    { text: 'Shh! The baby {is sleeping|sleeping|is sleep}.' },
    { text: 'What {are you doing|do you doing|you are doing}?', ask: 'What are you doing this evening?' },
    { text: 'I {’m not watching|don’t watching|not watching} TV. You can turn it off.' },
    { text: 'They {are sitting|are siting|sitting} in the garden.' },
    { text: 'Look! It {’s snowing|snows|snowing}!' },
    { text: '{Is she working|Does she working|She is working} from home today?' },
    { text: 'We {’re having|have|having} lunch. Can I call you back?' },
    { text: 'Why {are you laughing|you are laughing|do you laughing}?' },
  ] },
  { title: 'What’s happening now?', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➕ I / cook → I’m cooking.', items: [
    { sign: '+', prompt: 'she / talk on the phone', answer: ["She's talking on the phone.", 'She is talking on the phone.'] },
    { sign: '-', prompt: 'I / feel well today', answer: ["I'm not feeling well today.", 'I am not feeling well today.'] },
    { sign: '?', prompt: 'you / wait for the bus', answer: ['Are you waiting for the bus?'] },
    { sign: '+', prompt: 'we / study English', answer: ["We're studying English.", 'We are studying English.'], ask: 'Why are you studying English?' },
    { sign: '-', prompt: 'it / rain now', answer: ["It isn't raining now.", "It's not raining now.", 'It is not raining now.'] },
    { sign: '?', prompt: 'what / he / read', answer: ['What is he reading?', "What's he reading?"] },
    { sign: '+', prompt: 'the children / swim in the lake', answer: ['The children are swimming in the lake.'] },
    { sign: '?', prompt: 'where / they / go', answer: ['Where are they going?'] },
  ] },
  { title: 'Over Africa', description: 'A live camera in space.', lines: [
    ['A', 'What {are} you (do)?'],
    ['B', '{I’m watching|I am watching} (watch) a live camera from the space station.'],
    ['A', 'Where {is} it (fly) now?'],
    ['B', 'Over Africa. Look, the sun {is coming} (come) up.'],
    ['A', '{It’s moving|It is moving} (move) so fast!'],
    ['B', 'About 28,000 kilometres an hour. The astronauts {are having} (have) sixteen sunrises a day!'],
  ], ask: 'Look out of the window or around the room. What is happening right now?' });

/* 6 · was / were */
pack('steps-waswere', 'A2', 'Step by step: was / were', ['be', 'past simple', 'was / were'],
  { en: ['I / he / she / it was · you / we / they were.', 'Negative: wasn’t, weren’t. Question: Were you…? Was it…?'],
    cz: ['was / were = minulý čas od be (byl jsem, byli jsme).', 'I was born in 1995. = Narodil jsem se v roce 1995.'] },
  { title: 'was or were?', description: 'I was tired. Were you at home?', items: [
    { text: 'I {was|were|am} at the dentist yesterday.' },
    { text: 'My parents {were|was|are} born in Ostrava.', ask: 'Where were you born? Where were your parents born?' },
    { text: '{Were|Was|Did} you at work on Friday?' },
    { text: 'The film {wasn’t|weren’t|didn’t} very good.' },
    { text: 'Where {were|was|did} you last night?' },
    { text: 'It {was|were|is} sunny last weekend.' },
    { text: 'We {weren’t|wasn’t|didn’t} hungry, so we didn’t eat.' },
    { text: '{Was|Were|Did} the hotel nice?', ask: 'What was the best hotel you stayed in?' },
  ] },
  { title: '➕ ➖ ❓ with was / were', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➖ the test / difficult → The test wasn’t difficult.', items: [
    { sign: '+', prompt: 'I / very tired yesterday', answer: ['I was very tired yesterday.'] },
    { sign: '?', prompt: 'you / at the party', answer: ['Were you at the party?'] },
    { sign: '-', prompt: 'the shops / open', answer: ["The shops weren't open.", 'The shops were not open.'] },
    { sign: '?', prompt: 'where / you / born', answer: ['Where were you born?'] },
    { sign: '-', prompt: 'my grandad / a teacher', answer: ["My grandad wasn't a teacher.", 'My grandad was not a teacher.'], ask: 'What were your grandparents’ jobs?' },
    { sign: '+', prompt: 'we / in Vienna last summer', answer: ['We were in Vienna last summer.'] },
    { sign: '?', prompt: 'the food / good', answer: ['Was the food good?'] },
    { sign: '-', prompt: 'it / my fault', answer: ["It wasn't my fault.", 'It was not my fault.'] },
  ] },
  { title: 'Older than the Aztecs', description: 'A weekend in Oxford.', lines: [
    ['A', 'Where {were} (be) you at the weekend?'],
    ['B', 'I {was} (be) in Oxford with my sister.'],
    ['A', '{Was} (be) it nice?'],
    ['B', 'It {was} (be) amazing. The old colleges {were} (be) beautiful.'],
    ['A', '{Were} (be) there many tourists?'],
    ['B', 'Yes, there {were}. Our guide {was} (be) funny. She said the university is older than the Aztec Empire!'],
  ], ask: 'Where were you last weekend? Was it good?' });

/* 7 · past simple */
pack('steps-past', 'A2', 'Step by step: past simple', ['past simple'],
  { en: ['Regular: work → worked, stop → stopped, study → studied. Irregular: go → went, have → had, see → saw.', 'Negative: didn’t + verb (I didn’t go). Question: Did you go? – after did, no -ed.'],
    cz: ['Minulý čas = co se stalo a skončilo (yesterday, last year, in 2010).', 'Pozor: I didn’t went ✗ → I didn’t go ✓. Did she saw? ✗ → Did she see? ✓'] },
  { title: 'Which form is right?', description: 'went or go? didn’t see or didn’t saw?', items: [
    { text: 'We {went|goed|go} to Italy last summer.', ask: 'Where did you go last summer?' },
    { text: 'I {didn’t see|didn’t saw|not saw} the match.' },
    { text: '{Did you have|Did you had|Had you} a good weekend?' },
    { text: 'She {studied|studyed|studys} medicine in Brno.' },
    { text: 'The bus {stopped|stoped|stops} and everybody got off.' },
    { text: 'What time {did you get|you got|did you got} home?' },
    { text: 'He {bought|buyed|buy} a new bike yesterday.' },
    { text: 'They {didn’t come|didn’t came|don’t came} to the meeting.' },
  ] },
  { title: '➕ ➖ ❓ in the past', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➖ I / sleep well → I didn’t sleep well.', items: [
    { sign: '+', prompt: 'I / meet an old friend yesterday', answer: ['I met an old friend yesterday.'] },
    { sign: '-', prompt: 'she / take the train', answer: ["She didn't take the train.", 'She did not take the train.'] },
    { sign: '?', prompt: 'you / watch the film', answer: ['Did you watch the film?'] },
    { sign: '+', prompt: 'we / eat at a great restaurant', answer: ['We ate at a great restaurant.'], ask: 'What was the last great meal you ate?' },
    { sign: '?', prompt: 'where / you / buy that jacket', answer: ['Where did you buy that jacket?'] },
    { sign: '-', prompt: 'they / win the game', answer: ["They didn't win the game.", 'They did not win the game.'] },
    { sign: '+', prompt: 'he / write me a long email', answer: ['He wrote me a long email.'] },
    { sign: '?', prompt: 'what / you / do last night', answer: ['What did you do last night?'] },
  ] },
  { title: 'The card game', description: 'How the sandwich got its name – or so people say.', lines: [
    ['A', 'Who {invented} (invent) the sandwich?'],
    ['B', 'People say it {was} (be) an English lord, the Earl of Sandwich.'],
    ['A', 'Why {did} he (make) it?'],
    ['B', 'He {loved} (love) card games. He {didn’t|did not} (want, ➖) to stop playing.'],
    ['A', 'So what {did} he (do)?'],
    ['B', 'He {asked} (ask) for meat between two pieces of bread. His friends {said} (say), "The same as Sandwich!"'],
  ], ask: 'What did you have for lunch yesterday? Was it good?' });

/* 8 · there is / there are */
pack('steps-there', 'A2', 'Step by step: there is / there are, some / any', ['there is / are', 'quantifiers'],
  { en: ['there is (there’s) + one thing · there are + more things.', '➕ some: there are some chairs. ➖ and ❓ any: there aren’t any chairs. Are there any chairs?'],
    cz: ['there is / there are = je, jsou, nachází se.', 'some v kladné větě, any v záporu a v otázce.'] },
  { title: 'is or are? some or any?', description: 'There’s a park. Are there any shops?', items: [
    { text: 'There {is|are|have} a big park near my flat.', ask: 'What is there near your home?' },
    { text: 'There {are|is|has} two bathrooms upstairs.' },
    { text: '{Are there|Is there|There are} any good restaurants here?' },
    { text: 'There aren’t {any|some|a} eggs in the fridge.' },
    { text: 'There are {some|any|a} letters for you on the table.' },
    { text: '{Is there|Are there|Has it} a lift in the building?' },
    { text: 'There {isn’t|aren’t|not} a cinema in my town.' },
    { text: 'Are there {any|some|a} questions?' },
  ] },
  { title: '➕ ➖ ❓ with there is / are', description: 'From a cue to a whole sentence.', instructions: W + 'Use a / an, some or any. Example: ➕ trees / the garden → There are some trees in the garden.', items: [
    { sign: '+', prompt: 'a supermarket / my street', answer: ["There's a supermarket in my street.", 'There is a supermarket in my street.', "There's a supermarket on my street.", 'There is a supermarket on my street.'] },
    { sign: '-', prompt: 'shops / the village', answer: ["There aren't any shops in the village.", 'There are not any shops in the village.'] },
    { sign: '?', prompt: 'a bank / near here', answer: ['Is there a bank near here?'] },
    { sign: '+', prompt: 'pictures / the wall', answer: ['There are some pictures on the wall.'] },
    { sign: '?', prompt: 'towels / the bathroom', answer: ['Are there any towels in the bathroom?'] },
    { sign: '-', prompt: 'a TV / my bedroom', answer: ["There isn't a TV in my bedroom.", "There's no TV in my bedroom.", 'There is not a TV in my bedroom.'], ask: 'Is there a TV in your bedroom? Is that a good idea?' },
    { sign: '+', prompt: 'an old castle / my town', answer: ["There's an old castle in my town.", 'There is an old castle in my town.'] },
    { sign: '?', prompt: 'free tables / the café', answer: ['Are there any free tables in the café?'] },
  ] },
  { title: 'A man on the roof', description: 'A strange statue in the centre of Prague.', lines: [
    ['A', 'Help! {There’s|There is} a man on that roof!'],
    ['B', 'Don’t worry. It’s a statue. {There are} some funny statues in Prague.'],
    ['A', 'Who is it?'],
    ['B', 'Sigmund Freud. He’s hanging from a pole with one hand. {There isn’t|There is not} a net under him.'],
    ['A', '{Are} there any other statues like that?'],
    ['B', 'Yes, {there are}. The same artist made giant babies on the TV tower!'],
  ], ask: 'Is there a strange or funny statue in your town? Describe it.' });

/* 9 · comparatives and superlatives */
pack('steps-compare', 'A2', 'Step by step: comparatives and superlatives', ['comparatives'],
  { en: ['Short adjectives: cheap → cheaper → the cheapest. big → bigger → the biggest. happy → happier.', 'Long adjectives: more expensive → the most expensive. Irregular: good → better → the best, bad → worse → the worst.'],
    cz: ['Porovnání dvou věcí: cheaper than (levnější než). Nej-: the cheapest (nejlevnější).', 'Pozor: than (než), ne that.'] },
  { title: 'Which form is right?', description: 'bigger than, the most expensive, better.', items: [
    { text: 'My flat is {smaller|more small|smallest} than yours.' },
    { text: 'This is the {most expensive|expensivest|more expensive} hotel in town.' },
    { text: 'Today is {hotter|hoter|more hot} than yesterday.' },
    { text: 'She’s the {best|goodest|better} player in the team.' },
    { text: 'Trains are {more comfortable|comfortabler|most comfortable} than buses.', ask: 'Do you prefer trains or buses? Why?' },
    { text: 'My English is {better|gooder|more good} than last year.' },
    { text: 'It was the {worst|baddest|worse} day of my life!' },
    { text: 'Prague is bigger {than|that|then} Brno.' },
  ] },
  { title: 'Compare them', description: 'From a cue to a whole sentence.', instructions: 'Write one sentence. Example: a bike / a car (cheap) → A bike is cheaper than a car.', items: [
    { prompt: 'a cat / a dog (small)', answer: ['A cat is smaller than a dog.'] },
    { prompt: 'English / Czech (easy)', answer: ['English is easier than Czech.'], ask: 'Do you agree? Which language is the hardest you know?' },
    { prompt: 'a plane / a train (fast)', answer: ['A plane is faster than a train.'] },
    { prompt: 'London / Prague (expensive)', answer: ['London is more expensive than Prague.'] },
    { prompt: 'Everest / the highest mountain in the world', answer: ['Everest is the highest mountain in the world.', 'Mount Everest is the highest mountain in the world.'] },
    { prompt: 'this / the best pizza in town', answer: ['This is the best pizza in town.'] },
    { prompt: 'my new job / my old job (good)', answer: ['My new job is better than my old job.', 'My new job is better than my old one.'] },
    { prompt: 'yesterday / the coldest day of the year', answer: ['Yesterday was the coldest day of the year.'] },
  ] },
  { title: 'The tallest mountain?', description: 'Everest is the highest – but is it the tallest?', lines: [
    ['A', 'Everest is {the highest} (high) mountain in the world, right?'],
    ['B', 'Yes, but there’s a mountain in Hawaii that is {taller} (tall) than Everest.'],
    ['A', 'What? That’s impossible.'],
    ['B', 'It’s Mauna Kea. Most of it is under the sea, so the top is {lower} (low) than Everest…'],
    ['A', '…but from the bottom to the top it’s {bigger} (big)?'],
    ['B', 'Exactly. More than ten kilometres! It’s {the most interesting} (interesting) mountain I know.'],
  ], ask: 'What is the most beautiful place you know? Why?' });

/* 10 · be going to */
pack('steps-goingto', 'A2', 'Step by step: be going to', ['future', 'going to'],
  { en: ['be going to + verb = a plan: I’m going to visit my aunt. Or a prediction from what you see: Look at the clouds. It’s going to rain.', 'Negative: I’m not going to… Question: Are you going to…?'],
    cz: ['going to = chystám se, mám v plánu.', 'Look! It’s going to rain. = Bude pršet (vidím mraky).'] },
  { title: 'Which form is right?', description: 'I’m going to, she isn’t going to, are you going to?', items: [
    { text: 'I {’m going to|going to|go to} learn to drive this year.', ask: 'What are you going to learn this year?' },
    { text: '{Are you going to|Do you going to|You are going to} cook tonight?' },
    { text: 'She {isn’t going to|doesn’t going to|not going to} take the job.' },
    { text: 'Look at that sky! It’s going to {rain|raining|rains}.' },
    { text: 'We’re going to {stay|staying|stayed} with friends in Berlin.' },
    { text: 'What {are they going to|they are going to|do they going to} do with the old car?' },
    { text: 'Careful! You’re going to {fall|falling|fell}!' },
    { text: 'He {’s going to|going|is go to} be a dad in June!' },
  ] },
  { title: 'Plans and predictions', description: 'From a cue to a whole sentence.', instructions: W + 'Example: ➕ I / buy a new phone → I’m going to buy a new phone.', items: [
    { sign: '+', prompt: 'we / paint the kitchen', answer: ["We're going to paint the kitchen.", 'We are going to paint the kitchen.'] },
    { sign: '-', prompt: 'I / eat sweets this month', answer: ["I'm not going to eat sweets this month.", 'I am not going to eat sweets this month.'] },
    { sign: '?', prompt: 'you / watch the final', answer: ['Are you going to watch the final?'] },
    { sign: '+', prompt: 'she / start a new course', answer: ["She's going to start a new course.", 'She is going to start a new course.'] },
    { sign: '?', prompt: 'where / you / stay', answer: ['Where are you going to stay?'] },
    { sign: '-', prompt: 'they / sell the house', answer: ["They aren't going to sell the house.", "They're not going to sell the house.", 'They are not going to sell the house.'] },
    { sign: '+', prompt: 'it / be a great weekend', answer: ["It's going to be a great weekend.", 'It is going to be a great weekend.'], ask: 'What are you going to do this weekend?' },
    { sign: '?', prompt: 'what / he / do after school', answer: ['What is he going to do after school?', "What's he going to do after school?"] },
  ] },
  { title: 'No night in Tromsø', description: 'Summer plans in the north of Norway.', lines: [
    ['A', 'What {are} you (go) to do in July?'],
    ['B', '{We’re going|We are going} (go) to visit Tromsø, in the north of Norway.'],
    ['A', 'Where {are} you going to (stay)?'],
    ['B', 'In a small cabin. {We’re going|We are going} to hike every day.'],
    ['A', 'When are you going to {sleep}? In summer the sun doesn’t go down there!'],
    ['B', 'I know! {We aren’t going|We are not going|We’re not going} (go, ➖) to need a torch.'],
  ], ask: 'Where are you going to go on your next holiday?' });

/* 11 · present perfect: ever / never */
pack('steps-pp', 'A2', 'Step by step: present perfect (Have you ever…?)', ['present perfect'],
  { en: ['have / has + past participle: I’ve seen it. She’s been to Rome. Have you ever tried sushi?', 'ever = at any time in your life (questions). never = not at any time.'],
    cz: ['Předpřítomný čas = zkušenost v životě, bez přesného času.', 'Have you ever been to…? = Byl jsi někdy v…?'] },
  { title: 'Which form is right?', description: 'I’ve seen, she’s been, have you ever…?', items: [
    { text: 'I {’ve never seen|never saw|haven’t never seen} snow!', ask: 'Have you ever seen something really unusual in the sky?' },
    { text: '{Have you ever been|Did you ever be|Have you ever went} to London?' },
    { text: 'She {has written|have written|has wrote} three books.' },
    { text: 'We {haven’t finished|didn’t finished|hasn’t finished} yet.' },
    { text: 'My dad {has|have|is} never flown in a plane.' },
    { text: '"Have you ever eaten frogs?" "Yes, I {have|did|ate}."' },
    { text: 'They’ve {lived|live|living} here all their lives.' },
    { text: 'Have you {ever|never|yet} met a famous person?', ask: 'Have you ever met a famous person? Who?' },
  ] },
  { title: 'Life experiences', description: 'From a cue to a whole sentence.', instructions: W + 'Use contractions where you can. Example: ➖ I / see a whale → I’ve never seen a whale. / I haven’t seen a whale.', items: [
    { sign: '?', prompt: 'you / ever / ride a camel', answer: ['Have you ever ridden a camel?'] },
    { sign: '+', prompt: 'I / be to Spain three times', answer: ["I've been to Spain three times.", 'I have been to Spain three times.'] },
    { sign: '-', prompt: 'she / never / drive a car', answer: ["She's never driven a car.", 'She has never driven a car.'] },
    { sign: '?', prompt: 'he / ever / work abroad', answer: ['Has he ever worked abroad?'] },
    { sign: '+', prompt: 'we / meet before', answer: ["We've met before.", 'We have met before.'] },
    { sign: '-', prompt: 'I / never / try sushi', answer: ["I've never tried sushi.", 'I have never tried sushi.'], ask: 'What food have you never tried? Would you like to?' },
    { sign: '?', prompt: 'you / ever / lose your passport', answer: ['Have you ever lost your passport?'] },
    { sign: '+', prompt: 'my parents / see that film five times', answer: ["My parents have seen that film five times.", "My parents've seen that film five times."] },
  ] },
  { title: 'Bananas are berries', description: 'A fact that surprises everyone.', lines: [
    ['A', 'Have you ever {heard} (hear) that bananas are berries?'],
    ['B', 'No, I {haven’t|have not}. That’s a joke, right?'],
    ['A', 'No! {I’ve read|I have read} (read) it in a science book. And strawberries aren’t berries!'],
    ['B', '{I’ve eaten|I have eaten} (eat) strawberries all my life and I never knew!'],
    ['A', '{Have} you ever (try) a red banana?'],
    ['B', 'No, I’ve never {seen} (see) one. Where can I buy them?'],
  ], ask: 'Tell your partner a food fact you know.' });

/* 12 · present perfect or past simple */
pack('steps-pp-past', 'B1', 'Step by step: present perfect or past simple', ['present perfect', 'past simple'],
  { en: ['Present perfect = in your life, no time: I’ve been to Scotland.', 'Past simple = a finished time (in 2019, last year, when…): I went there in 2019. Usually the first question is present perfect, then we continue in the past simple.'],
    cz: ['Have you ever…? (kdykoli v životě) → Yes. When did you go? (konkrétní čas = minulý čas).'] },
  { title: 'Which tense?', description: 'Have you ever…? – When did you…?', items: [
    { text: 'I {went|have gone|have been} to Rome in 2018.' },
    { text: '{Have you ever seen|Did you ever see|Have you ever saw} a ghost?', ask: 'Do you believe in ghosts? Why / why not?' },
    { text: 'She {’s lost|lost|loses} her keys. Can you help her look?' },
    { text: 'When {did you start|have you started|you started} learning English?' },
    { text: 'We {’ve been|went|go} to that restaurant many times.' },
    { text: 'He {broke|has broken|breaks} his leg last winter.' },
    { text: 'I {haven’t seen|didn’t see|don’t see} the new film yet.' },
    { text: '"Have you been to Scotland?" "Yes, I {went|’ve gone|have went} there two years ago."' },
  ] },
  { title: 'Ask and answer', description: 'One question in the present perfect, one in the past simple.', instructions: 'Write the question. Example: you / ever / be to Paris? → Have you ever been to Paris?  when / you / go? → When did you go?', items: [
    { prompt: 'you / ever / climb a mountain?', answer: ['Have you ever climbed a mountain?'] },
    { prompt: 'which mountain / you / climb?', answer: ['Which mountain did you climb?'] },
    { prompt: 'you / ever / win a prize?', answer: ['Have you ever won a prize?'] },
    { prompt: 'what / you / win?', answer: ['What did you win?'] },
    { prompt: 'you / ever / meet someone famous?', answer: ['Have you ever met someone famous?', 'Have you ever met anyone famous?'] },
    { prompt: 'where / you / meet him?', answer: ['Where did you meet him?'] },
    { prompt: 'you / ever / sleep outside?', answer: ['Have you ever slept outside?'], ask: 'Ask your partner this question. Then ask two more past simple questions.' },
    { prompt: 'how / it / be?', answer: ['How was it?'] },
  ] },
  { title: 'The national animal', description: 'Scotland chose a very strange animal.', lines: [
    ['A', '{Have} you ever (be) to Scotland?'],
    ['B', 'Yes, I {have}. I {went} (go) there two years ago.'],
    ['A', 'What {did} you (see)?'],
    ['B', 'Castles, mountains… and a lot of unicorns. They {were} (be) everywhere!'],
    ['A', 'Unicorns? {Have} you (drink) too much whisky?'],
    ['B', 'Ha! No. The unicorn is Scotland’s national animal. {It has been|It’s been} (be) their symbol for hundreds of years.'],
  ], ask: 'What is the national animal of your country? Is it a good choice?' });

Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
