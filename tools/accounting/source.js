/* Source of the accounting pack (24 Dec 2026): A2, B1, B2. tools/accounting/build.js turns it into practice/exercises-accounting.js
   and practice/cz-tr-accounting.js (Czech under every question, sentence and option). Edit here, then run the build. Written for this site. */
'use strict';
const PACK = 'Accounting and finance';
const V = 'vocab', G = 'grammar', O = 'other';
const T = (...x) => ['accounting', 'finance', 'business English'].concat(x);
/* Czech for single words and short phrases; used for the answer options and word lists */
const TERMS = {
  'invoice': 'faktura', 'receipt': 'účtenka', 'income': 'příjem', 'expense': 'výdaj', 'expenses': 'výdaje', 'profit': 'zisk', 'loss': 'ztráta',
  'tax': 'daň', 'bookkeeper': 'účetní (vede knihy)', 'accountant': 'účetní', 'salary': 'plat', 'payslip': 'výplatní páska', 'bank statement': 'výpis z účtu',
  'balance sheet': 'rozvaha', 'assets': 'aktiva', 'liabilities': 'pasiva, závazky', 'equity': 'vlastní kapitál', 'revenue': 'výnosy, tržby', 'turnover': 'obrat',
  'cash flow': 'peněžní tok', 'due date': 'datum splatnosti', 'overdue': 'po splatnosti', 'VAT': 'DPH', 'depreciation': 'odpisy', 'accrual': 'časové rozlišení',
  'audit': 'audit', 'auditor': 'auditor', 'ledger': 'hlavní kniha', 'payroll': 'mzdy', 'budget': 'rozpočet', 'discount': 'sleva', 'deadline': 'termín',
  'accounts payable': 'závazky vůči dodavatelům', 'accounts receivable': 'pohledávky za odběrateli', 'net profit': 'čistý zisk', 'gross profit': 'hrubý zisk',
  'tax return': 'daňové přiznání', 'write off': 'odepsat', 'reconcile': 'odsouhlasit', 'settle': 'vyrovnat', 'issue': 'vystavit', 'pay': 'zaplatit', 'send': 'poslat', 'owe': 'dlužit',
  'a loss': 'ztráta', 'a profit': 'zisk', 'cash': 'hotovost', 'credit': 'dal (účetně), kredit', 'debit': 'má dáti (účetně)', 'stock': 'zásoby', 'inventory': 'zásoby',
  'fixed assets': 'dlouhodobý majetek', 'a bill': 'účet (v restauraci)', 'a fee': 'poplatek', 'a fine': 'pokuta', 'a refund': 'vrácení peněz', 'a deposit': 'záloha, vklad',
};

const X = [];
const add = (id, e) => X.push(Object.assign({ id, pack: PACK }, e));

/* ---------------- A2 ---------------- */
add('acc-words-a2-quiz', { type: 'quiz', level: 'A2', area: V, tags: T('vocabulary', 'basic words'),
  title: 'Accounting words: what do they mean?', description: 'Money in, money out. Choose the best word.',
  items: [
    ['A paper or e-mail that asks a customer to pay is an ___.', ['invoice', 'receipt', 'salary'], 'Papír nebo e-mail, který žádá zákazníka o platbu, je ___.'],
    ['When you pay in a shop, you get a ___ as proof of payment.', ['receipt', 'invoice', 'budget'], 'Když platíš v obchodě, dostaneš ___ jako doklad o zaplacení.'],
    ['Money that a company receives is its ___.', ['income', 'expense', 'tax'], 'Peníze, které firma dostává, jsou její ___.'],
    ['Money that a company spends is an ___.', ['expense', 'income', 'profit'], 'Peníze, které firma utrácí, jsou ___.'],
    ['If income is bigger than expenses, the company makes a ___.', ['profit', 'loss', 'tax'], 'Když jsou příjmy větší než výdaje, firma má ___.'],
    ['If expenses are bigger than income, the company makes a ___.', ['loss', 'profit', 'discount'], 'Když jsou výdaje větší než příjmy, firma je ve ___.'],
    ['A person who keeps the records of a company’s money is a ___.', ['bookkeeper', 'waiter', 'pilot'], 'Člověk, který vede záznamy o penězích firmy, je ___.'],
    ['You pay ___ to the state when you earn money.', ['tax', 'a discount', 'a receipt'], 'Když vyděláváš, platíš státu ___.'],
  ] });
add('acc-words-a2-match', { type: 'match', level: 'A2', area: V, tags: T('vocabulary', 'definitions'),
  title: 'Accounting words: match the meaning', description: 'Match each word with its meaning.',
  pairs: [['invoice', 'a bill you send to a customer'], ['receipt', 'proof that you paid'], ['salary', 'money you get from your job every month'],
    ['discount', 'a lower price'], ['deadline', 'the last day to do something'], ['budget', 'a plan for how much money you will spend']] });
add('acc-invoice-a2-gap', { type: 'gap', level: 'A2', area: V, tags: T('invoice', 'prepositions', 'verbs'),
  title: 'Invoices: fill the gap', description: 'Write one word.',
  items: [
    ['Please ___ the invoice by Friday. (give the money)', 'pay', 'Zaplaťte prosím fakturu do pátku.'],
    ['I will ___ you the invoice by e-mail. (give)', ['send', 'email'], 'Pošlu vám fakturu e-mailem.'],
    ['The invoice is due ___ the 30th of June.', 'on', 'Faktura je splatná 30. června.'],
    ['We ___ 5,000 crowns to the supplier. (We must pay)', 'owe', 'Dlužíme dodavateli 5 000 korun.'],
    ['The invoice is ___. It was due last week. (late)', 'overdue', 'Faktura je po splatnosti. Měla být splacena minulý týden.'],
    ['Keep the ___ from the shop. You need it for the tax office. (paper that shows you paid)', 'receipt', 'Nech si účtenku z obchodu. Potřebuješ ji pro finanční úřad.'],
    ['The total is 1,200 crowns, ___ VAT. (VAT is not included)', ['plus', 'without', 'excluding'], 'Celkem 1 200 korun, plus DPH.'],
  ] });
