/* Study-situation part of the accounting pack (24 Dec 2026): for students of accounting (lectures, seminars, exams, double entry, internship).
   Merged with tools/accounting/source.js by build.js. Written for this site. */
'use strict';
const PACK = 'Accounting and finance';
const V = 'vocab', G = 'grammar', O = 'other';
const T = (...x) => ['accounting', 'finance', 'accounting students', 'study English'].concat(x);
const X = [];
const add = (id, e) => X.push(Object.assign({ id, pack: PACK }, e));

/* ---------------- A2 ---------------- */
add('acc-words-a2-quiz', { type: 'quiz', level: 'A2', area: V, tags: T('vocabulary', 'basic words'),
  title: 'Your first accounting lessons: what do the words mean?', description: 'Words from the first weeks of an accounting course. Choose the best answer.',
  items: [
    ['The things a company owns, such as cash, cars and buildings, are its ___.', ['assets', 'liabilities', 'taxes'], 'Věci, které firma vlastní (hotovost, auta, budovy), jsou její ___.'],
    ['The money a company owes to other people is called ___.', ['liabilities', 'assets', 'profit'], 'Peníze, které firma dluží jiným lidem, se nazývají ___.'],
    ['In bookkeeping, every transaction is first written in the ___. (a book of daily records)', ['journal', 'menu', 'receipt'], 'V účetnictví se každá transakce nejdřív zapíše do ___ (deník).'],
    ['A company earns 100 crowns and spends 70. The profit is ___ crowns.', ['30', '170', '70'], 'Firma vydělá 100 korun a utratí 70. Zisk je ___ korun.'],
    ['A ___ sheet shows what a company owns and owes.', ['balance', 'bill', 'page'], 'Rozvaha ukazuje, co firma vlastní a dluží (balance ___).'],
    ['The accounting year of a company is its ___ year.', ['financial', 'free', 'fast'], 'Účetní rok firmy je její ___ rok.'],
    ['At the end of the term, you take an ___.', ['exam', 'expense', 'example'], 'Na konci semestru píšeš ___.'],
    ['In the exam, show your ___. Write every step.', ['calculations', 'receipts', 'loans'], 'U zkoušky ukaž své ___. Napiš každý krok.'],
  ] });
add('acc-words-a2-match', { type: 'match', level: 'A2', area: V, tags: T('vocabulary', 'definitions'),
  title: 'First-year accounting words: match the meaning', description: 'Match each word with its meaning.',
  pairs: [['asset', 'something a company owns that has value'], ['liability', 'money a company owes'], ['income', 'money that comes in'],
    ['expense', 'money that goes out'], ['profit', 'what is left when you take the expenses from the income'], ['ledger', 'the book with all the accounts of a company']] });
add('acc-study-a2-gap', { type: 'gap', level: 'A2', area: V, tags: T('study', 'university', 'prepositions'),
  title: 'Studying accounting: fill the gap', description: 'Write one word.',
  items: [
    ['I ___ accounting at the university in Brno.', 'study', 'Studuji účetnictví na univerzitě v Brně.'],
    ['The lecture ___ at nine o’clock. (begins)', ['starts', 'begins'], 'Přednáška začíná v devět hodin.'],
    ['We have an exam ___ Friday.', 'on', 'V pátek máme zkoušku.'],
    ['Please ___ in your homework by Monday. (give it to the teacher)', ['hand', 'give'], 'Odevzdejte prosím domácí úkol do pondělí.'],
    ['Yesterday the teacher ___ us a difficult problem. (gave)', 'gave', 'Včera nám učitel zadal těžkou úlohu.'],
    ['You can use a calculator ___ the exam.', ['in', 'during', 'for'], 'U zkoušky můžete používat kalkulačku.'],
    ['A balance sheet shows assets ___ liabilities.', 'and', 'Rozvaha ukazuje aktiva a pasiva.'],
    ['Debit is on the left and credit is on the ___.', 'right', 'Debet je vlevo a kredit vpravo.'],
  ] });
add('acc-exam-a2-dialogue', { type: 'dialogue', level: 'A2', area: O, tags: T('dialogue', 'exam', 'debit and credit', 'students'),
  title: 'Before the exam: debit and credit', description: 'Jana and Tomáš study accounting. The exam is tomorrow. A is Jana, B is Tomáš.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Hi Tomáš. Are you ready for the accounting {exam}?'],
    ['B', 'Not really. I do not understand {debit|debits} and credit.'],
    ['A', 'It is easy. Debit is on the {left} and credit is on the right.'],
    ['B', 'But when do I use debit?'],
    ['A', 'When you buy something, the asset goes up. So you write it on the debit {side}.'],
    ['B', 'Aha. And when the company {pays|spends} money?'],
    ['A', 'Then the cash goes down, so you write it on the {credit} side.'],
    ['B', 'Thank you! Can we study {together} tomorrow morning?'],
  ], ask: 'How do you study for an exam? Alone or with friends?' });
