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
add('acc-terms-b1-match', { type: 'match', level: 'B1', area: V, tags: T('vocabulary', 'definitions'),
  title: 'Accounting terms: match the meaning', description: 'Match each term with its meaning.',
  pairs: [['turnover', 'the total amount of sales in a period'], ['gross', 'before tax and other costs are taken off'], ['net', 'after tax and other costs are taken off'],
    ['VAT', 'a tax added to the price of goods and services'], ['payroll', 'the list of employees and the pay they get'], ['refund', 'money paid back to you'], ['ledger', 'the main book of a company’s accounts']] });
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
module.exports = { PACK, TERMS, X };