add('acc-office-a2-dialogue', { type: 'dialogue', level: 'A2', area: O, tags: T('dialogue', 'invoice', 'small business'),
  title: 'At the accountant’s office: a new client', description: 'Mr Dvořák has a small shop. He asks an accountant for help. A is the accountant, B is Mr Dvořák.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Good morning, Mr Dvořák. How can I {help} you?'],
    ['B', 'Good morning. I have a small shop and I need someone to do my {accounts|books}.'],
    ['A', 'Of course. Do you keep all your {receipts|invoices}?'],
    ['B', 'Yes, in a big box. But I do not {know|understand} what to do with them.'],
    ['A', 'No problem. Bring the box every month and I will enter everything into the {system|computer|software}.'],
    ['B', 'How much does it {cost}?'],
    ['A', 'It is 2,000 crowns a month. And I will also prepare your {tax} return in the spring.'],
    ['B', 'That is {great|fine|good}. Thank you very much!'],
  ], ask: 'Do you keep your receipts? Why (not)?' });
add('acc-sentences-a2-order', { type: 'order', level: 'A2', area: G, tags: T('word order', 'sentences'),
  title: 'Build the sentence: money at work', description: 'Put the words in order.',
  items: [
    ['I send an invoice to every customer.', 'Každému zákazníkovi posílám fakturu.'],
    ['The company makes a profit this year.', 'Firma má letos zisk.'],
    ['We pay our salaries on the tenth.', 'Platy vyplácíme desátého.'],
    ['Please keep all your receipts.', 'Uschovejte si prosím všechny účtenky.'],
    ['The accountant checks the numbers every month.', 'Účetní kontroluje čísla každý měsíc.'],
    ['Our expenses are higher than our income.', 'Naše výdaje jsou vyšší než naše příjmy.'],
  ] });
add('acc-mistakes-a2-circle', { type: 'circle', level: 'A2', area: G, tags: T('Czech mistakes', 'typical mistakes'),
  title: 'Money words: choose the right form', description: 'Tap the right form.', instructions: 'Tap the right form.',
  items: [
    ['She works as an {accountant|accounting} in a small firm.', 'accountant je člověk, accounting je obor.', 'Pracuje jako účetní v malé firmě.'],
    ['Can you give me the {receipt|bill} for this coffee?', 'Doklad o zaplacení je receipt. Bill je účet v restauraci.', 'Můžete mi dát účtenku za tuhle kávu?'],
    ['We {pay|make} taxes every year.', 'Daně se platí: pay taxes.', 'Daně platíme každý rok.'],
    ['I get my {salary|salaries} on the fifth of every month.', 'salary se většinou používá v jednotném čísle.', 'Plat dostávám pátého každého měsíce.'],
    ['The invoice is {for|to} 3,000 crowns.', 'Faktura na částku: invoice for 3,000.', 'Faktura je na 3 000 korun.'],
    ['I {need to|must to} send the invoice today.', 'Po must nepoužíváme to: I must send, I need to send.', 'Dnes musím poslat fakturu.'],
  ] });

/* ---------------- B1 ---------------- */
add('acc-reports-b1-quiz', { type: 'quiz', level: 'B1', area: V, tags: T('vocabulary', 'financial statements'),
  title: 'Financial statements and key terms', description: 'Choose the best word.',
  items: [
    ['The ___ shows what a company owns and owes on one day.', ['balance sheet', 'payslip', 'invoice'], '___ ukazuje, co firma vlastní a komu dluží k jednomu dni.'],
    ['Things a company owns, such as cash, stock and buildings, are its ___.', ['assets', 'liabilities', 'expenses'], 'Věci, které firma vlastní (hotovost, zásoby, budovy), jsou její ___.'],
    ['Money that a company owes to others (loans, unpaid bills) is called ___.', ['liabilities', 'assets', 'revenue'], 'Peníze, které firma dluží jiným (úvěry, neuhrazené účty), se nazývají ___.'],
    ['___ is all the money a company earns from selling its goods or services.', ['Revenue', 'Profit', 'Debt'], '___ jsou všechny peníze, které firma získá z prodeje zboží nebo služeb.'],
    ['Profit after all costs and taxes is called ___ profit.', ['net', 'gross', 'total'], 'Zisk po odečtení všech nákladů a daní se nazývá ___ zisk.'],
    ['Money that customers still owe you is called accounts ___.', ['receivable', 'payable', 'available'], 'Peníze, které vám zákazníci ještě dluží, jsou „accounts ___“.'],
    ['Money that you still owe to your suppliers is called accounts ___.', ['payable', 'receivable', 'reliable'], 'Peníze, které ještě dlužíte dodavatelům, jsou „accounts ___“.'],
    ['The movement of money into and out of a company is its ___.', ['cash flow', 'turnover', 'overdraft'], 'Pohyb peněz do firmy a z ní je její ___.'],
  ] });
add('acc-monthly-b1-gap', { type: 'gap', level: 'B1', area: V, tags: T('vocabulary', 'month end', 'collocations'),
  title: 'A month in the accounts department', description: 'Write one word.',
  items: [
    ['At the end of the month we ___ the books. (finish the records for the month)', 'close', 'Na konci měsíce uzavíráme knihy.'],
    ['I have to ___ the bank statement with our records. (check that they agree)', 'reconcile', 'Musím odsouhlasit výpis z účtu s našimi záznamy.'],
    ['The company made a ___ of 200,000 crowns last year. (income was higher than costs)', 'profit', 'Firma loni vydělala 200 000 korun.'],
    ['Our ___ is 5 million crowns a year. (total sales)', ['turnover', 'revenue'], 'Náš obrat je 5 milionů korun ročně.'],
    ['You can ___ some of these costs from your tax. (take them off before you pay tax)', 'deduct', 'Některé z těchto nákladů si můžete odečíst z daní.'],
    ['The tax ___ must be sent to the tax office by the end of March.', 'return', 'Daňové přiznání se musí odeslat finančnímu úřadu do konce března.'],
    ['Customers have thirty days to pay. After that, the invoice is ___.', 'overdue', 'Zákazníci mají třicet dní na zaplacení. Poté je faktura po splatnosti.'],
    ['Employees get their ___ at the end of the month. (a paper that shows pay and tax)', 'payslips', 'Zaměstnanci dostávají výplatní pásky na konci měsíce.'],
  ] });