add('acc-sentences-a2-order', { type: 'order', level: 'A2', area: G, tags: T('word order', 'sentences', 'study'),
  title: 'Build the sentence: a student’s week', description: 'Put the words in order.',
  items: [
    ['We study accounting twice a week.', 'Účetnictví studujeme dvakrát týdně.'],
    ['I have a lecture on Monday morning.', 'V pondělí ráno mám přednášku.'],
    ['The teacher explains the balance sheet.', 'Učitel vysvětluje rozvahu.'],
    ['Do you understand debit and credit?', 'Rozumíš debetu a kreditu?'],
    ['I write every payment in the journal.', 'Každou platbu zapisuji do deníku.'],
    ['The exam is difficult but fair.', 'Zkouška je těžká, ale spravedlivá.'],
  ] });
add('acc-mistakes-a2-circle', { type: 'circle', level: 'A2', area: G, tags: T('Czech mistakes', 'typical mistakes', 'study'),
  title: 'Student English: choose the right form', description: 'Tap the right form.', instructions: 'Tap the right form.',
  items: [
    ['I {study|learn} accounting at university.', 'Studovat obor = study. Learn je naučit se (konkrétní věc).', 'Studuji účetnictví na univerzitě.'],
    ['I have an exam {on|in} Friday.', 'S dnem v týdnu: on Friday.', 'V pátek mám zkoušku.'],
    ['I am {interested in|interested on} accounting.', 'interested in.', 'Zajímám se o účetnictví.'],
    ['Our teacher gives us a lot of {homework|homeworks}.', 'homework je nepočitatelné, bez -s.', 'Učitel nám dává hodně domácích úkolů.'],
    ['I {passed|made} the exam.', 'Zkoušku složit = pass an exam. Make a test = připravit test.', 'Zkoušku jsem složil.'],
    ['The lecture was {boring|bored}.', 'Přednáška je nudná: boring. Já jsem znuděný: bored.', 'Přednáška byla nudná.'],
    ['I must {revise|repeat} for the exam.', 'Opakovat před zkouškou = revise (britsky), review (americky).', 'Musím se na zkoušku opakovat.'],
  ] });

/* ---------------- B1 ---------------- */
add('acc-doubleentry-b1-gap', { type: 'gap', level: 'B1', area: V, tags: T('vocabulary', 'double entry', 'debit and credit'),
  title: 'Double-entry bookkeeping: fill the gap', description: 'Write one word.',
  items: [
    ['Every transaction is first recorded in the ___. (the book of first entry)', 'journal', 'Každá transakce se nejdřív zaznamená do deníku.'],
    ['Then it is ___ to the ledger. (copied to the right account)', ['posted', 'transferred'], 'Poté se zaúčtuje do hlavní knihy.'],
    ['In double-entry bookkeeping, total debits must ___ total credits. (be the same as)', ['equal', 'match'], 'V podvojném účetnictví se součet debetů musí rovnat součtu kreditů.'],
    ['A list of all account balances is called a trial ___.', 'balance', 'Seznam zůstatků všech účtů se nazývá předvaha (trial balance).'],
    ['If the trial balance does not balance, there is an ___ somewhere. (a mistake)', ['error', 'mistake'], 'Pokud předvaha nesouhlasí, je někde chyba.'],
    ['The list of all the accounts a company uses is the chart of ___.', 'accounts', 'Seznam všech účtů, které firma používá, je účtová osnova (chart of accounts).'],
    ['Buying a computer for cash increases one asset and ___ another asset. (makes it smaller)', ['decreases', 'reduces'], 'Nákup počítače za hotové zvyšuje jedno aktivum a snižuje jiné.'],
    ['Rent is an ___, so it goes on the debit side.', 'expense', 'Nájem je náklad, proto se píše na stranu debetu.'],
  ] });
add('acc-seminar-b1-dialogue', { type: 'dialogue', level: 'B1', area: O, tags: T('dialogue', 'seminar', 'journal entry', 'students'),
  title: 'In the seminar: a journal entry', description: 'The tutor asks Anna to record a transaction in front of the class. A is the tutor, B is Anna.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Anna, please show us how to record this transaction. The company bought office furniture for 60,000 crowns on {credit|account}.'],
    ['B', 'First I need to find the right {accounts|account}. Furniture is a fixed {asset}.'],
    ['A', 'Correct. Which side does it go on?'],
    ['B', 'The debit side, because the asset {increases|goes up|grows}.'],
    ['A', 'And the other side?'],
    ['B', 'The company has not paid yet, so it owes money to the supplier. That is a liability, so I credit accounts {payable}.'],
    ['A', 'Very good. What happens when the company {pays|settles} the invoice?'],
    ['B', 'Then I debit accounts payable and credit {cash|bank}.'],
    ['A', 'Excellent. Remember that both sides must always be {equal|balanced|the same}.'],
  ], ask: 'Which part of accounting is the most difficult for you?' });
