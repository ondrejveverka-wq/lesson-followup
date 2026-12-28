module.exports = {
  name: 'Polite questions', cz: 'Zdvořilé a nepřímé otázky', grammar: true, section: 'Grammar',
  ids: ['indirect-q-quiz', 'indirect-q-order', 'mistake-12-choose', 'mistake-12-fix', 'polite-quiz', 'polite-match'],
  intro: '“Where is the station?” is correct, but “Could you tell me where the station is?” opens more doors. When you start politely, the second half stops being a question: the words go back to normal order.',
  czIntro: '„Where is the station?“ je správně, ale „Could you tell me where the station is?“ zní mileji. Když začneš zdvořile, druhá část přestane být otázkou a slova se vrátí do normálního pořadí.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: from a direct question to a polite one</h2>${czs('Tabulka: z přímé otázky na zdvořilou')}
${plainTbl(['Direct question', 'Polite question'], [
    ['Where <b>is the bank</b>?', 'Could you tell me where <b>the bank is</b>?'],
    ['What time <b>does it open</b>?', 'Do you know what time <b>it opens</b>?'],
    ['How much <b>did it cost</b>?', 'Can I ask how much <b>it cost</b>?'],
    ['When <b>can we start</b>?', 'Do you know when <b>we can start</b>?'],
    ['<b>Is she</b> at work?', 'Do you know <b>if she is</b> at work?'],
    ['<b>Do they take</b> cards?', 'Do you know <b>if they take</b> cards?'],
  ])}
<h2>Three rules</h2>${czs('Tři pravidla')}
<ul><li><b>Normal word order:</b> first the person, then the verb: where <b>she is</b>, not “where is she”.${czs('Normální slovosled: nejdřív osoba, pak sloveso: where she is.')}</li>
<li><b>No do, does or did</b> in the second half. Its ending goes back to the verb: does it open → it open<b>s</b>, did he say → he <b>said</b>.${czs('V druhé části není do, does ani did. Koncovka nebo minulý čas se vrátí ke slovesu: it opens, he said.')}</li>
<li><b>No question word? Add if or whether:</b> Do you know <b>if</b> it is far?${czs('Když chybí tázací slovo, přidej if nebo whether (jestli): Do you know if it is far?')}</li></ul>
<h2>Polite beginnings</h2>${czs('Zdvořilé začátky')}
${tbl(['Start with', 'Czech'], [
    ['Could you tell me …?', '<span lang="cs">Mohl(a) byste mi říct …?</span>'],
    ['Do you know …?', '<span lang="cs">Nevíte …?</span>'],
    ['Do you have any idea …?', '<span lang="cs">Nemáte tušení …?</span>'],
    ['Would you mind telling me …?', '<span lang="cs">Nevadilo by vám říct mi …?</span>'],
    ['I wonder … / I was wondering …', '<span lang="cs">Zajímalo by mě …</span>'],
    ['I’d like to know …', '<span lang="cs">Rád(a) bych věděl(a) …</span>'],
  ])}
<p>The beginning decides the punctuation. Could you tell me … ends with a question mark. I wonder … and I’d like to know … are statements and end with a full stop.</p>${czs('O interpunkci rozhoduje začátek. Could you tell me … končí otazníkem. I wonder … a I’d like to know … jsou oznamovací věty a končí tečkou.')}
<h2>Asking for things politely</h2>${czs('Jak o něco zdvořile požádat')}
${tbl(['Too direct', 'Polite'], [
    ['I want a coffee.', '<b>I’d like</b> a coffee, please. <b>Could I have</b> a coffee, please?'],
    ['Open the window.', '<b>Could you</b> open the window, please? <b>Would you mind</b> opening the window?'],
    ['Repeat it.', '<b>Sorry, could you</b> repeat that, please?'],
    ['No.', '<b>I’m afraid</b> I can’t.'],
  ])}
<p>After <b>Would you mind</b> comes -ing. The answer “No, not at all” means yes, I will do it.</p>${czs('Po Would you mind je tvar -ing. Doslova se ptáš „Vadilo by vám…?“, proto „No, not at all“ znamená „Klidně, udělám to“.')}
<p>Can you …? is fine with friends. Could you …? is softer and works with everybody.</p>${czs('Can you …? stačí mezi přáteli. Could you …? je jemnější a hodí se ke každému.')}`,
  steps: [
    ['1. Začni zdvořile', ['Could you tell me … nebo Do you know …']],
    ['2. Přidej tázací slovo, nebo if', ['Where, when, how much … zůstává: Do you know where …', 'Otázka na ano / ne dostane if: Do you know if …']],
    ['3. Dokonči to jako oznamovací větu', ['Česky je to stejné: „Nevíte, kde je banka?“ Anglicky musí být sloveso až za podstatným jménem: where the bank is.', 'Zkouška: zakryj začátek. „the bank is“ zní jako kousek věty, „is the bank“ jako otázka. Správně je ten první.']],
  ],
  faq: [
    ['Is “Do you know where is the bank?” a big mistake?', 'People will understand you, but it is one of the mistakes they hear at once. Say Do you know where the bank is?', 'Je „Do you know where is the bank?“ velká chyba?', 'Lidé ti budou rozumět, ale je to chyba, kterou hned uslyší. Řekni Do you know where the bank is?'],
    ['If or whether?', 'Both are right in these questions. Whether is a little more formal and goes well with “or not”: Do you know whether he is coming or not?', 'If, nebo whether?', 'V těchto otázkách jde obojí. Whether je trochu formálnější a hodí se k „or not“: Do you know whether he is coming or not?'],
    ['Does the same order work after “I don’t know”?', 'Yes. I don’t know where he is. I can’t remember what she said. Tell me who you are.', 'Platí stejný slovosled i po „I don’t know“?', 'Ano. I don’t know where he is. I can’t remember what she said. Tell me who you are.'],
  ],
  mistakes: ['Do you know where is the toilet? → Do you know where the toilet is?', 'Can you tell me what does it mean? → Can you tell me what it means?', 'I don’t know what time is it → I don’t know what time it is', 'Do you know is it open? → Do you know if it is open?', 'Would you mind to help me? → Would you mind helping me?'],
  links: ['Questions', 'Reported speech', 'Modal verbs'],
  glyph: (Y) => `<path d="M8 10h20v12H17l-5 5v-5H8z"/><path d="M15.500 14.500a2.500 2.500 0 1 1 3.500 2.300c-.8.4-1 .7-1 1.400" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Finish the polite question. Write two or more words.', rule: 'Could you tell me where the bank is? Normal word order, no do / does / did. No question word? Add if.',
    gaps: [['Where is the lift? → Could you tell me where ___?', 'B1'], ['What time does the shop close? → Do you know what time ___?', 'B1'], ['How much is this lamp? → Can you tell me how much ___?', 'B1'], ['Is Paul here? → Do you know ___?', 'B1'], ['Where did she go? → Do you know where ___?', 'B1'], ['When will they come? → I wonder when ___.', 'B1']],
    choices: [['Do you know what ___?', ['this word means', 'means this word', 'does this word mean'], 'B1'], ['Could you tell me ___ this bus goes to the airport?', ['if', 'that', 'does'], 'B1'], ['Would you mind ___ the door?', ['closing', 'to close', 'close'], 'B1'], ['Waiter: Are you ready to order? — Yes, ___ the soup, please.', ['I’d like', 'I want', 'give me'], 'A2'], ['I don’t know where ___.', ['he lives', 'does he live', 'lives he'], 'A2']] },
};