add('acc-terms-b1-match', { type: 'match', level: 'B1', area: V, tags: T('vocabulary', 'definitions'),
  title: 'Accounting terms: match the meaning', description: 'Match each term with its meaning.',
  pairs: [['turnover', 'the total amount of sales in a period'], ['gross', 'before tax and other costs are taken off'], ['net', 'after tax and other costs are taken off'],
    ['VAT', 'a tax added to the price of goods and services'], ['payroll', 'the list of employees and the pay they get'], ['refund', 'money paid back to you'], ['ledger', 'the main book of a company’s accounts']] });
add('acc-closing-b1-dialogue', { type: 'dialogue', level: 'B1', area: O, tags: T('dialogue', 'month end', 'office'),
  title: 'Month-end: two colleagues check the numbers', description: 'Jana and Petr work in the accounts department. It is the last day of the month. A is Jana, B is Petr.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Petr, have you {finished|done} the bank reconciliation yet?'],
    ['B', 'Almost. There is one payment I cannot {find|match}. It is for 12,500 crowns.'],
    ['A', 'Let me look. Ah, that is the invoice from the printing company. We forgot to {enter|record|book} it.'],
    ['B', 'OK, I will add it now. Is the payroll {ready|done|finished}?'],
    ['A', 'Yes, I sent it to the bank this morning, so everyone will be paid on {time}.'],
    ['B', 'Good. And what about the invoices that are still {unpaid|overdue|open}?'],
    ['A', 'Three customers are late. I will send them a {reminder} today.'],
    ['B', 'Thanks. If we {finish} by five, we can close the month tonight.'],
  ], ask: 'What jobs would you find boring or hard in an accounts department?' });
add('acc-sentences-b1-order', { type: 'order', level: 'B1', area: G, tags: T('word order', 'sentences'),
  title: 'Build the sentence: reports and deadlines', description: 'Put the words in order.',
  items: [
    ['The tax return has to be sent by the end of March.', 'Daňové přiznání se musí odeslat do konce března.'],
    ['We have not received payment for the last invoice yet.', 'Platbu za poslední fakturu jsme ještě nedostali.'],
    ['If you pay within ten days, you get a discount.', 'Pokud zaplatíte do deseti dnů, dostanete slevu.'],
    ['She has been working as an accountant since 2019.', 'Pracuje jako účetní od roku 2019.'],
    ['Our profit was higher than we had expected.', 'Náš zisk byl vyšší, než jsme očekávali.'],
    ['The company is going to hire another bookkeeper.', 'Firma přijme dalšího účetního.'],
  ] });
add('acc-mistakes-b1-circle', { type: 'circle', level: 'B1', area: G, tags: T('Czech mistakes', 'typical mistakes'),
  title: 'Accounting English: typical Czech mistakes', description: 'Tap the right form.', instructions: 'Tap the right form.',
  items: [
    ['We need to {pay|do} the invoice before Friday.', 'Fakturu platíme: pay an invoice.', 'Musíme fakturu zaplatit před pátkem.'],
    ['The company made a {profit|gain} last year.', 'Zisk firmy je profit.', 'Firma měla loni zisk.'],
    ['I have to {fill in|fill} the tax return.', 'Formulář vyplňujeme: fill in (nebo fill out) a form.', 'Musím vyplnit daňové přiznání.'],
    ['We offer {advice|advices} on tax.', 'advice je nepočitatelné, bez -s.', 'Nabízíme poradenství v oblasti daní.'],
    ['She works {in|on} the accounts department.', 'V oddělení pracujeme: in the … department.', 'Pracuje v účtárně.'],
    ['The bill {includes|contains} VAT.', 'Cena zahrnuje DPH: includes VAT.', 'Účet zahrnuje DPH.'],
    ['The total is 4,000 crowns {excluding|without} VAT.', 'Bez DPH: excluding VAT (nebo plus VAT).', 'Celkem 4 000 korun bez DPH.'],
  ] });
add('acc-speak-b1', { type: 'speak', level: 'B1', area: O, tags: T('speaking', 'phone', 'invoice'),
  title: 'Say it: money at work', description: 'You work with invoices and payments. Say it clearly and politely.',
  instructions: 'Read the situation. Say what you would say. Then show a possible answer.',
  prompts: [
    ['A customer has not paid your invoice. It is two weeks late. Phone them.', 'Hello, this is Anna from Brno Print. I am calling about invoice number 2024-118. It was due two weeks ago. Could you tell me when we can expect the payment?', 'I am calling about… · It was due… · Could you tell me when…?'],
    ['You made a mistake on an invoice. Write to the customer.', 'Dear Mr Novák, I am sorry, there was a mistake on our invoice. The correct amount is 8,400 crowns. I am sending a new invoice today. Please ignore the first one.', 'I am sorry, there was a mistake… · The correct amount is… · Please ignore…'],
    ['A colleague asks what an accountant does all day.', 'I check that all the payments are correct, I prepare the monthly reports and I make sure we pay our taxes on time.', 'I check that… · I prepare… · I make sure…'],
    ['You need a receipt for your boss.', 'Excuse me, could I have a receipt, please? It is for my company, so I need the company name on it.', 'Could I have a receipt, please? · I need … on it'],
    ['You want to ask your boss for the budget for a new computer.', 'I would like to ask about the budget for a new computer. The old one is very slow. It would cost about 25,000 crowns. Is there any money for it this year?', 'I would like to ask about… · It would cost about… · Is there any money for…?'],
  ], ask: 'Which of these situations is the most difficult for you in English?' });