add('acc-sentences-b1-order', { type: 'order', level: 'B1', area: G, tags: T('word order', 'sentences', 'study'),
  title: 'Build the sentence: assignments and exams', description: 'Put the words in order.',
  items: [
    ['The trial balance shows that total debits equal total credits.', 'Předvaha ukazuje, že součet debetů se rovná součtu kreditů.'],
    ['If you make a mistake, you have to correct the entry.', 'Když uděláte chybu, musíte opravit zápis.'],
    ['We have to hand in the case study by the end of the month.', 'Případovou studii musíme odevzdat do konce měsíce.'],
    ['She has been studying accounting for two years.', 'Studuje účetnictví dva roky.'],
    ['The lecturer asked us to prepare a balance sheet.', 'Přednášející nás požádal, abychom připravili rozvahu.'],
    ['Our group has not finished the project yet.', 'Naše skupina ještě projekt nedokončila.'],
  ] });
add('acc-speak-b1', { type: 'speak', level: 'B1', area: O, tags: T('speaking', 'students', 'study'),
  title: 'Say it: an accounting student’s day', description: 'You are a student of accounting. Say it clearly and politely.',
  instructions: 'Read the situation. Say what you would say. Then show a possible answer.',
  prompts: [
    ['A friend asks what you study. Tell them about your course.', 'I study accounting at the University of Economics. In the first year we learn bookkeeping, economics and law, and in the second year we start with financial statements.', 'I study… · In the first year we learn… · in the second year we start with…'],
    ['Explain debit and credit to a classmate.', 'Every transaction has two sides. Debit is on the left and credit is on the right. When an asset goes up, you debit it. When it goes down, you credit it. At the end, total debits must equal total credits.', 'Every transaction has two sides · When an asset goes up… · must equal'],
    ['You missed a lecture. Ask a classmate for the notes.', 'Hi, I could not come to the lecture yesterday. Could you send me your notes, please? And did the teacher say anything about the exam?', 'I could not come to… · Could you send me…? · Did the teacher say anything about…?'],
    ['You need more time for an assignment. Write to your teacher.', 'Dear Dr Novák, I am writing because I need more time for the case study. I was ill last week. Could I send it on Friday instead of Monday? Thank you very much.', 'I am writing because… · Could I send it on…? · instead of…'],
    ['You apply for an internship in an accounting firm. Say why.', 'I study accounting and I would like to see how the work looks in practice. I am careful with numbers and I learn quickly.', 'I would like to see… · I am careful with… · I learn quickly'],
  ], ask: 'Which of these situations is the most difficult for you in English?' });

/* ---------------- B2 ---------------- */
add('acc-oral-b2-dialogue', { type: 'dialogue', level: 'B2', area: O, tags: T('dialogue', 'oral exam', 'accruals', 'depreciation', 'students'),
  title: 'The oral exam: accruals and depreciation', description: 'A student answers the examiner’s questions. A is the examiner, B is the student.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Let us begin with a basic question. What is the difference between cash accounting and {accrual} accounting?'],
    ['B', 'Under cash accounting, you record income and costs only when the {cash|money} moves. Under accrual accounting, you record them when they {occur|happen|are earned|arise}.'],
    ['A', 'Why do most companies use the accrual method?'],
    ['B', 'Because it gives a more accurate picture of the company’s {performance}. For example, if you deliver goods in December but get paid in January, the {revenue|sale|income} belongs to December.'],
    ['A', 'Good. Now, how would you treat a machine that costs 1,200,000 crowns and lasts ten years?'],
    ['B', 'I would record it as a fixed asset and {depreciate} it over ten years. With the straight-line method, that is 120,000 crowns a year.'],
    ['A', 'And where does the depreciation appear in the financial statements?'],
    ['B', 'As an {expense} in the income statement, and it reduces the carrying {value|amount} of the asset on the balance sheet.'],
  ], ask: 'Which accounting topic would you least like to get in an oral exam? Why?' });

