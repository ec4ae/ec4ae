/* FAR: topics in the 2027 blueprint that needed more room. Same format as the lessons. */
COURSE.add('FAR',String.raw`
#+ far-1
## Blueprint focus: transactions in another currency
A US company that buys or sells in a foreign currency records it at the rate **that day**. Until it is paid, the receivable or payable is restated at each balance sheet date. The change goes to **net income**.
$ On December 1 a company buys goods for 100,000 euros at $1.10, and pays on January 15. The rate is $1.14 on December 31 and $1.12 on January 15. // Dec 1: inventory and payable **110,000** // Dec 31: payable 114,000, **loss 4,000** // Jan 15: pays 112,000, **gain 2,000**. Inventory stays at 110,000
| You have a | Foreign currency gets stronger | Weaker |
| Receivable in that currency | Gain | Loss |
| Payable in that currency | Loss | Gain |
* **Single-step** statement: all revenues and gains, less all expenses and losses. **Multi-step** shows gross profit and operating income along the way. Net income is the same.
## Blueprint focus: statement of changes in equity
One column for each part of equity, and one row for each cause of change.
| | Common stock | Paid-in capital | Retained earnings | AOCI | Total |
| Opening | 100 | 400 | 900 | (20) | 1,380 |
| Net income | | | 210 | | 210 |
| Other comprehensive income | | | | 15 | 15 |
| Shares issued | 10 | 60 | | | 70 |
| Dividends | | | (80) | | (80) |
| Closing | 110 | 460 | 1,030 | (5) | **1,595** |
* **Error corrections** change **opening** retained earnings, net of tax.
? On November 1 a US company sells goods for 50,000 pounds at $1.30. The rate is $1.27 at December 31, and the customer has not paid. What is reported for the year?
+ A $1,500 loss in net income
- A $1,500 loss in other comprehensive income
- A $1,500 reduction of sales
- Nothing until payment
= 50,000 x (1.27 - 1.30) = -1,500. Changes on open balances from transactions go to net income.
? A US company owes 200,000 euros. The euro rises from $1.05 to $1.09 before year-end. What is the effect?
+ $8,000 loss
- $8,000 gain
- $8,000 added to inventory
- No effect until paid
= The debt now costs more dollars: 200,000 x 0.04 = 8,000.
? How does net income under a single-step income statement compare with the multi-step format?
+ It is the same
- It is higher, since gains are included
- It is lower, since cost of goods sold is an expense
- It excludes discontinued operations
= The formats group the lines in different ways. The total does not change.
? Opening equity is $800,000. Net income is $120,000, other comprehensive loss $10,000, dividends declared $40,000 and shares are issued for $75,000. What is closing equity?
+ $945,000
- $955,000
- $870,000
- $965,000
= 800,000 + 120,000 - 10,000 - 40,000 + 75,000 = 945,000.
% Payable in a currency that strengthens :: Transaction loss in net income

#+ far-4
? Which item of Form 10-K holds the audited financial statements?
+ Item 8
- Item 7
- Item 7A
- Item 1
= Item 7 is management's discussion and analysis, 7A covers market risk, and 8 has the statements and supplementary data.
? What does Item 7A of Form 10-K cover?
+ Quantitative and qualitative disclosures about market risk
- Management's discussion and analysis
- Audited financial statements
- Legal proceedings
= Item 7A deals with risks such as interest rates, currency and commodity prices.
? Which is in Part I of Form 10-Q?
+ Interim financial statements, management's discussion and market risk
- Audited annual statements
- Executive pay tables
- The auditor's opinion on internal control
= Part I Items 1 to 3 are the statements, the discussion and analysis, and market risk. Interim statements are reviewed, not audited.

#+ far-5
? A not-for-profit has salaries of $300,000. By job, $210,000 is for programs, $60,000 for management and $30,000 for fund-raising. What does GAAP require?
+ Show expenses by both nature and function in one place
- Show function only
- Show nature only, in the notes
- Show programs only
= All not-for-profits must give an analysis by nature and function: on a statement, in the notes, or in a separate statement.
? A charity collects $20,000 for a named family and must pass it on. How does the charity record it?
+ As a liability, since it is an agent
- As contribution revenue without restrictions
- As contribution revenue with restrictions
- As a gain
= With no power to choose who benefits, the charity is only an agent. The money is owed onward.
? A lawyer gives a charity 40 hours of free legal help that the charity would have had to buy, worth $250 an hour. What is recorded?
+ Contribution revenue and expense of $10,000
- Nothing, since no cash was received
- A disclosure only
- Contribution revenue of $10,000 with donor restrictions
= Specialized skill, given by someone who has it, and would otherwise be bought. All conditions are met.
? Which fund of a city should record a grant that may be spent only on street repairs?
+ Special revenue fund
- Enterprise fund
- Internal service fund
- Custodial fund
= Special revenue funds hold money restricted or committed to a certain operating purpose.
? Which statements use the economic resources measurement focus and accrual basis?
+ Government-wide and proprietary fund statements
- General fund statements
- All governmental fund statements
- Only capital projects funds
= Governmental funds use current financial resources and modified accrual. The others look like a business.

#+ far-6
## Blueprint focus: using receivables to raise cash
| Deal | What happens | Books |
| **Pledging** | Receivables back a loan in general | Keep them. **Disclose** |
| **Assignment** | Named receivables back a loan | Keep them, shown apart as assigned. Record a loan |
| **Factoring without recourse** | Sold. Buyer takes the risk | Remove them. Record the **loss or fee** |
| **Factoring with recourse** | Sold, but you cover bad ones | A sale only if control is given up. Record a **recourse liability**. Otherwise a loan |
$ A company sells $500,000 of receivables without recourse. The fee is 3%, and cash of $485,000 arrives. The clerk booked cash and removed only $485,000 of receivables. // Receivables are overstated by 15,000. Fix: debit **loss on sale 15,000**, credit receivables 15,000
## Blueprint focus: rollforward and tie-out
$ Opening receivables 300,000 + credit sales 2,000,000 - cash 1,900,000 - write-offs 12,000 - returns 18,000 = **370,000**
**Subledger and ledger differ?** Find which is wrong before you post.
* Entry posted to the ledger only, or to the subledger only
* A payment put in the wrong customer account does **not** change the total. It will not cause a difference.
* Only errors in the **general ledger** need a journal entry. Subledger errors are fixed in the subledger.
? A company borrows $400,000 and names $500,000 of its receivables as security. It still collects them. How are the receivables reported?
+ They stay on the balance sheet, and a loan of $400,000 is recorded
- They are removed, with a loss of $100,000
- They are netted against the loan
- They are reclassified as investments
= Assignment is a secured borrowing. The company keeps both the assets and the risk.
? Receivables of $250,000 are sold without recourse for $240,000. The bookkeeper debited cash 240,000 and credited receivables 240,000. What is the correcting entry?
+ Debit loss on sale 10,000, credit receivables 10,000
- Debit receivables 10,000, credit gain 10,000
- Debit cash 10,000, credit receivables 10,000
- Debit allowance 10,000, credit cash 10,000
= All $250,000 was sold. The missing 10,000 is the cost of the sale.
? The receivables ledger account shows $612,000 and the subledger $604,000. Which could explain it?
+ An $8,000 write-off posted only in the subledger
- An $8,000 receipt posted to the wrong customer
- An $8,000 sale recorded in neither
- An $8,000 increase in the allowance
= A write-off missing from the ledger leaves the ledger too high. A wrong customer or a missing sale does not cause a difference.
? Opening receivables are $90,000, credit sales $700,000, write-offs $5,000 and closing receivables $110,000. How much cash was collected?
+ $675,000
- $680,000
- $685,000
- $715,000
= 90,000 + 700,000 - 5,000 - 110,000 = 675,000.
% Pledged receivables :: Stay on the books, with disclosure
% Payment posted to the wrong customer: do ledger and subledger differ? :: No, the total is the same

#+ far-7
? The ledger shows inventory of $840,000. The count, priced correctly, is $822,000. The $18,000 gap is from theft. What entry is made?
+ Debit cost of goods sold 18,000, credit inventory 18,000
- Debit inventory 18,000, credit cost of goods sold 18,000
- Debit accounts payable 18,000, credit inventory 18,000
- No entry, since the ledger is the official record
= The count shows what exists. Shrinkage reduces inventory and is a cost of the period.
? The physical count of an item is 480 units; the records show 500. FIFO cost is $30, and net realizable value is $27. What is the total adjustment to inventory?
+ $2,040 decrease
- $600 decrease
- $1,440 decrease
- $1,500 decrease
= Records: 500 x 30 = 15,000. Correct: 480 x 27 = 12,960. The difference is 2,040: 600 for missing units and 1,440 for value.
? Opening inventory is $60,000, purchases $410,000, purchase returns $8,000, freight-in $6,000 and cost of goods sold $395,000. What is closing inventory?
+ $73,000
- $61,000
- $75,000
- $89,000
= 60,000 + 410,000 - 8,000 + 6,000 - 395,000 = 73,000.

#+ far-8
## Blueprint focus: software in the cloud
Does the customer have the right to **take** the software and run it itself, without a big penalty? If yes, it has a software license (an intangible asset). If no, it is a **service contract**.
| Cost of a cloud service contract | Treatment |
| Monthly fee | Expense as used |
| **Setup** work in the development stage: configuring, coding, testing | **Capitalize** |
| Choosing the vendor, **training**, moving old data | Expense |
* Spread the capitalized cost over the **term of the contract**, with renewals that are reasonably certain. Show it on the **same line as the fee**, not as amortization of an intangible.
$ Setup coding $90,000, training $15,000, data conversion $10,000. The contract is 3 years with a 2-year renewal that is reasonably certain. // Capitalize **90,000**. Yearly expense = 90,000 / 5 = **$18,000**, plus 25,000 now
## Blueprint focus: what belongs in the cost of an asset?
$ A $40,000 cooling unit has $2,400 of sales tax, $600 of delivery and $3,000 of installation. The same invoice has a $4,800 two-year service plan. // Asset = **46,000**. The service plan is a **prepaid expense**, used up over two years
* Research and development is **expensed**, even when it leads to a patent. Legal fees to **register** the patent, or to **defend it with success**, are capitalized.
? A company pays $120,000 to configure and test hosted software it cannot take away, and $20,000 to train staff. The noncancelable term is 4 years. What is first-year expense, for a full year?
+ $50,000
- $30,000
- $140,000
- $35,000
= Capitalize 120,000 and spread it over 4 years: 30,000. Training of 20,000 is expensed at once.
? An invoice shows equipment $75,000, sales tax $4,500, shipping $1,500 and a three-year maintenance contract $9,000. At what amount is the equipment recorded?
+ $81,000
- $75,000
- $90,000
- $79,500
= Tax and shipping are needed to get it ready. The maintenance contract is a prepaid expense.
? A company capitalized $300,000 of research cost to a patent, together with $25,000 of legal registration fees. What is the error?
+ Assets are overstated by $300,000
- Assets are overstated by $325,000
- Assets are understated by $25,000
- There is no error
= Research and development is expensed as incurred. The legal fees to obtain the patent are properly capitalized.
? The fixed asset subledger shows $1,460,000 and the ledger $1,500,000. A machine that cost $40,000 was sold, and only the subledger was updated. What is needed?
+ A ledger entry to remove the machine's cost and accumulated depreciation, and record the gain or loss
- A subledger entry to add the machine back
- A new depreciation rate
- No entry, since cash was received
= The ledger still carries the sold asset. The disposal entry fixes it.
% Cloud service contract: training cost :: Expense at once
% Cloud setup cost: where is the yearly expense shown? :: On the same line as the hosting fee

#+ far-9
? For a fair value measurement of a building, "highest and best use" means:
+ The use by market participants that gives the most value, if possible, legal and financially feasible
- The current use by the owner
- The use with the lowest cost
- The use that management plans next year
= Fair value looks at market participants, even if the owner uses the asset in another way.
? Which valuation approach discounts expected future cash flows?
+ Income approach
- Market approach
- Cost approach
- Equity approach
= Income turns future amounts into one present amount. Market uses prices of similar items. Cost uses replacement cost.

#+ far-10
## Blueprint focus: accrued costs that people forget
* **Vacation** pay is accrued if it is **earned already, builds up or vests, is probable and can be estimated**. Sick pay that builds up but does not vest may be accrued, but need not be.
* **Self-insurance**: accrue claims reported **and** an estimate of those that happened but are not yet reported.
* **Closing a site**: a **one-time termination benefit** is a liability when the plan is told to staff. If they must work past the minimum notice (at most 60 days), spread the cost over that work. Moving and retraining costs are expensed as incurred.
$ On November 1, 100 workers are told they will get $6,000 each if they stay until April 30 (6 months). // Total 600,000. At December 31, 2 of 6 months are worked: accrue **200,000**
* **Services used but not billed** (legal fees, cleaning in December, invoice in January) are a December liability.
## Blueprint focus: change of loan terms
1. Is the borrower in **trouble**, and did the lender give a **concession**? Then it is a troubled debt restructuring for the borrower.
2. If not, compare present values at the **old effective rate**. A change of **10% or more** is an **extinguishment**: remove the old debt, record the new at fair value, gain or loss. Under 10% is a **modification**: a new effective rate, no gain or loss.
## Blueprint focus: loan covenants
Use the **contract's** definition, not the textbook one.
$ The bank requires debt to EBITDA of no more than 3.0. Debt $4,500,000. Net income $700,000, interest $300,000, tax $250,000, depreciation $150,000. // EBITDA = 1,400,000. Ratio = 4.5 / 1.4 = **3.21**: broken
* A broken covenant that lets the lender call the debt makes it **current**, unless the lender waives its right for over a year (or it is probable that the breach will be cured in a grace period).
? Employees have earned 3,000 hours of vacation that carries over, at an average of $30. Payment is probable. What is recorded?
+ A $90,000 liability
- Nothing until taken
- A disclosure only
- A $90,000 reduction of equity with no expense
= Earned, builds up, probable and can be estimated: accrue 3,000 x 30.
? A company insures its own staff health costs. Claims of $80,000 are reported and unpaid. It estimates $25,000 for care already given but not reported. What is the liability?
+ $105,000
- $80,000
- $25,000
- $0, with disclosure
= Both have been incurred by the balance sheet date.
? On October 1 a company tells 50 workers they will each get $9,000 if they stay for 9 months until the plant closes. What is accrued at December 31?
+ $150,000
- $450,000
- $0
- $50,000
= Total 450,000. Service past the minimum notice period is required, so spread it: 3 of 9 months = 150,000.
? The present value of new loan terms, at the old effective rate, differs from the old by 14%. The borrower is healthy. How is the change treated?
+ As an extinguishment, with a gain or loss
- As a modification, with no gain or loss
- As a troubled debt restructuring
- As a change in estimate
= The 10% test is passed, so the old debt is removed and the new debt recorded.
? A loan covenant requires EBITDA of at least 4 times interest. Net income is $500,000, interest $200,000, taxes $140,000, depreciation and amortization $110,000. Is it met?
+ Yes, the ratio is 4.75
- No, the ratio is 3.20
- No, the ratio is 2.50
- Yes, the ratio is 4.20
= EBITDA = 500 + 200 + 140 + 110 = 950. Divide by 200 = 4.75.
? A long-term loan became callable at year-end when a covenant was broken. The lender has not waived its right. How is it classified?
+ Current
- Long-term
- Equity
- Half current, half long-term
= The lender can demand payment now, so it is current unless a waiver of more than one year is obtained.
? In January a company pays bills for legal work done in December ($14,000) and rent for January ($6,000). Neither was accrued. What is the effect on December's liabilities?
+ Understated by $14,000
- Understated by $20,000
- Overstated by $6,000
- No effect
= The legal service was received in December. January rent belongs to January.
% Vacation accrual, four conditions :: Already earned, builds up or vests, probable, can be estimated
% 10% test for changed debt :: 10% or more change in present value = extinguishment

#+ far-11
## Blueprint focus: owners' accounts in a pass-through entity
A partnership or limited liability company has a **capital account** for each owner and no retained earnings or income tax expense (at entity level, in most cases).
$ Ana: opening capital 80,000, adds 20,000, share of profit 45,000, draws 30,000. // Closing = **115,000**
* **Admitting a partner** by investing in the business: **bonus** method (move capital among partners) or **goodwill** method.
$ Two partners have total capital of 180,000. Cy pays in 60,000 for a one-third interest. // New total 240,000. One-third = 80,000. Cy gets a **bonus of 20,000** from the old partners
* **Commitments**: agreements to buy, build or lease later. Mostly **disclosed**. A **loss** on a firm purchase order is recorded.
* A **stock split** changes the number of shares and par. It needs **no** journal entry for amounts.
? Opening capital for partner Bo is $50,000. Bo adds $10,000, draws $18,000 and gets 40% of a $70,000 profit. What is closing capital?
+ $70,000
- $88,000
- $52,000
- $42,000
= 50,000 + 10,000 - 18,000 + 28,000 = 70,000.
? Partners with total capital of $150,000 admit Di, who pays $50,000 into the firm for a 20% interest, under the bonus method. What is Di's capital?
+ $40,000
- $50,000
- $30,000
- $37,500
= New total is 200,000. 20% is 40,000. The extra 10,000 is a bonus to the old partners.
? A company with 100,000 shares of $10 par declares a 2-for-1 split. What is the effect on total par value?
+ None: 200,000 shares at $5 par
- It doubles to $2,000,000
- It halves to $500,000
- Retained earnings falls by $1,000,000
= A split changes shares and par together. No amounts move.
? A company signed a contract to buy a building next year for $5,000,000, a fair price. What does it do at year-end?
+ Disclose the commitment if material
- Record an asset and a liability of $5,000,000
- Record a loss
- Nothing in any case
= Neither side has performed yet, and there is no loss. It is a commitment to disclose.
% Stock split entry :: None. Only shares and par per share change

#+ far-12
## Blueprint focus: contract costs
| Cost | Treatment |
| **Extra cost to win** a contract, such as a commission | Capitalize if it will be recovered. May expense if the period is **one year or less** |
| Salaries, ads, bids paid **win or lose** | Expense |
| **Cost to fulfil**: ties to a contract, creates resources for future work, will be recovered | Capitalize |
* Amortize as the goods or services pass to the customer, with likely renewals. Test for impairment.
$ A $12,000 commission is paid on a 3-year contract with an expected 1-year renewal, for which no new commission is due. // 12,000 / 4 = **$3,000** a year
? A salesperson gets a $9,000 commission for signing a 3-year service contract. No renewal is expected. What is first-year expense?
+ $3,000
- $9,000
- $0
- $4,500
= The cost of getting the contract is capitalized and spread over the 3 years.
? Which cost may be capitalized as a cost of obtaining a contract?
+ A commission due only because the contract was signed
- The sales manager's salary
- Travel to pitch, paid whether or not the bid wins
- Legal cost of drafting a losing bid
= Only costs that would not exist without winning the contract qualify.

#+ far-13
? A lessee guarantees that equipment will be worth $20,000 at the end of the lease. It expects a value of $14,000. How much of the guarantee goes into the lease liability?
+ $6,000, at present value
- $20,000, at present value
- $14,000, at present value
- Nothing
= The lessee includes the amount it will probably owe, which is 20,000 - 14,000.
? Rent rises each year with the consumer price index. How does the lessee measure the liability at the start?
+ Using the index at the start date, with no forecast of later changes
- Using a forecast of the index
- Leaving out all of the rent
- Using the highest possible rent
= Payments that depend on an index are measured with the index at commencement. Later changes are expensed as they happen.
? When is the price of a purchase option part of the lease payments?
+ When the lessee is reasonably certain to use it
- Always
- Never
- Only when the lessor asks
= The same condition makes the lease a finance lease.

#M far-15|1|Ratios, metrics and cash-basis statements|50
Two parts of the FAR blueprint sit outside the usual topics: **analyzing** statements, and statements that do **not** use GAAP. On the exam, ratio formulas are not given with multiple-choice questions, so learn them. We use the AICPA's own formula sheet, first tested in January 2027.
## Profit ratios
| Ratio | Formula |
| Gross margin | (Net sales - cost of goods sold) ÷ net sales |
| Return on sales | Income before interest income, interest expense and tax ÷ net sales |
| Return on assets | Net income ÷ **average** total assets |
| Return on equity | Net income ÷ **average** total equity |
## Short-term ratios
| Ratio | Formula |
| Current | Current assets ÷ current liabilities |
| Quick | (Cash + short-term marketable securities + net receivables) ÷ current liabilities |
| Receivables turnover | Sales, net ÷ **average** receivables, net |
| Inventory turnover | Cost of goods sold ÷ **average** inventory |
| Payables turnover | Cost of goods sold ÷ **average** payables |
| Days in receivables | **Ending** receivables ÷ (sales ÷ 365) |
| Days in inventory | **Ending** inventory ÷ (cost of goods sold ÷ 365) |
| Days in payables | **Ending** payables ÷ (cost of goods sold ÷ 365) |
~ **T**urnover uses **T**wo balances (the average). **D**ays uses the **D**ecember one (the ending balance).
## Debt ratios
| Ratio | Formula |
| Debt to equity | Total liabilities ÷ total equity |
| Total debt | Total liabilities ÷ total assets |
| Equity multiplier | Total assets ÷ total equity |
| Times interest earned | Earnings before interest and tax ÷ interest expense |
## Performance metrics
| Metric | Formula |
| EBITDA | Net income + interest + tax + depreciation + amortization |
| Price to earnings | Share price ÷ basic earnings per share |
| Dividend payout | Cash dividends ÷ net income |
| Asset turnover | Net sales ÷ average total assets |
$ Sales $1,460,000. Cost of goods sold $876,000. Receivables: opening 140,000, closing 180,000. Inventory: opening 100,000, closing 120,000. // Receivables turnover = 1,460,000 / 160,000 = **9.1 times** // Days in receivables = 180,000 / 4,000 = **45 days** // Inventory turnover = 876,000 / 110,000 = **8.0 times** // Days in inventory = 120,000 / 2,400 = **50 days**
## Reading them
* Days in receivables rises past the credit terms: customers pay late, or sales were pushed at year-end.
* Inventory turnover falls: slow or old goods.
* Current ratio good but quick ratio poor: too much is tied up in inventory.
* Return on equity far above return on assets: the company uses a lot of debt.
## Budget against actual
Variance = actual - budget. For **revenue**, more is **favorable**. For **cost**, more is **unfavorable**.
$ Budget sales 500,000, actual 540,000: **40,000 favorable** (8%). Budget cost 300,000, actual 330,000: **30,000 unfavorable** (10%). Profit is 10,000 better
## Special purpose frameworks
Not GAAP: **cash** basis, **modified cash** basis, **income tax** basis, **regulatory** basis, **contractual** basis. The titles must not look like GAAP titles.
| GAAP title | Cash or tax basis title |
| Balance sheet | Statement of assets and liabilities arising from cash transactions; or statement of assets, liabilities and equity, **income tax basis** |
| Income statement | Statement of cash receipts and disbursements; or statement of revenues and expenses, **income tax basis** |
* **Pure cash**: only cash is an asset. **Modified cash**: also records things with good support, such as equipment with depreciation, and loans.
* No statement of cash flows is needed. The notes must describe the basis and how it differs from GAAP.
* **Income tax basis**: follow the tax return's rules. Municipal interest and nondeductible costs still appear, as separate lines or in the notes.
## From cash to accrual
| To find | Start with | Add | Subtract |
| Revenue | Cash from customers | Rise in receivables, fall in unearned revenue | Fall in receivables, rise in unearned revenue |
| Expense | Cash paid | Rise in payables, fall in prepaids | Fall in payables, rise in prepaids |
| Cost of goods sold | Cash paid to suppliers | Rise in payables, fall in inventory | Fall in payables, rise in inventory |
$ Cash from customers 200,000. Receivables rose from 15,000 to 22,000. Unearned revenue rose from 4,000 to 9,000. // Revenue = 200,000 + 7,000 - 5,000 = **$202,000**
$ Cash paid for wages 88,000. Wages payable fell from 6,000 to 3,500. // Expense = 88,000 - 2,500 = **$85,500**
! A ratio means nothing alone. Compare it with last year, the budget, the industry or the loan contract.
? Cost of goods sold is $730,000. Inventory was $90,000 at the start and $110,000 at the end. What is days in inventory, on a 365-day year and ending inventory?
+ 55 days
- 50 days
- 45 days
- 60 days
= 730,000 / 365 = 2,000 a day. 110,000 / 2,000 = 55. The average would be used for turnover, not days.
? Net credit sales are $900,000. Net receivables were $80,000 and $120,000 at the start and end of the year. What is receivables turnover?
+ 9.0 times
- 7.5 times
- 11.3 times
- 4.5 times
= Average receivables are 100,000. 900,000 / 100,000 = 9.
? Cash is $40,000, short-term securities $25,000, net receivables $85,000, inventory $130,000, prepaids $10,000 and current liabilities $120,000. What is the quick ratio?
+ 1.25
- 2.42
- 2.33
- 1.33
= (40 + 25 + 85) / 120 = 1.25. Inventory and prepaids are left out.
? Total assets are $900,000 and total equity is $300,000. What is debt to equity?
+ 2.0
- 3.0
- 0.67
- 0.33
= Liabilities are 600,000. 600,000 / 300,000 = 2.0. The equity multiplier would be 3.0.
? Net income is $210,000, tax $70,000, interest $40,000, depreciation $55,000 and amortization $15,000. What is EBITDA?
+ $390,000
- $320,000
- $335,000
- $280,000
= 210 + 70 + 40 + 55 + 15 = 390 thousand.
? A share sells for $48. Basic EPS is $3.20 and diluted EPS is $3.00. What is the price-to-earnings ratio?
+ 15.0
- 16.0
- 15.5
- 0.07
= The formula uses basic earnings per share: 48 / 3.20 = 15.
? Income before tax is $260,000, after interest expense of $65,000. What is times interest earned?
+ 5.0 times
- 4.0 times
- 3.0 times
- 6.0 times
= Earnings before interest and tax = 325,000. Divide by 65,000 = 5.
? Which ratio best shows if a company can pay short-term debts without selling inventory?
+ Quick ratio
- Current ratio
- Inventory turnover
- Debt to equity
= The quick ratio counts only cash, securities and receivables.
? Actual labor cost is $212,000 against a budget of $200,000. How is it described?
+ $12,000 unfavorable, or 6%
- $12,000 favorable, or 6%
- $12,000 unfavorable, or 5.7%
- $12,000 favorable, or 5.7%
= Cost above budget is unfavorable. Divide by the budget: 12 / 200 = 6%.
? Which title fits statements prepared on the income tax basis?
+ Statement of revenues and expenses, income tax basis
- Income statement
- Statement of operations
- Statement of comprehensive income
= Titles must be changed so that readers do not think the statements follow GAAP.
? Cash received from customers was $350,000. Receivables fell by $12,000 and unearned revenue fell by $5,000. What is accrual revenue?
+ $343,000
- $357,000
- $367,000
- $333,000
= Less 12,000 that was earned last year. Plus 5,000 of old advances earned now. 350 - 12 + 5 = 343.
? A company paid $64,000 for insurance. Prepaid insurance rose from $8,000 to $14,000. What is accrual insurance expense?
+ $58,000
- $70,000
- $64,000
- $50,000
= 6,000 of the payment is for later periods. 64,000 - 6,000 = 58,000.
? Cash paid to suppliers was $420,000. Accounts payable rose $15,000 and inventory rose $22,000. What is cost of goods sold?
+ $413,000
- $427,000
- $457,000
- $383,000
= Purchases = 435,000. Less the 22,000 still in inventory = 413,000.
? Under the modified cash basis, which item is usually still recorded as an asset?
+ Equipment, with depreciation
- Accounts receivable from sales on credit
- Prepaid insurance of one month
- Interest earned but not received
= Modified cash keeps cash timing for revenue and expense, but records changes with strong support such as capital assets.
? Which statement is NOT needed in a full set of cash-basis financial statements?
+ Statement of cash flows
- Statement of assets and liabilities arising from cash transactions
- Statement of cash receipts and disbursements
- Notes that describe the basis
= The statements already show cash movements. Notes on the basis of accounting are needed.
? Net income is $300,000. Total assets were $2,200,000 and $2,800,000 at the start and end of the year. What is return on assets?
+ 12.0%
- 10.7%
- 13.6%
- 24.0%
= Average assets are 2,500,000. 300,000 / 2,500,000 = 12%.
? Days in receivables rose from 34 to 61, while credit terms stayed at net 30. Which is the LEAST likely cause?
+ A stricter policy on collections
- Large sales recorded in the last week of the year
- Customers in financial trouble
- An allowance that is too small
= Stricter collection would lower the days. The other causes raise ending receivables.
% Turnover or days: which uses the average balance? :: Turnover. Days uses the ending balance
% Quick assets :: Cash, short-term securities, net receivables
% Return on equity :: Net income / average equity
% EBITDA :: Net income + interest + tax + depreciation + amortization
% Equity multiplier :: Total assets / total equity
% P/E uses which EPS? :: Basic
% Cash-basis name for an income statement :: Statement of cash receipts and disbursements
% Cash to accrual: receivables rose :: Add the rise to cash received
% Times interest earned :: Earnings before interest and tax / interest expense
% Is a statement of cash flows needed for tax-basis statements? :: No
`);