/* ---------------- B2 ---------------- */
add('acc-concepts-b2-quiz', { type: 'quiz', level: 'B2', area: V, tags: T('vocabulary', 'concepts', 'accrual', 'depreciation'),
  title: 'Accounting concepts: choose the best answer', description: 'Choose the best word or phrase.',
  items: [
    ['A company that buys a machine spreads its cost over several years. This is called ___.', ['depreciation', 'inflation', 'liquidation'], 'Firma, která koupí stroj, rozloží jeho cenu na několik let. Tomu se říká ___.'],
    ['Under ___ accounting, income is recorded when it is earned, not when the cash arrives.', ['accrual', 'cash', 'budget'], 'V ___ účetnictví se výnosy zachycují, když vzniknou, ne když přijdou peníze.'],
    ['If a customer will never pay, the company has to ___ the debt.', ['write off', 'write down', 'write in'], 'Pokud zákazník nikdy nezaplatí, firma musí dluh ___.'],
    ['An independent check of a company’s accounts is called an ___.', ['audit', 'estimate', 'invoice'], 'Nezávislá kontrola účetnictví firmy se nazývá ___.'],
    ['Revenue minus the cost of goods sold gives the ___ profit.', ['gross', 'net', 'retained'], 'Tržby minus náklady na prodané zboží dávají ___ zisk.'],
    ['Profit that the company keeps in the business instead of paying it to the owners is called ___ earnings.', ['retained', 'taxable', 'gross'], 'Zisk, který firma ponechá v podniku, se nazývá ___ earnings (nerozdělený zisk).'],
    ['Assets minus liabilities equals ___.', ['equity', 'revenue', 'turnover'], 'Aktiva minus pasiva se rovnají ___.'],
    ['A company can be profitable and still run out of money if its ___ is poor.', ['cash flow', 'brand', 'stock'], 'Firma může být zisková a přesto jí dojdou peníze, pokud je špatný její ___.'],
  ] });
add('acc-reporting-b2-gap', { type: 'gap', level: 'B2', area: V, tags: T('vocabulary', 'reporting', 'audit'),
  title: 'Reporting and audit: fill the gap', description: 'Write one word.',
  items: [
    ['The auditors found that the figures ___ the company’s real position. (showed it correctly: reflect)', ['reflect', 'reflected'], 'Auditoři zjistili, že čísla odrážejí skutečnou situaci firmy.'],
    ['Expenses must be ___ to the period in which they happened. (put in the correct period)', ['allocated', 'assigned', 'matched'], 'Náklady se musí přiřadit k období, ve kterém vznikly.'],
    ['We have to ___ for bad debts every year. (set aside money in case customers do not pay)', ['provide', 'make provision'], 'Každý rok musíme vytvořit rezervu na nedobytné pohledávky.'],
    ['The accounts were ___ by the end of the second quarter. (finished and approved)', ['finalised', 'finalized', 'signed off', 'approved'], 'Účetní závěrka byla dokončena do konce druhého čtvrtletí.'],
    ['The figures ___ with the bank statement. (They did not match.)', ['did not agree', 'do not agree', 'don’t agree', 'disagree'], 'Čísla nesouhlasí s výpisem z banky.'],
    ['The error was found, but the auditors asked us to ___ the accounts. (correct and issue them again)', ['restate', 'revise'], 'Chyba byla nalezena, ale auditoři nás požádali, abychom účetní závěrku opravili.'],
    ['The firm’s financial ___ ends on 31 March, not on 31 December. (the 12 months used for the accounts)', ['year'], 'Účetní rok firmy končí 31. března, ne 31. prosince.'],
    ['Interest on the loan is a ___ cost, not a one-off. (it happens every month)', ['recurring', 'regular', 'fixed'], 'Úrok z úvěru je opakující se náklad, ne jednorázový.'],
  ] });
add('acc-terms-b2-match', { type: 'match', level: 'B2', area: V, tags: T('vocabulary', 'definitions'),
  title: 'Advanced accounting terms: match the definition', description: 'Match each term with its meaning.',
  pairs: [['accrual', 'income or cost recorded when it happens, not when cash is paid'], ['depreciation', 'the fall in the value of an asset over time, shown as a cost each year'],
    ['liability', 'money or a duty that a company owes'], ['overhead', 'a regular business cost that is not linked to one product, such as rent'],
    ['audit trail', 'the records that show how a figure was reached'], ['write-off', 'removing a debt from the books because it will not be paid'],
    ['insolvent', 'not able to pay debts when they are due']] });
add('acc-audit-b2-dialogue', { type: 'dialogue', level: 'B2', area: O, tags: T('dialogue', 'audit', 'meeting'),
  title: 'The auditor asks questions', description: 'An auditor visits a company and talks to the finance manager. A is the auditor, B is the finance manager.',
  instructions: 'Write the missing words. Then read it out loud with a partner.',
  lines: [
    ['A', 'Thank you for seeing me. I would like to start with your largest {customer|client}.'],
    ['B', 'Of course. They account for about forty percent of our {revenue|sales|turnover}.'],
    ['A', 'I see that their invoices are often paid late. Have you made any {provision|allowance} for bad debts?'],
    ['B', 'Yes. We set aside two percent every quarter, and the {board|management} agreed it in January.'],
    ['A', 'Could you show me the {documents|papers|records} that support this payment of 480,000 crowns?'],
    ['B', 'Certainly. Here are the contract, the delivery note and the {invoice}.'],
    ['A', 'Thank you. One more thing: how do you {value|calculate} your stock at the end of the year?'],
    ['B', 'We use the lower of cost and market value, as we have done every year. It is all in the {notes|policy|accounts}.'],
  ], ask: 'Why do companies need an independent audit? Tell your partner.' });