/* ---------------- readings ---------------- */
const STORIES = [
  { id: 'story-trial-balance-a2', level: 'A2', title: 'The trial balance that did not balance', icon: '1f4ca.svg', icons: ['1f4ca.svg', '1f4dd.svg', '1f4bb.svg', '1f9e0.svg'], minutes: 3,
    description: 'Petra studies accounting. In her first exam, the numbers do not agree. She has twenty minutes to find the mistake.',
    before: 'Have you ever looked for a small mistake for a very long time? What was it?', names: ['Petra', 'Dr Havel', 'Brno'],
    tags: ['reading', 'story', 'accounting', 'exam', 'students', 'past simple'],
    pages: [
      ['Petra studies accounting in Brno. Today is her first big exam. It is a practical exam: she must make a trial balance from twenty transactions.', 'She is nervous, but she knows the rules. Debit on the left, credit on the right. Both sides must be equal.'],
      ['Petra works fast. After forty minutes, she adds up the debits. The total is 540,000 crowns. Then she adds up the credits. The total is 450,000 crowns.', 'She looks at the numbers. They are different. The difference is 90,000. Her heart beats faster.'],
      ['She has twenty minutes. She does not panic. She remembers something from Dr Havel’s lecture: “If the difference is divisible by nine, two digits are often in the wrong order.”', 'Ninety thousand divides by nine. Petra checks all the numbers that have two digits next to each other.'],
      ['At last she finds it. In one entry, she wrote 45,000, but the correct number was 54,000. She corrects it and the trial balance balances.', 'When she hands in the paper, Dr Havel smiles. “Good,” he says. “Most students never find that one.” Petra walks out into the sun and finally breathes.'],
    ],
    gloss: { 'trial balance': ['a list of all account balances, to check that debits equal credits', 'The trial balance must balance.', 'předvaha'], 'transactions|transaction': ['one business event with money, such as a sale or a payment', 'There are twenty transactions in the exam.', 'transakce, účetní případ'],
      'debit|debits': ['the left side of an account', 'Write the amount on the debit side.', 'debet, má dáti'], 'credit|credits': ['the right side of an account', 'Write the amount on the credit side.', 'kredit, dal'], 'nervous': ['a little afraid before something important', 'I am nervous before exams.', 'nervózní'],
      'adds up|add up': ['to calculate the total of several numbers', 'Add up the numbers.', 'sečíst'], 'difference': ['the amount by which two numbers are not equal', 'The difference is 90,000.', 'rozdíl'], 'divisible by nine|divides by nine': ['can be divided by 9 with no number left', 'Eighteen is divisible by nine.', 'dělitelné devíti'],
      'panic': ['to feel so afraid that you cannot think', 'Do not panic!', 'panikařit'], 'lecture': ['a talk by a teacher at university', 'The lecture was at nine.', 'přednáška'], 'hands in|hand in': ['to give your work to a teacher', 'Hand in your test.', 'odevzdat'], 'exam': ['a test at school or university', 'I have an exam on Friday.', 'zkouška'] },
    items: [
      ['What kind of exam does Petra have?', ['a practical exam with twenty transactions', 'an oral exam', 'a test with questions only'], 'Jakou zkoušku má Petra?'], ['What is the total of the debits?', ['540,000 crowns', '450,000 crowns', '90,000 crowns'], 'Kolik je součet debetů?'],
      ['What is the difference between the two totals?', ['90,000 crowns', '9,000 crowns', 'There is none.'], 'Jaký je rozdíl mezi oběma součty?'], ['What did Petra remember from the lecture?', ['A difference divisible by nine often means two digits are swapped.', 'Always check the last entry.', 'Use a calculator twice.'], 'Co si Petra vzpomněla z přednášky?'],
      ['Where was the mistake?', ['She wrote 45,000 instead of 54,000.', 'She forgot an entry.', 'She added wrongly.'], 'Kde byla chyba?'], ['What does Dr Havel say at the end?', ['Most students never find that one.', 'You failed.', 'You need more time.'], 'Co řekne doktor Havel na konci?'] ],
    grammar: { title: 'Grammar check: past simple', intro: 'Choose the right form.', items: [['Petra ____ her first big exam yesterday.', ['had', 'has', 'have'], ''], ['She ____ up the debits and the credits.', ['added', 'adds', 'adding'], ''], ['The totals ____ different.', ['were', 'was', 'are'], ''], ['She ____ panic.', ['did not', 'not did', 'does not'], ''], ['At last she ____ the mistake.', ['found', 'finded', 'find'], ''], ['She ____ the paper to Dr Havel.', ['handed in', 'hand in', 'handing in'], '']] },
    rule: { en: ['Past simple: regular verbs end in -ed (add - added, check - checked). Irregular verbs change: find - found, have - had, be - was / were.', 'Negative: did not + base verb: She did not panic.'], cz: ['Minulý čas prostý: pravidelná slovesa mají -ed (add - added). Nepravidelná se mění: find - found, have - had, be - was / were.', 'Zápor: did not + základní tvar: She did not panic.'] },
    opinion: ['What do you do when your result in a test does not look right?', 'Is it better to study alone or in a group? Why?', 'What happens to Petra next? Tell your teacher.'] },
  { id: 'story-internship-b1', level: 'B1', title: 'The invoice that was paid twice', icon: '1f9fe.svg', icons: ['1f9fe.svg', '1f5a5.svg', '1f4b0.svg', '1f50d.svg'], minutes: 4,
    description: 'Martin studies accounting and starts an internship in a small firm. In week one, a bank statement does not match the books.',
    before: 'Have you ever done an internship or a summer job? What did you learn that you did not learn at school?', names: ['Martin', 'Mrs Dušková', 'Ostrava'],
    tags: ['reading', 'story', 'accounting', 'internship', 'students', 'past perfect'],
    pages: [
      ['Martin was in his third year of accounting at university in Ostrava when he started his internship. The firm was small: three accountants, one printer that never worked and a lot of coffee.', 'On Monday his boss, Mrs Dušková, gave him the first real job. “Reconcile the bank statement for October,” she said. “That means: check that every payment in the bank is also in our books.”'],
      ['At university, Martin had done reconciliations many times, but only with examples from a textbook. These numbers were real, and that made them feel heavier.', 'By Wednesday, he had matched all but one payment. A payment of 18,400 crowns to a supplier was in the bank twice, but only once in the books.'],
      ['Martin checked the invoice. It had been paid on the 3rd of October, and again on the 17th. The supplier had sent a reminder by mistake, and somebody had paid it without checking the first payment.', 'He felt a small fear. Was it his mistake? No: the payments had been made before he came. But he did not know how to tell his boss.'],
      ['On Thursday he went to Mrs Dušková with a printout. “I think we paid this invoice twice,” he said. She looked at it for a long time and then she smiled. “You have been here three days and you have found 18,400 crowns,” she said. “Please call the supplier and ask for a refund.”', 'The supplier returned the money in a week. Martin learnt that a textbook example and a real bank statement are not the same thing, and that the second one is much more interesting.'],
    ],
    gloss: { 'internship': ['a short job in a company where a student learns about the work', 'He has an internship in an accounting firm.', 'stáž'], 'reconcile|reconciliation|reconciliations': ['to check that two sets of records agree', 'I reconcile the bank statement every month.', 'odsouhlasit, odsouhlasení'], 'bank statement': ['a list of all the payments in and out of a bank account', 'Check the bank statement.', 'výpis z účtu'],
      'the books': ['the accounting records of a company', 'It is not in the books.', 'účetnictví, účetní knihy'], 'supplier': ['a company that sells things to your company', 'Our supplier is in Prague.', 'dodavatel'], 'invoice': ['a paper that asks a customer to pay', 'The invoice was paid twice.', 'faktura'], 'reminder': ['a message that tells you not to forget something', 'The supplier sent a reminder.', 'upomínka'],
      'refund': ['money that is given back to you', 'We asked for a refund.', 'vrácení peněz'], 'printout': ['a paper copy of something from a computer', 'He brought a printout.', 'výtisk'], 'matched|match': ['to find that two things agree', 'The numbers match.', 'souhlasit, spárovat'], 'textbook': ['a book that students use to learn a subject', 'The example is from the textbook.', 'učebnice'], 'heavier|heavy': ['weighing a lot; here: more serious', 'Real numbers feel heavier.', 'těžší'] },
    items: [
      ['What was Martin’s first job at the firm?', ['to reconcile the bank statement for October', 'to prepare the tax return', 'to fix the printer'], 'Jaký byl Martinův první úkol ve firmě?'], ['What had Martin done at university?', ['reconciliations with textbook examples', 'real reconciliations in a firm', 'nothing like it'], 'Co dělal Martin na univerzitě?'],
      ['What was wrong with the 18,400 crowns payment?', ['It was in the bank twice but in the books once.', 'It was missing from the bank.', 'It was too late.'], 'Co bylo špatně s platbou 18 400 korun?'], ['Why was the invoice paid twice?', ['The supplier sent a reminder and nobody checked the first payment.', 'Martin made a mistake.', 'The bank made a mistake.'], 'Proč byla faktura zaplacena dvakrát?'],
      ['What did Mrs Dušková ask Martin to do?', ['call the supplier and ask for a refund', 'tell the bank', 'write a report'], 'Co po Martinovi paní Dušková chtěla?'], ['What did Martin learn?', ['A real bank statement is different from a textbook example.', 'Never trust suppliers.', 'Internships are boring.'], 'Co se Martin naučil?'] ],
    grammar: { title: 'Grammar check: past perfect', intro: 'Choose the right form.', items: [['Martin ____ reconciliations at university before the internship.', ['had done', 'has done', 'did done'], ''], ['By Wednesday, he ____ all but one payment.', ['had matched', 'has matched', 'was matching'], ''], ['The invoice ____ paid on the 3rd of October, and again on the 17th.', ['had been', 'has been', 'was being'], ''], ['Somebody ____ it without checking the first payment.', ['had paid', 'has paid', 'was pay'], ''], ['He did not know how to tell his boss, because he ____ there only three days.', ['had been', 'has been', 'was being'], ''], ['When he arrived, the supplier ____ the reminder already.', ['had sent', 'has sent', 'sending'], '']] },
    rule: { en: ['Past perfect = had + past participle. We use it for an action that happened before another moment in the past: By Wednesday, he had matched all but one payment.'], cz: ['Předminulý čas = had + příčestí minulé. Používáme ho pro děj, který proběhl před jiným okamžikem v minulosti: By Wednesday, he had matched all but one payment.'] },
    opinion: ['Would you tell your boss right away, like Martin? Why (not)?', 'What would you like to learn in an internship?', 'How can a company stop paying an invoice twice? Tell your teacher.'] },
  { id: 'story-cash-b2', level: 'B2', title: 'Profitable, and broke', icon: '1f4c8.svg', icons: ['1f4c8.svg', '1f4b8.svg', '1f3ed.svg', '1f9fe.svg'], minutes: 5,
    description: 'A case study, as you might read in a lecture: Lucie’s small factory had its best year ever. In March, it almost closed. How can a profitable company run out of money?',
    before: 'Is a company that makes a profit always safe? Why (not)? Think about profit and cash.', names: ['Lucie', 'Zlín', 'Marek'],
    tags: ['reading', 'story', 'accounting', 'cash flow', 'case study', 'students', 'conditionals'],
    pages: [
      ['In January, Lucie’s accountant gave her the figures for the year. Her small factory in Zlín had sold more than ever before, and the profit was higher than she had dared to hope. She opened a bottle of sparkling wine in the office.', 'By March, she could not pay the electricity bill.'],
      ['Marek, the accountant, was not surprised. “Profit and cash are two different things,” he explained. “You sell on credit. Your big customers pay after ninety days, but you pay your suppliers and your staff every month. On paper you are rich. In the bank you are not.”', 'Lucie had never thought about it that way. If she had asked for the money earlier, she would not have been in this position.'],
      ['They made a plan. First, Marek wrote to every customer with an overdue invoice. Second, they offered a two percent discount to anyone who paid within ten days. Third, Lucie negotiated longer payment terms with her main supplier, from thirty days to sixty.', 'None of it was dramatic, but it worked. By June, the bank balance had started to grow.'],
      ['Today Lucie checks one number every Monday morning: how much cash will be in the account in eight weeks. “Profit is an opinion,” Marek likes to say, “but cash is a fact.”', 'Lucie has not stopped being proud of the profit. She has just stopped trusting it on its own.'],
    ],
    gloss: { 'suppliers|supplier': ['a company that sells things to your company', 'Our supplier delivers on Monday.', 'dodavatel'], 'overdue': ['late; not paid by the date it was due', 'This invoice is overdue.', 'po splatnosti'], 'negotiated|negotiate': ['to talk to reach an agreement', 'They negotiated a better price.', 'vyjednat'],
      'on credit': ['you get the goods now and pay later', 'We sell on credit.', 'na fakturu, na úvěr'], 'profit': ['money left after costs are taken off income', 'The profit was higher than last year.', 'zisk'], 'cash': ['money that is really in the bank or in your hand', 'We have no cash.', 'hotovost, peníze na účtu'], 'dared|dare': ['to be brave enough to do something', 'I did not dare to ask.', 'odvážit se'],
      'payment terms': ['the rules about when and how a customer must pay', 'The payment terms are 30 days.', 'platební podmínky'], 'electricity bill': ['the invoice for the power you use', 'Pay the electricity bill.', 'účet za elektřinu'], 'dramatic': ['very big or exciting', 'It was not dramatic.', 'dramatický'], 'balance': ['the amount of money in an account', 'Check your bank balance.', 'zůstatek'], 'figures': ['numbers, especially about money', 'The figures are good.', 'čísla, údaje'] },
    items: [
      ['What happened in January?', ['Lucie learnt that the year’s profit was high.', 'The factory closed.', 'Lucie sold the factory.'], 'Co se stalo v lednu?'], ['What was the problem in March?', ['She did not have cash to pay a bill.', 'The profit disappeared.', 'The accountant left.'], 'Jaký byl problém v březnu?'],
      ['Why was there no cash?', ['Big customers paid after ninety days.', 'She spent too much on wine.', 'The suppliers raised prices.'], 'Proč nebyly peníze?'], ['What did Marek do first?', ['He wrote to customers with overdue invoices.', 'He lowered prices.', 'He took out a loan.'], 'Co udělal Marek jako první?'],
      ['What did the supplier agree to?', ['sixty days to pay', 'a lower price', 'free delivery'], 'S čím dodavatel souhlasil?'], ['What does Marek mean by “Profit is an opinion, but cash is a fact”?', ['Profit depends on accounting rules, cash is what is really there.', 'Profit is not important.', 'Cash is always bigger than profit.'], 'Co Marek myslí větou „Zisk je názor, ale peníze jsou fakt“?'] ],
    grammar: { title: 'Grammar check: third conditional and wishes', intro: 'Choose the right form.', items: [['If she ____ earlier, she would not have been short of cash.', ['had asked', 'asked', 'would ask'], ''], ['If the customers ____ faster, the factory would have had enough money.', ['had paid', 'paid', 'would pay'], ''], ['She ____ in trouble if she had checked the cash flow.', ['would not have been', 'would not be', 'had not been'], ''], ['I wish I ____ about cash flow earlier.', ['had known', 'knew', 'would know'], ''], ['If she ____ longer payment terms, she would still be in trouble.', ['had not negotiated', 'did not negotiate', 'would not negotiate'], ''], ['If you ____ this today, tell Marek. (real situation)', ['see', 'will see', 'would see'], '']] },
    rule: { en: ['Third conditional: if + past perfect, would have + past participle. It talks about something that did not happen: If she had asked earlier, she would not have been in trouble.', 'Real future: if + present, will: If you see a problem, tell Marek.'], cz: ['Třetí kondicionál: if + předminulý čas, would have + příčestí. Mluví o tom, co se nestalo: If she had asked earlier, she would not have been in trouble.', 'Reálná budoucnost: if + přítomný čas, will: If you see a problem, tell Marek.'] },
    opinion: ['Why do many healthy companies fail because of cash flow, not because of profit?', 'In your own words: what is the difference between profit and cash?', 'Do you agree that “cash is a fact”? Tell your teacher.'] },
];

