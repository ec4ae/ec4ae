/* FAR in full depth, part 1: financial reporting for businesses. Rules, entries, worked problems, and questions with a reason for every wrong answer. */
COURSE.add('FAR',String.raw`
#+ far-1
## The building blocks: elements
Every account belongs to one of these groups. The exam asks for the definitions, and then hides them in stories.
| Element | Meaning | Watch for |
| **Asset** | A present right to an economic benefit | The right must exist now. A plan to buy is not an asset |
| **Liability** | A present obligation to transfer an economic benefit | It can exist before anyone sends a bill |
| **Equity** | Assets less liabilities. In a not-for-profit: net assets | It is what is left, so it is never measured alone |
| **Revenues, expenses** | From ongoing major activities | Shown gross |
| **Gains, losses** | From side activities or events | Usually shown net |
| **Investments by, distributions to owners** | Trades with owners as owners | Never in net income |
| **Comprehensive income** | Every change in equity except trades with owners | Net income plus other comprehensive income |
* **Accrual accounting** records events when they happen. Cash may move earlier or later.
* **Accrued**: it happened, and cash comes later. **Deferred**: cash came first, and it has not happened yet.
| | Cash first | Cash later |
| You are the seller | Contract liability (deferred revenue) | Receivable |
| You are the buyer | Prepaid expense | Accrued liability |
J Year-end accrual: $9,000 of wages earned, paid next week // Dr Wages expense 9,000 // Cr Wages payable 9,000 // The work was done this year, so the cost belongs to this year.
J Year-end deferral: a $12,000 one-year policy was bought and expensed on October 1 // Dr Prepaid insurance 9,000 // Cr Insurance expense 9,000 // Three months were used. 12,000 x 9/12 = 9,000 is still an asset.
S FASB Concepts Statement 8, chapter 4
## From a trial balance to an income statement
This is the classic simulation. Work from top to bottom and stop at each subtotal.
| Account | Amount |
| Sales | $2,000,000 |
| Sales returns and allowances | 40,000 |
| Sales discounts | 20,000 |
| Beginning inventory | 200,000 |
| Purchases | 1,100,000 |
| Freight-in | 30,000 |
| Purchase returns | 10,000 |
| Ending inventory (count) | 220,000 |
| Sales commissions, advertising, freight-out | 180,000 |
| Office salaries, rent, legal fees | 260,000 |
| Interest expense | 50,000 |
| Gain on sale of investments | 30,000 |
| Uninsured flood loss | 80,000 |
| Loss from discontinued operations, before tax | 40,000 |
| Unrealized gain on available-for-sale debt, before tax | 20,000 |
| Tax rate | 25% |
1. Net sales = 2,000,000 - 40,000 - 20,000 = **$1,940,000**
2. Goods available = 200,000 + 1,100,000 + 30,000 - 10,000 = 1,320,000. Cost of goods sold = 1,320,000 - 220,000 = **$1,100,000**
3. Gross profit = 1,940,000 - 1,100,000 = **$840,000**
4. Operating income = 840,000 - 180,000 - 260,000 = **$400,000**
5. Pre-tax income from continuing operations = 400,000 - 50,000 + 30,000 - 80,000 = **$300,000**
6. Income from continuing operations = 300,000 - 75,000 tax = **$225,000**
7. Discontinued operations, net of tax = 40,000 - 10,000 = **$30,000 loss**
8. Net income = 225,000 - 30,000 = **$195,000**
9. Comprehensive income = 195,000 + 15,000 (the 20,000 gain after tax) = **$210,000**
! Two lines are shown net of tax: discontinued operations and other comprehensive income. The flood loss is not. It stays in the pre-tax numbers.
## Finding mistakes in an income statement
Simulations hand you a finished statement and a stack of documents. Ask four things about each document.
1. **Is it in the right year?** Check the shipping date and the service date, not the invoice date.
2. **Is it in the right line?** Freight-out is selling. Freight-in is inventory.
3. **Is the amount right?** Recompute interest, depreciation and prepaid items.
4. **Is it income at all?** Customer deposits, loans, owner money and other comprehensive income are not.
$ Draft pre-tax income is $300,000. You find: a $15,000 sale shipped FOB destination that arrives next year (its cost of $9,000 was removed from inventory); a $6,000 repair recorded as equipment on December 31; a $20,000 customer deposit in sales. // Sale: -15,000 + 9,000 = -6,000 // Repair: -6,000 // Deposit: -20,000 // Corrected income = 300,000 - 6,000 - 6,000 - 20,000 = **$268,000**
J Take out the early sale // Dr Sales 15,000 // Dr Inventory 9,000 // Cr Accounts receivable 15,000 // Cr Cost of goods sold 9,000 // The seller still owns goods that are on the way under FOB destination.
J Move the customer deposit // Dr Sales 20,000 // Cr Contract liability 20,000
## A discontinued operation from start to finish
Two tests must both be met: it is a **component** with its own operations and cash flows, and its disposal is a **strategic shift** with a major effect. Examples are leaving a region, a product line or a major customer group.
$ On September 30 a company commits to sell its only European division and meets every held-for-sale test. The division lost $90,000 in the year, before tax. Its carrying amount is $700,000. Fair value is $640,000 and selling costs are $25,000. The tax rate is 20%. It is still unsold at year-end. // Fair value less costs to sell = 640,000 - 25,000 = 615,000 // Write-down = 700,000 - 615,000 = 85,000 // Pre-tax loss = 90,000 + 85,000 = 175,000 // Reported net of tax = 175,000 x 80% = **$140,000**
J Write the division down // Dr Loss on classification as held for sale 85,000 // Cr Valuation allowance, division held for sale 85,000 // Depreciation stops from September 30. Future costs to sell and future losses are not accrued.
* **Later gains** are allowed only up to the losses recorded before.
* **Earlier years** on the statement are recast, so the division appears on the same line in every year.
* **On the balance sheet**, its assets and its liabilities are shown separately and not netted.
S ASC 205-20 (ASU 2014-08) | https://storage.fasb.org/ASU%202014-08.pdf // ASC 360-10 (from FAS 144) | https://storage.fasb.org/fas144.pdf
## Other comprehensive income: entries and format
~ Four items: **P-U-F-E**. **P**ension changes, **U**nrealized gains and losses on available-for-sale debt, **F**oreign currency translation, and the **E**ffective part of cash flow hedges. One rare extra is own-credit changes on debt at the fair value option.
J An available-for-sale bond rises by $20,000. The tax rate is 25% // Dr Available-for-sale securities 20,000 // Cr Unrealized gain, OCI 15,000 // Cr Deferred tax liability 5,000
* **One statement or two**: show it in one continuous statement, or in two statements placed one after the other. It may not appear only in the statement of changes in equity.
* **AOCI** is the running balance in equity. OCI is this year's change.
* **Reclassification**: when the bond is sold, its gain moves from AOCI to net income. OCI goes down by the same amount, so the gain is not counted twice.
$ A bond bought for $100,000 was worth $112,000 at the end of Year 1 and is sold for $115,000 in Year 2. Ignore tax. // Year 1: OCI +12,000 and net income 0 // Year 2: net income +15,000 and OCI -12,000 // Comprehensive income over both years = 12,000 + 3,000 = **$15,000**
S ASC 220 (from FAS 130) | https://storage.fasb.org/fas130.pdf
## Foreign currency entries
$ On November 15 a US company sells goods to a Spanish customer for 200,000 euros, due February 15. One euro is worth $1.10 on November 15, $1.07 on December 31 and $1.12 on February 15.
J November 15: the sale // Dr Accounts receivable 220,000 // Cr Sales 220,000
J December 31: restate the receivable // Dr Foreign currency transaction loss 6,000 // Cr Accounts receivable 6,000 // 200,000 x (1.10 - 1.07) = 6,000. Net income falls.
J February 15: collect // Dr Cash 224,000 // Cr Accounts receivable 214,000 // Cr Foreign currency transaction gain 10,000 // Sales are never changed.
! **Transaction** gains go to net income. **Translation** of a foreign subsidiary's statements goes to other comprehensive income.
S ASC 830 (from FAS 52) | https://storage.fasb.org/fas52.pdf
? Net sales are $900,000. Beginning inventory is $80,000, purchases are $500,000, freight-in is $20,000, freight-out is $15,000 and ending inventory is $90,000. What is gross profit?
+ $390,000
- $375,000 :: This also takes out freight-out, which is a selling expense.
- $410,000 :: This leaves out freight-in, which is part of the cost of goods.
- $300,000 :: This does not take ending inventory out of goods available.
= Cost of goods sold = 80,000 + 500,000 + 20,000 - 90,000 = 510,000. Gross profit = 900,000 - 510,000 = 390,000.
? Pre-tax income from continuing operations before a hurricane is $500,000. The hurricane causes an uninsured loss of $120,000. The tax rate is 25%. What is income from continuing operations?
+ $285,000
- $375,000 :: This leaves the loss out. It belongs in continuing operations.
- $410,000 :: This takes only the after-tax loss from pre-tax income.
- $255,000 :: This taxes $500,000 in full and gives no tax benefit for the loss.
= The loss is pre-tax inside continuing operations. (500,000 - 120,000) x 75% = 285,000.
? A component is held for sale. Its carrying amount is $420,000, fair value is $400,000 and selling costs are $15,000. It earned $50,000 before tax in the year. The tax rate is 30%. What is reported in discontinued operations?
+ $10,500 income
- $15,000 income :: This is the pre-tax amount.
- $35,000 income :: This leaves out the write-down.
- $24,500 loss :: This leaves out the component's own income.
= Write-down = 420,000 - 385,000 = 35,000. Pre-tax = 50,000 - 35,000 = 15,000. After tax = 15,000 x 70% = 10,500.
? A retailer closes 6 of its 400 stores in a region where it keeps 90 others. How are the results of the 6 stores reported?
+ In continuing operations
- In discontinued operations, net of tax :: A component must also be a strategic shift with a major effect.
- In other comprehensive income :: Store results are always part of net income.
- As a prior period adjustment :: Nothing was wrong in earlier years.
= Closing a few stores is not a strategic shift.
? A 100,000 pound payable is recorded at $1.25. The rate is $1.30 at year-end and $1.28 when it is paid next year. What is reported next year?
+ $2,000 gain
- $3,000 loss :: This is the total over both years.
- $5,000 loss :: This is the first year's loss.
- $2,000 loss :: The amount is right, but the debt became cheaper to pay.
= The payable was carried at 130,000 and settled for 128,000.
? Net income is $80,000. In the year, a $5,000 unrealized gain arose on available-for-sale debt, and a $3,000 gain from last year was moved to net income on a sale. Ignore tax. What is comprehensive income?
+ $82,000
- $85,000 :: This forgets to take the reclassified $3,000 out of OCI.
- $88,000 :: This adds the reclassified gain a second time.
- $80,000 :: This leaves OCI out.
= OCI = 5,000 - 3,000 = 2,000. The 3,000 is already in net income.
? Which one is included in comprehensive income but not in net income?
+ Foreign currency translation adjustment
- Loss on a foreign currency receivable :: Transaction losses go to net income.
- Dividends declared :: These are distributions to owners, so they are in neither.
- Unrealized gain on an equity security :: Equity securities are at fair value through net income.
= Translation adjustments go to OCI until the foreign unit is sold.
? A company paid $24,000 for two years of insurance on July 1, Year 1, and expensed it all. What entry corrects Year 1 before closing?
+ Debit prepaid insurance $18,000, credit insurance expense $18,000
- Debit prepaid insurance $6,000, credit insurance expense $6,000 :: $6,000 is the part that was used.
- Debit insurance expense $6,000, credit prepaid insurance $6,000 :: This is the entry if the payment had been recorded as an asset.
- Debit prepaid insurance $12,000, credit insurance expense $12,000 :: This uses one year of cover, not the 18 months left.
= 6 of 24 months were used. 24,000 x 18/24 = 18,000 is still prepaid.
? Which statement about the Codification is right?
+ Concepts Statements are not part of authoritative GAAP
- Industry practice outranks the Codification :: Practice is nonauthoritative.
- SEC rules replace the Codification for public companies :: They add to it.
- A new Accounting Standards Update is itself authoritative :: It changes the Codification, which is the authority.
= The Codification is the one source for nongovernmental entities. Concepts help only when it has no answer.
? Draft income is $90,000. Wages of $7,000 earned in December were not recorded, and rent of $10,000 received for January was recorded as income. What is corrected income?
+ $73,000
- $83,000 :: This fixes only the wages.
- $80,000 :: This fixes only the rent.
- $87,000 :: This adds the wages instead of subtracting them.
= 90,000 - 7,000 - 10,000 = 73,000.
% What are the two tests for a discontinued operation? :: It is a component with its own operations and cash flows, and the disposal is a strategic shift with a major effect.
% Which two lines on the statement are shown net of tax? :: Discontinued operations and other comprehensive income.
% How much is a component held for sale carried at? :: The lower of carrying amount and fair value less costs to sell.
% Asset, in the FASB's words made simple :: A present right to an economic benefit.
#+ far-2
## Building a classified balance sheet
Put each account through two questions. **Will it turn into cash, or need cash, within one year or the operating cycle, whichever is longer?** **Is it tied up for something long-term?**
| Account | Where it goes |
| Cash held for a plant to be built | Noncurrent, even though it is cash |
| Trading securities | Usually current |
| Inventory that takes 18 months to make and sell | Current, as the operating cycle is longer than a year |
| Cash surrender value of life insurance | Noncurrent |
| Deferred tax assets and liabilities | **Always noncurrent**, netted by tax authority |
| Bond payments due next year, paid from a noncurrent sinking fund | Noncurrent |
| Debt callable because a covenant was broken | Current, unless a waiver covers more than a year |
| Debt issuance costs | Subtract from the debt. Not an asset |
| Customer deposits returnable on demand | Current liability |
| Treasury stock | Subtract from equity. Never an asset |
$ Cash $90,000, of which $30,000 is set aside for a building. Trade receivables $120,000 with an allowance of $8,000. Inventory $150,000. Prepaid rent $12,000 for the next 18 months. Land held for resale in five years $200,000. // Cash 60,000 + receivables 112,000 + inventory 150,000 + prepaid 8,000 (12 of 18 months) // Current assets = **$330,000**
! Offsetting an asset against a liability is allowed only with a **legal right to offset** and the **intent** to use it, between the same two parties.
## Short-term debt that will be refinanced
Debt due within a year moves to noncurrent only if the company **intends** to refinance it long-term **and can prove it is able to**. Either proof works, if it is there **before the statements are issued**:
* It has already issued long-term debt or stock to pay it off, or
* It has a signed financing agreement that lasts more than a year, that is not broken, and with a lender able to perform.
**The amount moved** cannot be more than the new funds, or the smallest amount that will be available under the agreement.
$ A $500,000 note is due in March. In February, before the statements are issued, a bank signs a three-year loan for up to 80% of inventory. Inventory is expected to range from $400,000 to $600,000. // Least available = 400,000 x 80% = **$320,000** noncurrent // The other 180,000 stays current
! Paying the note off with company cash after year-end, and borrowing long-term later to replace the cash, does not count. That cash was a current asset at year-end, so the debt is current.
S ASC 470-10-45 (from FAS 6) | https://storage.fasb.org/fas6.pdf
## Accounting changes side by side
| Type | Example | What to do | Earlier years |
| **Principle** | Weighted average to FIFO | **Retrospective**: adjust opening retained earnings of the first year shown | Recast |
| **Principle, not practicable** | To LIFO, when old layers cannot be rebuilt | Start from the earliest date possible. For LIFO, opening inventory is the base layer | Not recast |
| **Estimate** | Useful life, salvage, credit losses | **Prospective**: now and later | Untouched |
| **Estimate, through a change in principle** | Depreciation method | Treated as an **estimate**: prospective | Untouched |
| **Reporting entity** | Consolidated in place of single statements | Retrospective | Recast |
| **Error** | Wrong math, misuse of facts, or a method that is not GAAP | **Restate**: adjust opening retained earnings | Restated |
* A change in principle must be to a **preferable** method, or be required by a new rule.
* **Direct effects**, such as the change in inventory and its tax, are pushed back. **Indirect effects**, such as a bonus based on profit, are recorded in the year of the change.
* If you cannot tell a change in principle from a change in estimate, treat it as an **estimate**.
$ Equipment cost $120,000 with a 10-year life and no salvage. After 4 years, the total life is changed to 8 years and salvage to $8,000. // Carrying amount = 120,000 - 48,000 = 72,000 // New yearly charge = (72,000 - 8,000) / 4 years left = **$16,000**
J Year 5 depreciation, after the change // Dr Depreciation expense 16,000 // Cr Accumulated depreciation 16,000 // Nothing is recorded for the first four years.
$ A truck cost $64,000 with an 8-year life and no salvage. Double-declining balance was used for 2 years, and the company now moves to straight-line. // Year 1: 16,000. Year 2: 48,000 x 25% = 12,000. Carrying amount = 36,000 // Straight-line = 36,000 / 6 = **$6,000** a year
S ASC 250 (from FAS 154) | https://storage.fasb.org/fas154.pdf
## Correcting an error, with entries
1. What was recorded? 2. What should have been? 3. Which accounts are wrong **today**? 4. If the year is closed, use **retained earnings** in place of the old income accounts.
$ On January 1, Year 1, a $100,000 machine with a 5-year life was charged to repairs. The mistake is found in Year 3. The tax rate is 25%. // At the start of Year 3: carrying amount should be 100,000 - 40,000 = 60,000 // Retained earnings are too low by 60,000 x 75% = **$45,000**
J Correct it at the start of Year 3 // Dr Machine 100,000 // Cr Accumulated depreciation 40,000 // Cr Deferred tax liability 15,000 // Cr Retained earnings 45,000 // Then record Year 3 depreciation of 20,000 as usual.
| Error at the end of Year 1 | Year 1 income | Year 2 income | Retained earnings, end of Year 2 |
| Ending inventory too **high** | Too high | Too low | Right |
| Accrued expense left out | Too high | Too low | Right |
| Prepaid expense left out | Too low | Too high | Right |
| Depreciation left out | Too high | Right | Too high |
| Purchase left out, and goods also not counted | Right | Right | Right, but Year 1 payables and inventory are too low |
* **Notes must show** the nature of the error, the effect on each line and on earnings per share, and the total effect on opening retained earnings.
~ An error that fixes itself takes **two years**. After that, no entry is needed, but earlier statements that are shown are still restated.
## Subsequent events, sorted
Ask one question. **Did the condition exist on the balance sheet date?**
| After year-end | Type | What to do |
| A customer in long decline goes bankrupt | Existed | **Adjust** the allowance |
| A customer's plant burns down after year-end | New | Disclose |
| A lawsuit over a past accident is settled | Existed | **Adjust** the liability |
| Inventory is sold below its carrying amount | Usually existed | **Adjust** |
| Bonds or stock issued, a business bought | New | Disclose |
| Market prices of securities fall | New | Disclose |
| A stock split or stock dividend | Special | **Adjust** all share and per-share amounts |
* **SEC filers** look at events until the statements are **issued**, and do not give the date.
* **Everyone else** looks until they are **available to be issued**, and gives the date in the notes.
S ASC 855 (from FAS 165) | https://storage.fasb.org/fas165.pdf // Going concern, ASU 2014-15 | https://storage.fasb.org/ASU%202014-15.pdf
## Checking notes against the statements
| The note says | Compare it with |
| Five-year debt maturities | Total debt on the balance sheet, before unamortized discount and issuance costs |
| Rollforward of property | Depreciation in the cash flow statement, and cash paid for property |
| Inventory by class | The one inventory line |
| Tax rate reconciliation | Tax expense on the income statement |
| Lease maturity table | Lease liability = total payments less interest |
| Allowance rollforward | Credit loss expense, and the net receivable |
$ The debt note lists payments of $50,000, $50,000, $50,000, $50,000, $50,000 and $250,000 after that. The balance sheet shows long-term debt of $441,000 and a current portion of $50,000. Unamortized issuance costs are $9,000. // Payments = 500,000. Less costs 9,000 = 491,000 // Balance sheet = 441,000 + 50,000 = **$491,000**. They agree
? A $300,000 note is due in four months. Before issuing its statements, the company sells $220,000 of ten-year bonds to pay it and will pay the rest from cash. How much of the note is current?
+ $80,000
- $0 :: Only the part replaced by long-term money can move.
- $300,000 :: The bonds prove both intent and ability for $220,000.
- $220,000 :: This is the noncurrent part.
= 300,000 - 220,000 = 80,000 will use current assets.
? A company switches from straight-line to the units-of-output method for its machines. How is it reported?
+ Prospectively, as a change in estimate
- Retrospectively, as a change in principle :: A depreciation method change is a change in estimate made through a change in principle.
- As a correction of an error :: Straight-line was acceptable.
- As a cumulative effect in this year's income :: That approach was ended by FAS 154.
= Use the carrying amount today and the new method from now on.
? A $90,000 asset with a 9-year life and no salvage is 3 years old. Its total life is cut to 7 years. What is depreciation this year, its fourth?
+ $15,000
- $12,857 :: This is 90,000 / 7, which goes back to the start.
- $10,000 :: This is the old charge.
- $22,500 :: This spreads cost over 4 years and forgets the depreciation already taken.
= Carrying amount = 90,000 - 30,000 = 60,000. Years left = 4. 60,000 / 4 = 15,000.
? Ending inventory of Year 1 was overstated by $12,000. The error is found after Year 2 closes, and Year 2 inventory is right. What is the effect on retained earnings at the end of Year 2?
+ None
- Overstated by $12,000 :: That was true at the end of Year 1.
- Understated by $12,000 :: Only Year 2 income was understated.
- Overstated by $24,000 :: The two errors cancel. They do not add.
= Year 1 income was too high by 12,000 and Year 2 too low by 12,000.
? In Year 4 a company finds that it never recorded $8,000 of amortization in Year 2. The tax rate is 25%. What adjustment is made to opening retained earnings of Year 4?
+ $6,000 decrease
- $8,000 decrease :: This is before tax.
- $6,000 increase :: Missing expense made earnings too high.
- No adjustment :: Missing amortization does not fix itself.
= Closed years are fixed through opening retained earnings, net of tax. 8,000 x 75% = 6,000.
? On January 20 a flood destroys a warehouse. The statements are issued March 1. What is done for the December 31 statements?
+ Disclose the loss in the notes
- Record the loss at December 31 :: The flood was not a condition at year-end.
- Do nothing, as it is next year's event :: Users would be misled if a major loss were not disclosed.
- Restate prior years :: There was no error.
= A new condition after year-end is disclosed if it is material.
? A company accrued $100,000 for a lawsuit at year-end. It settles for $135,000 before the statements are issued. What is the year-end liability?
+ $135,000
- $100,000 :: The settlement is better evidence of a condition that existed.
- $35,000 :: This is only the extra amount.
- $0, with a note :: The loss was probable and is now known.
= The accident came before year-end, so the statements are adjusted.
? What does a nonpublic company disclose about subsequent events that an SEC filer does not?
+ The date through which it looked at events
- Every event after year-end :: Only material ones are disclosed.
- The name of its auditor :: This is not part of the notes.
- Its forecast for the next year :: Forecasts are not required.
= SEC filers are exempt from giving the date.
? Which change needs earlier years to be recast?
+ From LIFO to FIFO
- From an 8-year to a 6-year useful life :: This is a change in estimate.
- From 2% to 3% for credit losses :: This is a change in estimate.
- From double-declining balance to straight-line :: This is treated as a change in estimate.
= LIFO to FIFO is a change in principle, which is retrospective.
? A year-end loan covenant was broken, so the lender can demand payment. The lender waives its right for nine months. How is the loan, due in six years, classified?
+ Current
- Noncurrent, because of the waiver :: The waiver must cover more than one year from the balance sheet date.
- Noncurrent, because it is due in six years :: The lender could still call it within the year.
- Half current and half noncurrent :: The whole amount can be called.
= The right to demand payment comes back within a year.
% Refinanced short-term debt: what two things are needed? :: Intent to refinance long-term, and proof of ability before the statements are issued.
% How is a change in depreciation method treated? :: As a change in estimate, prospectively.
% How long does a self-correcting error take to clear? :: Two years.
% Stock split after year-end: adjust or disclose? :: Adjust all share and per-share amounts.
#+ far-3
## A complete cash flow problem
Work this one with a pencil. It has every step that a simulation asks for.
| Balance sheet | Start | End |
| Cash | $40,000 | $100,000 |
| Accounts receivable, net | 80,000 | 105,000 |
| Inventory | 95,000 | 80,000 |
| Equipment | 300,000 | 370,000 |
| Accumulated depreciation | (100,000) | (110,000) |
| Accounts payable | 50,000 | 62,000 |
| Taxes payable | 15,000 | 10,000 |
| Dividends payable | 5,000 | 10,000 |
| Note payable for equipment | 0 | 20,000 |
| Bonds payable | 50,000 | 100,000 |
| Common stock | 95,000 | 95,000 |
| Retained earnings | 200,000 | 270,000 |
| Treasury stock | 0 | (22,000) |
* Net income is $120,000. Depreciation is $40,000. Equipment that cost $50,000, with $30,000 of depreciation, was sold for $30,000. A $20,000 note was signed to buy equipment.
1. **Gain** = 30,000 - (50,000 - 30,000) = 10,000. Take it out of operating.
2. **Operating** = 120,000 + 40,000 - 10,000 - 25,000 + 15,000 + 12,000 - 5,000 = **$147,000**
3. **Equipment bought** = 370,000 - 300,000 + 50,000 = 120,000. Cash part = 120,000 - 20,000 = 100,000
4. **Investing** = 30,000 - 100,000 = **-$70,000**
5. **Dividends declared** = 200,000 + 120,000 - 270,000 = 50,000. Paid = 50,000 - 5,000 = 45,000
6. **Financing** = 50,000 - 45,000 - 22,000 = **-$17,000**
7. **Check** = 147,000 - 70,000 - 17,000 = 60,000, and cash rose from 40,000 to 100,000
* **Also disclose**: $20,000 of equipment bought with a note, interest paid, and income taxes paid.
~ Asset **up**, cash **down**. Liability **up**, cash **up**.
## Where does it go? The hard ones
| Item | Section |
| Interest paid, interest received, dividends **received** | Operating |
| Dividends **paid** | Financing |
| Cost to repay debt early, such as a call premium | **Financing** |
| Interest part of paying off a zero-coupon bond | **Operating** |
| Principal part of the same payment | Financing |
| Insurance money for a destroyed building | Investing |
| Insurance money for lost inventory | Operating |
| Buying or selling available-for-sale or held-to-maturity debt | Investing |
| Loans made to others, and the principal they repay | Investing |
| Finance lease: principal and interest | Financing and operating |
| Operating lease payments | Operating |
| Taxes withheld from employees' shares and paid over | Financing |
| Payment of contingent consideration soon after buying a business | Investing |
| Later payments, up to the amount first recorded | Financing. Any excess is operating |
| Distribution from an equity method investee | Operating if it is a return **on** the investment, investing if a return **of** it |
* **Restricted cash** is part of the total at the bottom of the statement. Show a reconciliation if the balance sheet has more than one cash line. Moves between cash and restricted cash are not shown.
* **Cash equivalents** have an original maturity of three months or less **when you buy them**. A five-year note bought four years ago is not one, even if it is due next month.
* **Gross or net**: show borrowings and repayments separately, unless the items turn over quickly with a maturity of three months or less.
S ASU 2016-15 | https://storage.fasb.org/ASU%202016-15.pdf // ASU 2016-18, restricted cash | https://storage.fasb.org/ASU%202016-18.pdf // ASC 230 (from FAS 95) | https://storage.fasb.org/fas95.pdf
## Correcting a cash flow statement
$ A draft shows operating $200,000, investing -$90,000 and financing -$30,000. It includes $12,000 of dividends paid in operating, counts a $25,000 building bought by issuing stock as investing and as financing, and adds a $7,000 gain on a sale of land back to net income. // Dividends: operating +12,000, financing -12,000 // Building: investing +25,000, financing -25,000 // Gain: should be subtracted, so operating -14,000. The full proceeds belong in investing, and the draft left the 14,000 out: investing +14,000 // Operating **$198,000**, investing **-$51,000**, financing **-$67,000**
* The total was 80,000 before and is 80,000 after. Moving items between sections never changes the **net change in cash**.
! If your fix changes the total, something is wrong. Cash at the bank is a fact.
## What must be disclosed
* **Indirect method**: interest paid and income taxes paid.
* **Direct method**: a separate reconciliation of net income to operating cash.
* **Noncash activities**: converting debt to stock, buying assets with debt or stock, a new lease, exchanging assets.
* **Policy** for what counts as a cash equivalent.
* **Cash flow per share** may not be reported.
$ Interest expense is $30,000. Interest payable fell by $2,000. Bond discount amortized was $3,000. // Interest paid = 30,000 + 2,000 - 3,000 = **$29,000**
$ Tax expense is $50,000, of which $6,000 is deferred. Taxes payable rose by $4,000. // Taxes paid = 50,000 - 6,000 - 4,000 = **$40,000**
? Net income is $75,000. Depreciation is $18,000, a loss on sale of land is $4,000, receivables fell $6,000 and payables fell $9,000. What is operating cash flow?
+ $94,000
- $86,000 :: This subtracts the loss. A loss took no cash, so add it back.
- $82,000 :: This subtracts the fall in receivables. A fall means cash came in.
- $112,000 :: This adds the fall in payables.
= 75,000 + 18,000 + 4,000 + 6,000 - 9,000 = 94,000.
? A company calls $500,000 of bonds and pays $515,000. The carrying amount is $490,000. What is shown in financing?
+ $515,000 outflow
- $500,000 outflow :: The call premium is a financing cost too.
- $490,000 outflow :: Cash flows use cash, not carrying amounts.
- $15,000 outflow :: This is only the premium.
= The full payment is financing. The $25,000 loss is added back in operating.
? A zero-coupon bond was issued for $62,000 and repaid at $100,000. How is the repayment shown?
+ $38,000 operating and $62,000 financing
- $100,000 financing :: The part that is interest is operating.
- $100,000 operating :: The part first borrowed is financing.
- $38,000 financing and $62,000 operating :: These are the wrong way round.
= 100,000 - 62,000 = 38,000 is interest built up over the life.
? Retained earnings went from $310,000 to $365,000. Net income was $100,000. Dividends payable went from $12,000 to $7,000. What dividends were paid?
+ $50,000
- $45,000 :: This is the amount declared.
- $40,000 :: The payable fell, so more was paid than declared.
- $55,000 :: This is the change in retained earnings.
= Declared = 310,000 + 100,000 - 365,000 = 45,000. Paid = 45,000 + 5,000 = 50,000.
? A warehouse and its inventory are destroyed. Insurance pays $400,000 for the building and $90,000 for the inventory. How is the cash shown?
+ $400,000 investing and $90,000 operating
- $490,000 investing :: The type of loss decides the section.
- $490,000 operating :: The building was an investing asset.
- $490,000 financing :: No lender or owner is involved.
= Insurance proceeds follow the nature of what was lost.
? Cash went from $50,000 to $70,000 and restricted cash from $30,000 to $15,000. What net change does the statement explain?
+ $5,000 increase
- $20,000 increase :: This leaves out restricted cash.
- $35,000 increase :: Restricted cash fell. It did not rise.
- $15,000 decrease :: This is only restricted cash.
= Total went from 80,000 to 85,000.
? Which transaction is only disclosed and not shown in the body of the statement?
+ Converting bonds into common stock
- Buying treasury stock :: Cash is paid, so it is financing.
- Paying a stock issuance fee :: Cash is paid, so it is financing.
- Lending cash to a supplier :: Cash is paid, so it is investing.
= No cash moved in the conversion.
? Equipment rose from $250,000 to $310,000. Equipment costing $40,000 was sold. All purchases were in cash. What was paid for equipment?
+ $100,000
- $60,000 :: This forgets that the sale took $40,000 out of the account.
- $20,000 :: This subtracts the sale instead of adding it.
- $310,000 :: This is the ending balance.
= 310,000 - 250,000 + 40,000 = 100,000.
? Cost of goods sold is $600,000. Inventory rose $20,000 and accounts payable rose $35,000. What was paid to suppliers?
+ $585,000
- $615,000 :: The signs are the wrong way round.
- $655,000 :: This adds the rise in payables. Owing more means paying less.
- $545,000 :: This subtracts the rise in inventory.
= Purchases = 600,000 + 20,000 = 620,000. Paid = 620,000 - 35,000 = 585,000.
? Moving $9,000 of dividends paid from operating to financing changes the net change in cash by how much?
+ $0
- $9,000 increase :: Operating rises, but financing falls by the same amount.
- $9,000 decrease :: Financing falls, but operating rises by the same amount.
- $18,000 increase :: The two changes have opposite signs.
= Only the sections change.
% Cost of repaying debt early: which section? :: Financing.
% Is restricted cash in the cash flow total? :: Yes. The statement explains the change in cash, cash equivalents and restricted cash.
% How do you find dividends paid? :: Opening retained earnings plus income less closing gives dividends declared. Then adjust for the change in dividends payable.
#+ far-4
## Buying a subsidiary: the first consolidation
On the day of purchase, bring in the subsidiary at **fair value**, all of it, even if you bought less than 100%.
$ Parent pays $800,000 for 80% of Sub. The other 20% has a fair value of $200,000. Sub's books show stock of $200,000 and retained earnings of $400,000. Its equipment is worth $150,000 more than its carrying amount. // Total value = 800,000 + 200,000 = 1,000,000 // Net assets at fair value = 600,000 + 150,000 = 750,000 // Goodwill = 1,000,000 - 750,000 = **$250,000**
J Parent's books // Dr Investment in Sub 800,000 // Cr Cash 800,000
J Worksheet entry, on the day of purchase // Dr Common stock, Sub 200,000 // Dr Retained earnings, Sub 400,000 // Dr Equipment 150,000 // Dr Goodwill 250,000 // Cr Investment in Sub 800,000 // Cr Noncontrolling interest 200,000
~ Eliminate with **C-A-R**, then add **I-N-B-G**: **C**ommon stock, **A**dditional paid-in capital, **R**etained earnings of the sub; the **I**nvestment; **N**oncontrolling interest; the **B**alance sheet step-up; **G**oodwill.
* **Costs of the deal**, such as legal fees: expense. **Costs to issue stock**: reduce paid-in capital. **Costs to issue debt**: reduce the debt.
* **Bargain purchase**: if net assets are worth more than the price, check the values again, and then record a **gain**.
* Parent's own stock and retained earnings are the only ones in the consolidated balance sheet.
S ASC 810 (from FAS 160) | https://storage.fasb.org/fas160.pdf // ASC 805
## Noncontrolling interest, year by year
$ In the first year Sub earns $90,000 and pays dividends of $30,000. The $150,000 step-up is depreciated over 10 years. // Extra depreciation = 15,000. Sub's adjusted income = 90,000 - 15,000 = 75,000 // Noncontrolling share = 75,000 x 20% = **$15,000** // Its dividends = 30,000 x 20% = 6,000 // Ending noncontrolling interest = 200,000 + 15,000 - 6,000 = **$209,000**
* **Consolidated net income** includes all of Sub's income. Below it, split the total between the parent and the noncontrolling interest.
* Noncontrolling interest is part of **equity**, not a liability.
* **Dividends** from Sub to Parent are eliminated. Only the dividends to outside owners remain.
* **Buying or selling shares while keeping control** is an equity trade. There is no gain or loss.
* **Losing control**: record a gain or loss, and put any shares you keep at fair value.
## Intercompany sales, loans and rent
Pretend the group is one company. One company cannot sell to itself.
$ Sub sells goods that cost $70,000 to Parent for $100,000. Parent still has 40% at year-end. // Profit = 30,000. Still in inventory = 30,000 x 40% = **$12,000** // Real cost of the goods in stock = 70,000 x 40% = 28,000, not 40,000
J Worksheet entry // Dr Sales 100,000 // Cr Cost of goods sold 88,000 // Cr Inventory 12,000 // Sales go down by the full amount, even if everything was sold on.
J Next year, when the goods are sold outside // Dr Retained earnings 12,000 // Cr Cost of goods sold 12,000 // The profit is now real.
| Eliminate | Leave alone |
| Receivable and payable between them | Balances with outsiders |
| Interest income and expense on loans between them | Interest to banks |
| Rent and management fees between them | Real wages and rent |
| Profit in inventory or equipment still held | Profit on goods sold to outsiders |
* **Upstream** (Sub sells to Parent): the unrealized profit is shared with the noncontrolling interest. **Downstream** (Parent sells to Sub): it is all the parent's.
! Eliminating a $100,000 sale and its cost does not change net income unless goods are **still in stock**.
## A complete earnings per share problem
$ Net income is $500,000. There are 10,000 shares of 6%, $100 par convertible cumulative preferred, each convertible into 2 common shares. Common: 100,000 shares on January 1, and 20,000 more issued July 1. Options: 10,000 at $20, with an average price of $25. Bonds: $500,000 at 8%, convertible into 25,000 shares. The tax rate is 25%.
1. **Preferred dividends** = 10,000 x 100 x 6% = 60,000. Cumulative, so subtract them even if they are not declared
2. **Weighted shares** = 100,000 + 20,000 x 6/12 = 110,000
3. **Basic** = (500,000 - 60,000) / 110,000 = **$4.00**
4. **Options** add 10,000 - (10,000 x 20 / 25) = 2,000 shares and no income
5. **Bonds** add 500,000 x 8% x 75% = 30,000 of income over 25,000 shares = $1.20 a share
6. **Preferred** adds back 60,000 over 20,000 shares = $3.00 a share
7. Go from the smallest to the largest. Options: 440,000 / 112,000 = $3.93
8. Bonds: 470,000 / 137,000 = $3.43. It fell, so keep them
9. Preferred: 530,000 / 157,000 = $3.38. It fell again, so keep it
10. **Diluted** = **$3.38**
* If a step makes the figure go **up**, stop. That item is **antidilutive**.
* A **loss from continuing operations** makes every item antidilutive. Diluted equals basic.
* **Stock splits and stock dividends** are applied to every period, as if they had always been there.
* **Noncumulative** preferred dividends count only if they are declared.
* A contract that may be settled in cash or in shares is assumed to be settled in **shares**.
* Show both figures for income from continuing operations and for net income on the face of the statement. Amounts for discontinued operations may be on the face or in the notes.
S ASC 260 (from FAS 128) | https://storage.fasb.org/fas128.pdf // ASU 2020-06 | https://storage.fasb.org/ASU%202020-06.pdf
## SEC forms, item by item
| Form | When it is due | What it holds |
| **10-K** | 60, 75 or 90 days after year-end | Audited yearly statements |
| **10-Q** | 40 or 45 days after quarter-end | **Reviewed**, not audited, for the first three quarters only |
| **8-K** | **Four business days** after a major event | New auditor, new officers, a big purchase, bankruptcy, statements that can't be relied on |
* **10-K, Part II**: **Item 7** is management's discussion and analysis (MD&A). **Item 7A** is market risk in words and numbers. **Item 8** is the financial statements and supplementary data.
* **10-Q, Part I**: **Item 1** is the financial statements. **Item 2** is MD&A. **Item 3** is market risk.
* **60 days** is for large accelerated filers, **75** for accelerated filers and **90** for the rest. For the 10-Q, **40** is for both accelerated groups and **45** for the rest.
* A 10-K usually has **two** balance sheets and **three** years of income, cash flows and equity. Smaller reporting companies may show two years.
S Regulation S-X, 17 CFR 210 | https://www.ecfr.gov/current/title-17/chapter-II/part-210 // Regulation S-K, 17 CFR 229 | https://www.ecfr.gov/current/title-17/chapter-II/part-229 // Form 10-Q, 17 CFR 249.308a | https://www.ecfr.gov/current/title-17/chapter-II/part-249
? A parent pays $540,000 for 90% of a company. The fair value of the other 10% is $60,000. Net assets have a book value of $420,000 and a fair value of $500,000. What is goodwill?
+ $100,000
- $180,000 :: This uses book value.
- $90,000 :: This takes only 90% of the fair value of net assets and 90% of goodwill.
- $40,000 :: This leaves out the noncontrolling interest.
= 540,000 + 60,000 - 500,000 = 100,000. US GAAP records full goodwill.
? In a year, a 75% owned subsidiary earns $200,000 and pays $80,000 of dividends. Extra depreciation from the purchase is $20,000. By how much does noncontrolling interest rise?
+ $25,000
- $45,000 :: This leaves out its dividends.
- $30,000 :: This leaves out the extra depreciation.
- $75,000 :: This uses the parent's share.
= (200,000 - 20,000) x 25% = 45,000. Less 80,000 x 25% = 20,000. Rise = 25,000.
? A parent sells goods that cost $60,000 to its subsidiary for $90,000. The subsidiary has sold two-thirds of them. By how much is consolidated inventory reduced on the worksheet?
+ $10,000
- $30,000 :: This is the whole profit. Two-thirds is now real.
- $20,000 :: This is the part that has been sold on.
- $90,000 :: This is the sales figure.
= Profit 30,000 x 1/3 still held = 10,000.
? A parent has sales of $800,000, and its subsidiary has $300,000. The parent sold $50,000 of goods to the subsidiary, which has sold all of them. What are consolidated sales?
+ $1,050,000
- $1,100,000 :: This leaves in a sale from the group to itself.
- $1,000,000 :: This takes it out twice.
- $750,000 :: This leaves out the subsidiary's sales.
= 800,000 + 300,000 - 50,000 = 1,050,000.
? A company buys another for $2,000,000 in stock. It pays $40,000 for legal advice on the deal and $25,000 to register the shares. What is expensed?
+ $40,000
- $65,000 :: The cost of registering shares reduces paid-in capital.
- $25,000 :: This is the cost that reduces paid-in capital.
- $0 :: Deal costs are not part of goodwill.
= Legal advice is an acquisition cost, expensed as incurred.
? Net income is $300,000. There are 10,000 shares of 5%, $100 par noncumulative preferred, and no dividend was declared. Weighted common shares are 100,000. What is basic EPS?
+ $3.00
- $2.50 :: This subtracts a dividend that was not declared. That applies to cumulative stock.
- $2.73 :: This adds preferred shares to the common shares.
- $3.50 :: This adds the dividend.
= Noncumulative dividends count only if declared. 300,000 / 100,000 = 3.00.
? Shares: 60,000 on January 1; 12,000 issued on May 1; a 2-for-1 split on October 1. What is the weighted average?
+ 136,000
- 68,000 :: This leaves out the split.
- 102,000 :: This applies the split only from October.
- 144,000 :: This does not weight the May shares.
= (60,000 + 12,000 x 8/12) x 2 = 136,000.
? Options for 6,000 shares have an exercise price of $30. The average market price is $40 and the year-end price is $45. How many shares are added to the diluted count?
+ 1,500
- 2,000 :: This uses the year-end price.
- 6,000 :: This forgets that the cash received buys back shares.
- 4,500 :: This is the number of shares bought back.
= 6,000 - 6,000 x 30 / 40 = 1,500.
? Basic EPS is $2.00. Convertible bonds would add $60,000 to income after tax and 20,000 shares. What is their effect on diluted EPS?
+ None, as they are antidilutive
- They raise it to about $2.20 :: Antidilutive items are left out.
- They lower it by $3.00 :: $3.00 is the effect of each share.
- They are always included, under the if-converted method :: Only if they lower the figure.
= 60,000 / 20,000 = $3.00 a share, more than 2.00.
? Which item of Form 10-K holds management's discussion and analysis?
+ Part II, Item 7
- Part II, Item 7A :: This is market risk.
- Part II, Item 8 :: This is the financial statements.
- Part I, Item 1 :: This describes the business.
= In a 10-Q, it is Part I, Item 2.
? A public company replaces its auditor. When is Form 8-K due?
+ Within four business days
- Within 40 days :: This is a 10-Q deadline.
- With the next 10-K :: Major events are reported at once.
- Within 30 calendar days :: This is much too late.
= An auditor change is a listed 8-K event.
% Where does noncontrolling interest go? :: In equity, apart from the parent's equity.
% How do you find goodwill with less than 100% ownership? :: Price paid plus the fair value of the noncontrolling interest, less the fair value of net assets.
% Stock issuance costs in an acquisition :: Reduce additional paid-in capital.
% Form 10-Q, Part I, Items 1 to 3 :: Financial statements, MD&A, and market risk.
`);