add('acc-sentences-b2-order', { type: 'order', level: 'B2', area: G, tags: T('word order', 'sentences', 'passive'),
  title: 'Build the sentence: reports and controls', description: 'Put the words in order.',
  items: [
    ['The accounts will be checked by an independent auditor.', 'Účetnictví zkontroluje nezávislý auditor.'],
    ['Had we known about the error, we would have corrected it earlier.', 'Kdybychom o chybě věděli, opravili bychom ji dřív.'],
    ['Revenue is recorded when the goods are delivered, not when they are paid for.', 'Výnosy se zachycují, když je zboží dodáno, ne když je zaplaceno.'],
    ['Despite the rise in sales, the company made a loss.', 'Navzdory růstu tržeb byla firma ve ztrátě.'],
    ['The figures have to be approved before they are published.', 'Čísla se musí schválit, než se zveřejní.'],
    ['Not only did costs rise, but cash flow also fell.', 'Nejenže vzrostly náklady, ale klesl i peněžní tok.'],
  ] });
add('acc-mistakes-b2-circle', { type: 'circle', level: 'B2', area: G, tags: T('Czech mistakes', 'typical mistakes', 'false friends'),
  title: 'Accounting English: false friends and traps', description: 'Tap the right form.', instructions: 'Tap the right form.',
  items: [
    ['The auditors {carried out|made} an audit of the accounts.', 'Audit se provádí: carry out an audit (nebo do an audit).', 'Auditoři provedli audit účetnictví.'],
    ['An {audit|control} of the accounts is done once a year.', 'Control znamená spíš řízení než kontrolu účtů; kontrola účtů je audit.', 'Audit účetnictví se dělá jednou ročně.'],
    ['The {balance sheet|balance} shows assets and liabilities.', 'Česká „rozvaha“ je balance sheet.', 'Rozvaha ukazuje aktiva a pasiva.'],
    ['We {record|register} every payment in the system.', 'Platby v účetnictví zaznamenáváme: record.', 'Každou platbu zaznamenáváme do systému.'],
    ['The company is {liable|responsible} for the debt.', 'Za dluh ručí: liable for.', 'Firma ručí za dluh.'],
    ['Costs {have risen|have raised} by five percent.', 'rise nemá předmět: costs have risen. raise vyžaduje předmět: We have raised prices.', 'Náklady vzrostly o pět procent.'],
    ['The invoice is {payable|payed} within thirty days.', 'payable = splatný. Minulý čas od pay je paid, ne payed.', 'Faktura je splatná do třiceti dnů.'],
  ] });
add('acc-phrases-b2-flip', { type: 'flip', level: 'B2', area: V, tags: T('vocabulary', 'collocations', 'phrases'),
  title: 'Accounting phrases in use', description: 'Read the phrase, say it in your own words, then flip the card.',
  instructions: 'Say what the phrase means first. Then tap the card for an example.',
  cards: [
    ['balance the books', 'We worked late to balance the books before the audit.', 'zajistit, aby účty souhlasily', 'Pracovali jsme do noci, aby účty před auditem souhlasily.'],
    ['in the red', 'The company has been in the red for two years.', 'v mínusu, ve ztrátě', 'Firma je ve ztrátě už dva roky.'],
    ['in the black', 'After a hard year, we are finally in the black.', 'v plusu, v zisku', 'Po těžkém roce jsme konečně v plusu.'],
    ['cook the books', 'He went to prison for cooking the books.', 'falšovat účetnictví', 'Šel do vězení za falšování účetnictví.'],
    ['break even', 'We need to sell 500 units a month to break even.', 'dosáhnout bodu zvratu (nulový zisk)', 'Musíme prodat 500 kusů měsíčně, abychom se dostali na nulu.'],
    ['bottom line', 'The bottom line is that we lost money this quarter.', 'konečný výsledek (hospodaření)', 'Hlavní je, že jsme toto čtvrtletí prodělali.'],
    ['cut costs', 'The company cut costs by closing two offices.', 'snížit náklady', 'Firma snížila náklady zavřením dvou kanceláří.'],
    ['run out of cash', 'Many small firms run out of cash in the first year.', 'dojde jim hotovost', 'Mnoha malým firmám v prvním roce dojde hotovost.'],
  ] });