/* ---------------- listenings ---------------- */
const LISTEN = [
  { id: 'listen-first-week-a2', level: 'A2', title: 'My first week at accounting school', speakers: ['Hana'], audio: 'audio/listen-first-week-a2.mp3',
    description: 'Hana started to study accounting at university. She tells us about her first week.',
    before: 'What was your first week at school or university like?', tags: ['listening', 'accounting', 'students', 'university', 'daily routine'],
    lines: ['My name is Hana and I study accounting at the university in Olomouc. This is my first year. My first week was busy, but I liked it.',
      'On Monday, we had a lecture about the balance sheet. The teacher, Dr Kučera, is very friendly. He said, “Accounting is the language of business.” I wrote it in my notebook.',
      'On Tuesday, we had our first seminar. We learnt the words debit and credit. At first I did not understand them, but my classmate Petra explained them to me over lunch. We use a lot of new English words, so I make a list every evening.',
      'On Thursday, we got our first homework. We have to record ten transactions in a journal and hand it in on Monday. I think it is difficult, but I will try. After class, we went for a coffee, and everybody said the same thing: “We need a calculator and a lot of patience.”'],
    items: [['What does Hana study?', ['accounting', 'law', 'English'], 'Co Hana studuje?'], ['What did Dr Kučera say about accounting?', ['It is the language of business.', 'It is easy.', 'It is only about tax.'], 'Co řekl doktor Kučera o účetnictví?'],
      ['Who explained debit and credit to Hana?', ['her classmate Petra', 'Dr Kučera', 'her mother'], 'Kdo vysvětlil Haně debet a kredit?'], ['What does Hana do every evening?', ['She makes a list of new English words.', 'She phones her parents.', 'She plays tennis.'], 'Co Hana dělá každý večer?'], ['What is the homework?', ['to record ten transactions in a journal', 'to write an essay', 'to read a book'], 'Jaký je domácí úkol?'], ['When must she hand it in?', ['on Monday', 'on Thursday', 'on Friday'], 'Kdy ho musí odevzdat?']],
    words: [['lecture', 'a talk by a teacher at university', 'The lecture was about the balance sheet.', 'přednáška'], ['seminar', 'a class where students talk and work together', 'We have a seminar on Tuesday.', 'seminář'], ['journal', 'the book where you write every transaction first', 'Record it in the journal.', 'účetní deník'], ['hand in', 'to give your work to the teacher', 'Hand in your homework on Monday.', 'odevzdat'], ['patience', 'the ability to wait and not get angry', 'You need a lot of patience.', 'trpělivost']],
    ask: 'What is the most difficult thing at the start of a new course?' },
  { id: 'listen-exam-prep-b1', level: 'B1', title: 'How I prepare for an accounting exam', speakers: ['Daniel'], audio: 'audio/listen-exam-prep-b1.mp3',
    description: 'Daniel is in his third year of accounting. He gives advice on how to prepare for exams.',
    before: 'How do you usually prepare for an exam? Do you have a system?', tags: ['listening', 'accounting', 'students', 'study tips', 'advice'],
    lines: ['I am in my third year of accounting, and I have passed all my exams so far, so my friends often ask me how I do it. The honest answer is that accounting is not a subject you can learn the night before.',
      'First, I do the exercises, not only the reading. If you only read about journal entries, you think you understand them. When you try to do ten of them, you find out what you really know. I usually take the problems from the end of each chapter.',
      'Second, I study with a friend. We give each other transactions, and the other person has to explain, out loud, which accounts go up and which go down. If you cannot explain it, you have not learnt it yet.',
      'Third, I make a one-page summary of every topic with the main formulas, for example, assets equal liabilities plus equity. I look at these pages on the tram. And finally, I sleep. Last year a friend studied until four in the morning, and in the exam he put a debit on the credit side. It is a very small mistake and a very big difference.'],
    items: [['What is Daniel’s main message?', ['Accounting cannot be learnt the night before.', 'Exams are easy.', 'Reading is enough.'], 'Jaké je Danielovo hlavní sdělení?'], ['Why does he do exercises, not only reading?', ['Exercises show what you really know.', 'Reading is boring.', 'The teacher checks them.'], 'Proč dělá cvičení a nejen čte?'],
      ['What does he do with his friend?', ['They explain transactions to each other out loud.', 'They write the exam together.', 'They compare notes only.'], 'Co dělá s kamarádem?'], ['What is on his one-page summaries?', ['the main formulas of each topic', 'whole chapters', 'old exam papers'], 'Co je na jeho jednostránkových shrnutích?'], ['Where does he look at the summaries?', ['on the tram', 'at the library', 'in bed'], 'Kde se na shrnutí dívá?'], ['What mistake did his friend make?', ['He put a debit on the credit side.', 'He forgot his calculator.', 'He arrived late.'], 'Jakou chybu udělal jeho kamarád?']],
    words: [['journal entry', 'a record of one transaction with debits and credits', 'She wrote ten journal entries.', 'účetní zápis'], ['chapter', 'one main part of a book', 'Read chapter four.', 'kapitola'], ['formula', 'a rule written with letters or symbols', 'Assets = liabilities + equity is a formula.', 'vzorec'], ['equity', 'what is left for the owners after all debts are paid', 'The equity of the company is growing.', 'vlastní kapitál'], ['summary', 'a short text with the main points', 'Write a one-page summary.', 'shrnutí']],
    ask: 'Which of Daniel’s three tips would work best for you? Why?' },
  { id: 'listen-lecture-b2', level: 'B2', title: 'A lecture: why double entry still matters', speakers: ['Dr Kučera'], audio: 'audio/listen-lecture-b2.mp3',
    description: 'A short extract from a first-year lecture: why accountants still use a system that is more than five hundred years old.',
    before: 'Why do you think a bookkeeping system from the fifteenth century is still in use today?', tags: ['listening', 'accounting', 'students', 'lecture', 'double entry', 'history'],
    lines: ['Good morning, everybody. Today I would like to answer a question that some of you asked me last week: why do we still use double-entry bookkeeping, a system that was first described in print in 1494 by an Italian monk named Luca Pacioli?',
      'The answer is that it solves a problem that has not changed: how can you be sure that your records are correct? In double entry, every transaction is written twice, as a debit in one account and a credit in another. At the end of the period, the total of the debits must equal the total of the credits. If they do not, you know immediately that there is an error, even if you do not yet know where.',
      'Of course, the system cannot catch everything. If you record the wrong amount on both sides, the books will still balance. If you forget a transaction completely, they will balance too. That is why accountants also check documents, compare bank statements with their records, and, in larger companies, are checked in turn by auditors.',
      'So the method is not magic, but it is a very good filter. Nowadays, software does the posting for us, yet the logic underneath is exactly the same one Pacioli described. If you understand it well, you will be able to understand every accounting system you meet in your career. Now, let us look at the first example on page twelve.'],
    items: [['Who first described double entry in print?', ['Luca Pacioli, an Italian monk', 'a modern auditor', 'Dr Kučera'], 'Kdo poprvé v tisku popsal podvojné účetnictví?'], ['What problem does double entry solve?', ['It helps you check that records are correct.', 'It saves paper.', 'It reduces taxes.'], 'Jaký problém podvojné účetnictví řeší?'],
      ['What must be true at the end of the period?', ['Total debits equal total credits.', 'Total assets are zero.', 'Profit is positive.'], 'Co musí platit na konci období?'], ['Which mistake does the system NOT catch?', ['the same wrong amount on both sides', 'a debit without a credit', 'adding up wrongly'], 'Kterou chybu systém nezachytí?'],
      ['What else do accountants do to check their records?', ['compare bank statements with their records', 'ask the owner', 'close the office'], 'Co dalšího účetní dělají pro kontrolu?'], ['What does the lecturer say about modern software?', ['It does the posting, but the logic is the same.', 'It has replaced double entry.', 'It is not reliable.'], 'Co lektor říká o moderním softwaru?']],
    words: [['double-entry bookkeeping', 'a system where every transaction is recorded on two sides', 'Double-entry bookkeeping is more than 500 years old.', 'podvojné účetnictví'], ['transaction', 'one business event with money', 'Each transaction is written twice.', 'účetní případ'], ['posting', 'copying entries from the journal to the ledger', 'Software does the posting.', 'zaúčtování'], ['auditor', 'a person who checks a company’s accounts independently', 'The auditors check the accounts.', 'auditor'], ['balance', 'to have two sides that are equal', 'The books balance.', 'souhlasit, být vyrovnaný']],
    ask: 'Name another old system that we still use today. Why does it still work?' },
];

module.exports = { X, STORIES, LISTEN };