/* ---------------- readings and listenings: texts below ---------------- */
const STORIES = [
  { id: 'story-shoebox-a2', level: 'A2', title: 'The shoebox', icon: '1f4e6.svg', icons: ['1f4e6.svg', '1f9fe.svg', '1f4b6.svg', '1f4bb.svg'], minutes: 3,
    description: 'Eva has a small business. All her papers are in a shoebox. Then the tax office writes to her.',
    before: 'Where do you keep important papers: bills, receipts, contracts?', names: ['Eva', 'Mr Král', 'Plzeň'],
    tags: ['reading', 'story', 'accounting', 'receipts', 'past simple', 'small business'],
    pages: [
      ['Eva makes soap in Plzeň. She sells it at markets and on the internet. She likes her work, but she hates paperwork.', 'Every receipt and every invoice goes into a shoebox under her bed. In December, the box is full.'],
      ['One morning, a letter arrives from the tax office. “Please send us your tax return by 31 March,” it says. Eva looks at the box. She feels sick.', 'She cannot find the invoices from the summer. She cannot find the receipts for the new machine.'],
      ['Her friend Jana says, “Go to Mr Král. He is an accountant and he is very good.” Eva takes the box to his office.', 'Mr Král opens it and smiles. “I have seen worse,” he says. “One time, a man brought me his papers in a bag of potatoes.”'],
      ['In two weeks, Mr Král puts everything in order. Eva sees that she earned more money than she thought. She also sees that she paid too much for some things.', 'Now Eva has a new box. It has twelve folders, one for every month. She still hates paperwork. But she does not feel sick any more.'],
    ],
    gloss: { 'paperwork': ['the boring papers and forms you must fill in', 'I hate paperwork.', 'papírování'], 'accountant': ['a person whose job is to keep and check the money records of a person or company', 'My accountant does my taxes.', 'účetní'],
      'earned|earn': ['to get money for work', 'She earns 30,000 a month.', 'vydělat'], 'receipt|receipts': ['a paper that shows you paid', 'Keep the receipt.', 'účtenka'], 'invoice|invoices': ['a paper that asks a customer to pay', 'I send an invoice every month.', 'faktura'],
      'tax office': ['the state office that collects taxes', 'The tax office sent me a letter.', 'finanční úřad'], 'tax return': ['a form where you say how much you earned in a year', 'I send my tax return in March.', 'daňové přiznání'], 'soap': ['you use it to wash your hands', 'This soap smells of lemon.', 'mýdlo'],
      'shoebox': ['a box that new shoes come in', 'Her photos are in a shoebox.', 'krabice od bot'], 'folder|folders': ['a paper cover for keeping papers together', 'Put it in the blue folder.', 'složka'], 'machine': ['a piece of equipment that does a job', 'The new machine is very expensive.', 'stroj'] },
    items: [
      ['What does Eva sell?', ['soap', 'shoes', 'potatoes'], 'Co Eva prodává?'], ['Where are Eva’s papers at the beginning?', ['in a shoebox under her bed', 'in an office', 'on the internet'], 'Kde jsou Evy papíry na začátku?'],
      ['What does the letter from the tax office ask for?', ['her tax return', 'her soap', 'a new machine'], 'O co žádá dopis z finančního úřadu?'], ['Who is Mr Král?', ['an accountant', 'a market seller', 'a tax officer'], 'Kdo je pan Král?'],
      ['What did Eva learn about her money?', ['She earned more than she thought.', 'She earned nothing.', 'She owed the tax office a lot.'], 'Co se Eva dozvěděla o svých penězích?'], ['What does Eva have at the end?', ['a box with twelve folders', 'a computer', 'a new shop'], 'Co má Eva na konci?'] ],
    grammar: { title: 'Grammar check: past simple', intro: 'Choose the right form.', items: [['Last year, Eva ____ a lot of soap.', ['made', 'makes', 'make'], ''], ['A letter ____ one morning.', ['arrived', 'arrive', 'arrives'], ''], ['She ____ find the invoices.', ['could not', 'not could', 'did not could'], ''], ['Mr Král ____ the box and smiled.', ['opened', 'opens', 'open'], ''], ['Eva ____ that she earned more money.', ['saw', 'see', 'seen'], ''], ['She ____ too much for some things.', ['paid', 'payed', 'pay'], '']] },
    rule: { en: ['Past simple: regular verbs end in -ed (open - opened). Irregular verbs change: see - saw, pay - paid, find - found.', 'Negative: did not (could not) + base verb. Question: Did she find it?'], cz: ['Minulý čas prostý: pravidelná slovesa mají -ed (open - opened). Nepravidelná se mění: see - saw, pay - paid, find - found.', 'Zápor: did not (could not) + základní tvar. Otázka: Did she find it?'] },
    opinion: ['Do you keep your receipts? Where?', 'Would you like to be an accountant? Why (not)?', 'What happens to Eva’s business next? Tell your teacher.'] },
  { id: 'story-wrong-number-b1', level: 'B1', title: 'The wrong number', icon: '1f4ca.svg', icons: ['1f4ca.svg', '1f5a5.svg', '1f4b0.svg', '1f50d.svg'], minutes: 4,
    description: 'Martin finds an odd payment in the books on the last day of the quarter. One small number changes his week.',
    before: 'Have you ever found a mistake in a bill or a bank statement? What did you do?', names: ['Martin', 'Tereza', 'Ostrava'],
    tags: ['reading', 'story', 'accounting', 'mistakes', 'past perfect', 'office'],
    pages: [
      ['It was the last day of the quarter, and Martin was tired. He had worked in the accounts department of a furniture company in Ostrava for six years, and he had never seen anything strange.', 'Then he saw a payment of 84,000 crowns to a company called Nordline. He did not know the name.'],
      ['He checked the system. The payment had been approved by his boss, Tereza. But the invoice was missing. “Probably a mistake,” he thought, and wrote a note to ask her.', 'Tereza answered quickly: “It is fine. Do not worry about it.” That was exactly why Martin started to worry.'],
      ['That evening he stayed in the office. He looked at the last two years. Every quarter there was a small payment to Nordline, and every one was just under 90,000 crowns, the limit above which a second person had to approve.', 'Martin felt cold. Either Tereza was hiding something, or the company had a very good reason he did not know.'],
      ['The next morning he did not go to Tereza. He went to the finance director and showed her the list. She listened, then she picked up the phone and called the auditors.', 'It took a month to find out the truth. Nordline did not exist. Martin got a bonus and a new boss. He also learnt that, in accounting, a boring number can be the most interesting thing in the room.'],
    ],
    gloss: { 'seen|see': ['to notice with your eyes', 'I have never seen this before.', 'vidět'], 'small': ['not big', 'It was a small payment.', 'malý'], 'auditors|auditor': ['people who check a company’s accounts independently', 'The auditors come in March.', 'auditoři'],
      'accounts department': ['the part of a company that deals with its money records', 'She works in the accounts department.', 'účtárna'], 'quarter': ['three months of a company’s year', 'Sales grew in the second quarter.', 'čtvrtletí'], 'approved|approve': ['to say officially that something is OK', 'My boss approved the payment.', 'schválit'],
      'limit': ['the highest amount allowed', 'The limit is 90,000 crowns.', 'limit'], 'hiding|hide': ['to keep something secret', 'He is hiding the truth.', 'skrývat'], 'bonus': ['extra money you get as a reward', 'I got a bonus at Christmas.', 'prémie'], 'invoice': ['a paper that asks a customer to pay', 'The invoice is missing.', 'faktura'], 'furniture': ['tables, chairs, beds', 'They make office furniture.', 'nábytek'], 'director': ['a senior manager', 'The finance director is in the office.', 'ředitel'] },
    items: [
      ['Why did Martin notice the payment to Nordline?', ['He did not know the company, and there was no invoice.', 'It was very small.', 'It was not in the system.'], 'Proč si Martin plateb Nordline všiml?'], ['Who had approved the payment?', ['Tereza, his boss', 'The auditors', 'Martin himself'], 'Kdo platbu schválil?'],
      ['What did Tereza say when he asked?', ['“It is fine. Do not worry about it.”', '“Send it to the auditors.”', '“I do not know.”'], 'Co řekla Tereza, když se zeptal?'], ['What was strange about the payments over two years?', ['They were always just under the approval limit.', 'They were always on Fridays.', 'They were all to different companies.'], 'Co bylo na platbách za dva roky zvláštní?'],
      ['What did Martin do the next morning?', ['He went to the finance director.', 'He spoke to Tereza.', 'He left the company.'], 'Co Martin udělal druhý den ráno?'], ['What was the result?', ['Nordline did not exist, and Martin got a bonus.', 'Tereza got a bonus.', 'The payments were correct.'], 'Jaký byl výsledek?'] ],
    grammar: { title: 'Grammar check: past perfect', intro: 'Choose the right form.', items: [['He ____ in the accounts department for six years.', ['had worked', 'has worked', 'was worked'], ''], ['The payment ____ approved by Tereza.', ['had been', 'has been', 'was being'], ''], ['He ____ anything strange before.', ['had never seen', 'never had seen', 'has never saw'], ''], ['When he arrived, the others ____ already gone home.', ['had', 'have', 'were'], ''], ['She called the auditors after she ____ the list.', ['had seen', 'has seen', 'saw been'], ''], ['Nobody ____ about Nordline before that day.', ['had heard', 'has heard', 'was hearing'], '']] },
    rule: { en: ['Past perfect = had + past participle. We use it for something that happened before another moment in the past: Martin had worked there for six years (before that evening).'], cz: ['Předminulý čas = had + příčestí minulé. Používáme ho pro děj, který proběhl před jiným okamžikem v minulosti: Martin had worked there for six years (před oním večerem).'] },
    opinion: ['What would you do if you found a payment like Martin did?', 'Do you think Martin was right to go to the director? Why (not)?', 'Is it good or bad to have a limit above which a second person must approve a payment? Tell your teacher.'] },
  { id: 'story-cash-b2', level: 'B2', title: 'Profitable, and broke', icon: '1f4c8.svg', icons: ['1f4c8.svg', '1f4b8.svg', '1f3ed.svg', '1f9fe.svg'], minutes: 5,
    description: 'Lucie’s small factory had its best year ever. In March, it almost closed. How can a profitable company run out of money?',
    before: 'Is a company that makes a profit always safe? Why (not)?', names: ['Lucie', 'Zlín', 'Marek'],
    tags: ['reading', 'story', 'accounting', 'cash flow', 'business', 'conditionals'],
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
    opinion: ['Why do many healthy companies fail because of cash flow, not because of profit?', 'What would you do first if your customers paid you late?', 'Do you agree that “cash is a fact”? Tell your teacher.'] },
];

const LISTEN = [
  { id: 'listen-accountant-day-a2', level: 'A2', title: 'A day with an accountant', speakers: ['Hana'], audio: 'audio/listen-accountant-day-a2.mp3',
    description: 'Hana is an accountant. She tells us about a normal day in her office.',
    before: 'What does an accountant do? Say three things.', tags: ['listening', 'accounting', 'work', 'daily routine'],
    lines: ['My name is Hana and I am an accountant. I work in a small office in Olomouc. I start at eight o’clock, and the first thing I do is drink a big cup of coffee.',
      'Then I check my e-mails. Many clients send me their invoices and receipts. In the morning, I enter them into the computer. Every number must be correct, so I work slowly.',
      'At twelve, I have lunch with my colleague Petra. We usually talk about everything except work. After lunch, I phone clients. Today, a client with a bakery asked, “How much tax do I pay?” I explained it, and he said, “Thank you, now I understand.”',
      'On the tenth of every month, I prepare the salaries for twenty people. That is the most important day. If I make a mistake, nobody is happy. I finish work at four. I love my job because I like numbers, and numbers never lie.'],
    items: [['Where does Hana work?', ['in a small office in Olomouc', 'in a bakery', 'in a bank'], 'Kde Hana pracuje?'], ['What does she do first every morning?', ['She drinks coffee.', 'She phones clients.', 'She eats lunch.'], 'Co dělá každé ráno jako první?'],
      ['What does she enter into the computer?', ['invoices and receipts', 'e-mails from her boss', 'recipes'], 'Co zadává do počítače?'], ['Who does she have lunch with?', ['her colleague Petra', 'a client', 'her husband'], 'S kým obědvá?'], ['What did the client with the bakery ask?', ['How much tax he pays', 'How much bread to bake', 'For a salary'], 'Na co se zeptal klient s pekárnou?'], ['Why is the tenth of the month important?', ['She prepares the salaries.', 'It is her birthday.', 'She sends the tax return.'], 'Proč je desátého v měsíci důležitý den?']],
    words: [['invoice', 'a paper that asks a customer to pay', 'I send an invoice.', 'faktura'], ['receipt', 'a paper that shows you paid', 'Keep the receipt.', 'účtenka'], ['salary', 'money from your job each month', 'My salary is paid on the tenth.', 'plat'], ['client', 'a person who pays you for your work', 'I have ten clients.', 'klient'], ['tax', 'money you pay to the state', 'How much tax do I pay?', 'daň']],
    ask: 'Would you like Hana’s job? Why (not)?' },
  { id: 'listen-year-end-b1', level: 'B1', title: 'Year-end at the finance department', speakers: ['Daniel'], audio: 'audio/listen-year-end-b1.mp3',
    description: 'Daniel talks about the busiest time of the year for a finance team and what he has learnt from it.',
    before: 'Which time of the year is the busiest for you at work or at school? Why?', tags: ['listening', 'accounting', 'year end', 'work', 'present perfect'],
    lines: ['December is the busiest month of the year for our finance team. We have to close the books for the whole year, so we start to prepare in October. We have already checked the stock, and we have sent letters to every customer who owes us money.',
      'This year was harder than usual. In March, our company moved to a new accounting system, and we have been fixing small problems ever since. For example, some old invoices appeared twice, so our income looked higher than it really was. It took me two days to find the reason.',
      'What I have learnt is that the best way to avoid stress at year-end is to do a little every month. If you reconcile the bank statement every week and enter every invoice on the same day, there are no big surprises in December.',
      'This year we will finish on the twenty-second of December, so we can still enjoy Christmas. Last year we had to work on the twenty-fourth, and my wife was not happy. I promised that would never happen again.'],
    items: [['Why is December so busy for the finance team?', ['They have to close the books for the year.', 'They have to buy presents.', 'They have a lot of new customers.'], 'Proč je prosinec pro finanční tým tak rušný?'], ['When do they start to prepare?', ['in October', 'in March', 'on 22 December'], 'Kdy se začínají připravovat?'],
      ['What changed in March?', ['The company moved to a new accounting system.', 'Daniel changed jobs.', 'The team got bigger.'], 'Co se změnilo v březnu?'], ['What was wrong with the old invoices?', ['Some appeared twice.', 'They were lost.', 'They were too late.'], 'Co bylo špatně se starými fakturami?'],
      ['What is Daniel’s advice?', ['Do a little every month.', 'Work more at night.', 'Hire more people.'], 'Jaká je Danielova rada?'], ['Why was his wife unhappy last year?', ['He worked on 24 December.', 'He forgot the presents.', 'He travelled abroad.'], 'Proč byla loni jeho žena nespokojená?']],
    words: [['close the books', 'to finish the records of a period', 'We close the books on 31 December.', 'uzavřít účetní knihy'], ['stock', 'goods that a company has in store', 'We check the stock every year.', 'zásoby'], ['reconcile', 'to check that two sets of records agree', 'I reconcile the bank statement every week.', 'odsouhlasit'], ['income', 'money a company receives', 'Our income looked higher.', 'příjem'], ['surprise', 'something you did not expect', 'There were no surprises.', 'překvapení']],
    ask: 'Do you leave things to the last moment, or do you do a little every day?' },
  { id: 'listen-audit-b2', level: 'B2', title: 'My first audit', speakers: ['Adam'], audio: 'audio/listen-audit-b2.mp3',
    description: 'A young auditor talks about his first week checking the accounts of a family firm, and what surprised him.',
    before: 'Do you think an outsider can see problems in a company that the people inside cannot see? Why?', tags: ['listening', 'accounting', 'audit', 'work', 'reported speech'],
    lines: ['When I started working as an auditor, I imagined it would be like a detective story. The reality, at least in my first week, was a company’s receipts, a lot of coffee and a very small meeting room.',
      'The client was a family firm that produced wooden toys. The owner told me that everything was in order, and that his accountant had never made a mistake. I said I was sure it was true, and that I only needed to confirm it independently. That is what an audit is: not an accusation, but a second pair of eyes.',
      'On Wednesday I noticed that the stock in the accounts did not match the stock in the warehouse. The books said they had four thousand toys, but I counted about three thousand two hundred. The owner turned pale. It turned out that a large order had been sent to a customer but never recorded as a sale.',
      'It was an honest mistake, but if nobody had found it, the company would have paid tax on profit it had not earned. The owner thanked me and asked if I wanted a toy. I explained that I could not accept gifts from a client. He laughed and said, “Then I will send you an invoice.”'],
    items: [['What did Adam expect auditing to be like?', ['a detective story', 'a holiday', 'a sales job'], 'Jaký si Adam audit představoval?'], ['What did the family firm produce?', ['wooden toys', 'furniture', 'food'], 'Co rodinná firma vyráběla?'],
      ['How does Adam describe an audit?', ['a second pair of eyes, not an accusation', 'a way to catch criminals', 'a tax inspection'], 'Jak Adam audit popisuje?'], ['What was the problem with the stock?', ['The warehouse had fewer toys than the books said.', 'The warehouse had more toys than the books said.', 'The stock was stolen.'], 'Jaký byl problém se zásobami?'],
      ['What had caused it?', ['An order was sent but not recorded as a sale.', 'A worker stole toys.', 'The accountant counted wrongly.'], 'Co to způsobilo?'], ['Why did Adam refuse the toy?', ['He cannot accept gifts from a client.', 'He does not like toys.', 'It was too big.'], 'Proč Adam hračku odmítl?']],
    words: [['audit', 'an independent check of accounts', 'The audit took a week.', 'audit'], ['warehouse', 'a large building where goods are stored', 'The toys are in the warehouse.', 'sklad'], ['accusation', 'saying that someone did something wrong', 'This is not an accusation.', 'obvinění'], ['record', 'to write down in the accounts', 'The sale was never recorded.', 'zaznamenat'], ['independently', 'without being influenced by others', 'We check the figures independently.', 'nezávisle']],
    ask: 'What could be the most difficult thing about being an auditor?' },
];

module.exports = { PACK, TERMS, X, STORIES, LISTEN };
