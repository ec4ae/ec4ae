/* Deep dives for FAR: added to the end of each lesson, with extra questions and cards. */
COURSE.add('FAR',String.raw`
#+ far-1
## Deep dive: expenses, one line at a time
The exam often gives a trial balance and asks for one subtotal. Sort each account before you add anything.
| Item | Where it goes |
| Freight-in | Inventory, then cost of goods sold |
| Freight-out | Selling expense |
| Sales commissions, advertising, store rent | Selling expense |
| Officer salaries, accounting, legal, office rent | General and administrative expense |
| Interest expense, gains on investments | Other income and expense |
| Gain or loss on sale of equipment | Operating income, when that subtotal is shown |
| Loss from a strike, flood or lawsuit | Pre-tax in continuing operations |
* Rent shared by a store and an office is **split by space** between selling and administrative.
* Interest is a cost of financing, so it is never part of operating income for an ordinary company.
$ Sales $2,000,000; sales returns $50,000; opening inventory $300,000; purchases $1,100,000; freight-in $40,000; ending inventory $340,000; freight-out $25,000. // Net sales = 1,950,000 // COGS = 300,000 + 1,100,000 + 40,000 - 340,000 = 1,100,000 // Gross profit = **$850,000**. Freight-out is a selling expense, so it stays out.
## Deep dive: held for sale, step by step
All of these must be true before an asset or group is held for sale: management with authority commits to a plan, the asset can be sold as it is now, an active search for a buyer has begun, sale is **probable within one year**, the price is reasonable, and the plan is unlikely to be dropped.
1. Test and record any impairment under the held-for-use rules first.
2. Move to the lower of carrying amount or fair value less costs to sell.
3. Stop depreciation and amortization. Keep accruing interest on related debt.
4. Later increases in fair value are gains, but only up to the losses already recognized.
$ Carrying amount $900,000; fair value less cost to sell $820,000 at year-end and $870,000 the next quarter. // First loss = 80,000 // Later gain = **$50,000**. A rise to $950,000 would give a gain of only 80,000.
## Deep dive: comprehensive income and recycling
Items sit in **accumulated OCI** until a trigger moves them to net income. That move is a **reclassification adjustment**, and it stops the same gain being counted twice.
* Available-for-sale debt: reclassify when sold.
* Cash flow hedges: reclassify when the hedged item affects earnings.
* Foreign currency translation: reclassify when the foreign unit is sold or substantially liquidated.
* Pension amounts: amortized into pension cost over time.
$ Net income $500,000; unrealized gain on AFS debt $60,000; reclassified gain on AFS sold $15,000; translation loss $20,000; tax rate 20%. // OCI before tax = 60,000 - 15,000 - 20,000 = 25,000 // After tax = 20,000 // Comprehensive income = **$520,000**
! A gain already in net income this year must come **out** of OCI. Leaving it in both places counts it twice.
? Which cost is part of cost of goods sold rather than selling expense?
+ Freight-in on merchandise bought
- Freight-out to customers
- Sales commissions
- Rent of the retail store
= Freight-in is needed to bring goods to the place of sale, so it is an inventory cost. The others are costs of selling.
? An asset group is held for sale at $820,000 after an $80,000 write-down. Its fair value less cost to sell then rises to $950,000. What gain is recognized?
+ $80,000
- $130,000
- $0
- $50,000
= Gains on held-for-sale assets are limited to cumulative losses already recognized, which are $80,000.
? A company has net income of $400,000, an unrealized gain on available-for-sale debt of $30,000 and a foreign currency translation loss of $50,000, all net of tax. What is comprehensive income?
+ $380,000
- $400,000
- $430,000
- $350,000
= 400,000 + 30,000 - 50,000. Both items are OCI, and OCI is added to net income.
? Rent of $60,000 covers a building used one-third for offices and two-thirds as a store. How much is general and administrative expense?
+ $20,000
- $60,000
- $40,000
- $0
= Split by use: one-third of 60,000 is administrative, and 40,000 is selling.
% Freight-in versus freight-out :: Freight-in is inventory cost. Freight-out is selling expense.
% Limit on a later gain for held-for-sale assets :: Only up to losses already recognized
% What is a reclassification adjustment? :: Moving an item from accumulated OCI to net income when it is realized, so it is not counted twice
% Time test for held for sale :: Sale probable within one year
#+ far-2
## Deep dive: change in principle, with numbers
Retrospective means the statements read as if the new method had always been used. The effect of years **before** those presented goes to opening retained earnings, **net of tax**.
$ In Year 3 a company moves from weighted average to FIFO. Inventory under FIFO was higher by $50,000 at the end of Year 1 and by $80,000 at the end of Year 2. Tax rate 25%. Only Years 2 and 3 are shown. // Opening retained earnings of Year 2: +50,000 x 75% = **$37,500** // Year 2 pretax income is restated by the change in the difference: 80,000 - 50,000 = +$30,000
* Direct effects (inventory and its tax) are restated. **Indirect** effects, such as a bonus based on profit, are recorded only in the year of change.
* A change is allowed only if a new standard requires it or the new method is **preferable**.
* Moving from a method that is not GAAP to one that is GAAP is an **error correction**, not a change in principle.
## Deep dive: which errors fix themselves?
Counterbalancing errors reverse over two years. Ending inventory is the classic case.
| Ending inventory Year 1 overstated by 10,000 | Year 1 | Year 2 |
| Cost of goods sold | Understated 10,000 | Overstated 10,000 |
| Net income before tax | Overstated 10,000 | Understated 10,000 |
| Retained earnings at year-end | Overstated 10,000 | Correct |
* Errors that do not counterbalance: depreciation omitted, an asset expensed, or land wrongly depreciated. They stay until fixed.
$ A machine costing $50,000 with a 5-year life was expensed on January 1, Year 1. It is found in Year 3. // Two years of depreciation should have been 20,000, but 50,000 was expensed. // Pretax adjustment to opening retained earnings = **+$30,000**
~ For inventory errors: **ending** inventory and income move **together**. **Beginning** inventory and income move **opposite**.
## Deep dive: notes to the statements
* **Summary of significant accounting policies**: principles and methods chosen, such as inventory method, depreciation method and what counts as cash equivalents. Not amounts, and not details found in other notes.
* **Related parties**: disclose the relationship, the transactions, amounts and balances due. Do not say the terms are arm's length unless that can be proved. Normal pay is excluded.
* **Risks and uncertainties**: nature of operations, use of estimates, estimates that could change in the near term, and concentrations.
* **Interim reports**: each quarter is part of the year. Use the estimated **annual** effective tax rate. A temporary LIFO layer dip expected to be restored is not a gain. A property tax bill is spread over the quarters it benefits.
! "Changed the useful life" is an estimate. "Forgot to record depreciation" is an error. The first looks forward, the second looks back.
? Ending inventory of Year 1 was understated by $15,000 and no other errors were made. What is the effect on Year 2 pretax income?
+ Overstated by $15,000
- Understated by $15,000
- No effect
- Overstated by $30,000
= Year 1 ending inventory is Year 2 opening inventory. An understated opening balance lowers Year 2 COGS and raises income.
? On January 1, Year 1, a $90,000 machine with a 9-year life was charged to expense. The error is found at the start of Year 4. What is the pretax adjustment to opening retained earnings?
+ $60,000 increase
- $90,000 increase
- $30,000 decrease
- $30,000 increase
= Three years of depreciation is 30,000. The books show 90,000 of expense, so retained earnings are too low by 60,000.
? A company changes from the cash basis to the accrual basis, which GAAP requires. How is it reported?
+ As the correction of an error
- As a change in accounting principle
- As a change in estimate
- As a change in reporting entity
= Moving from a method that is not acceptable to one that is acceptable corrects an error.
? Which belongs in the summary of significant accounting policies?
+ The method used to depreciate equipment
- The maturity dates of long-term debt
- The amount of depreciation expense
- The terms of a lease
= The policy note states methods. Amounts, dates and terms go in other notes.
% Effect of overstated ending inventory :: Net income overstated this year, understated next year
% Indirect effects of a change in principle :: Recorded only in the year of change
% Interim income tax :: Estimated annual effective rate times year-to-date income
% Change from a non-GAAP method to GAAP :: Error correction
#+ far-3
## Deep dive: finding hidden cash with T-accounts
Exam questions rarely hand you the cash number. They give balances, and you solve for the missing piece.
$ Equipment was $400,000 at the start and $470,000 at the end. Equipment that cost $60,000, with accumulated depreciation of $45,000, was sold at a gain of $8,000. // Purchases = 470,000 - (400,000 - 60,000) = **$130,000** // Carrying amount sold = 15,000. Proceeds = 15,000 + 8,000 = **$23,000**
$ Retained earnings went from $250,000 to $310,000. Net income was $100,000. Dividends payable rose by $5,000. // Declared = 250,000 + 100,000 - 310,000 = 40,000 // Paid = 40,000 - 5,000 = **$35,000** in financing
## Deep dive: direct method conversions
| Cash flow | Start with | Adjust |
| Received from customers | Sales | - increase in receivables, + increase in unearned revenue |
| Paid to suppliers | COGS | + increase in inventory, - increase in accounts payable |
| Paid for operating expenses | Expense, without depreciation | + increase in prepaids, - increase in accrued liabilities |
| Paid for interest | Interest expense | - increase in interest payable, - discount amortized |
| Paid for income taxes | Tax expense | - increase in taxes payable, - increase in deferred tax liability |
$ COGS $700,000; inventory up $30,000; payables up $12,000. // 700,000 + 30,000 - 12,000 = **$718,000 paid to suppliers**
## Deep dive: items that trip people up
* **Bond discount amortization** is a noncash part of interest expense: add it back. **Premium** amortization is subtracted.
* **Equity method income** above dividends received is noncash: subtract the excess.
* **Trading securities**: usually operating. Available-for-sale and held-to-maturity: investing.
* **Finance lease** principal: financing. Finance lease interest and all of an operating lease payment: operating.
* **Stock dividends and splits**: not on the statement at all.
* **Debt prepayment costs** are financing. **Insurance proceeds** follow the nature of the loss: inventory is operating, a building is investing.
* A loan **made** is investing, and so is collecting its principal. The interest on it is operating.
~ Ask "who am I in this story?" If I am the borrower or the issuer, it is financing. If I bought the asset, it is investing.
! The indirect and direct methods give the **same** operating total. Only the layout of the operating section changes.
? Retained earnings rose from $180,000 to $230,000 and net income was $90,000. Dividends payable fell by $6,000. What cash dividends were paid?
+ $46,000
- $40,000
- $34,000
- $50,000
= Declared = 180,000 + 90,000 - 230,000 = 40,000. The payable fell, so 6,000 more was paid: 46,000.
? Interest expense is $52,000, including $4,000 of bond discount amortization. Interest payable rose by $3,000. What cash was paid for interest?
+ $45,000
- $52,000
- $51,000
- $59,000
= 52,000 - 4,000 noncash - 3,000 not yet paid.
? COGS is $500,000. Inventory fell by $20,000 and accounts payable fell by $15,000. What cash was paid to suppliers?
+ $495,000
- $505,000
- $535,000
- $465,000
= 500,000 - 20,000 + 15,000. A drop in payables means more was paid.
? An investor records $80,000 of equity method income and receives $30,000 of dividends from the investee's earnings. What adjustment is made under the indirect method?
+ Subtract $50,000
- Subtract $80,000
- Add $30,000
- Add $50,000
= Only the 30,000 is operating cash, so take out the 50,000 that did not arrive in cash.
% Cash paid for operating expenses :: Expense + increase in prepaids - increase in accrued liabilities
% Bond discount amortization in the indirect method :: Add back (premium: subtract)
% Principal on a finance lease :: Financing
% Equity method in operating cash flow :: Subtract income above dividends received
#+ far-4
## Deep dive: weighted average shares
Count shares for the part of the year they were outstanding. Splits and stock dividends go back to the beginning, as if they always existed.
$ January 1: 100,000 shares. April 1: issue 40,000. September 1: 2-for-1 split. December 1: buy back 12,000. // January to March: 100,000 x 2 x 3/12 = 50,000 // April to November: 140,000 x 2 x 8/12 = 186,667 // December: (280,000 - 12,000) x 1/12 = 22,333 // Weighted average = **259,000**
## Deep dive: diluted EPS in order
1. Start with basic EPS.
2. **Options**: use the treasury stock method. They dilute only if the average market price is above the exercise price.
3. **Convertible bonds**: add interest x (1 - tax rate) on top and the new shares below.
4. **Convertible preferred**: add back the preferred dividend and add the shares.
5. Take each one from most to least dilutive, and stop when EPS would rise.
$ Net income $500,000; 100,000 shares; tax 25%. Options for 10,000 shares at $30, average price $40. Convertible bonds of $1,000,000 at 6% convert to 20,000 shares. // Basic = $5.00 // Options: 10,000 - (300,000 / 40) = 2,500 extra shares // Bonds: interest 60,000 x 75% = 45,000, or 2.25 a share, which is below 5.00, so dilutive // Diluted = 545,000 / 122,500 = **$4.45**
* **Contingently issuable** shares count in basic EPS once all conditions are met.
* If there is a **loss from continuing operations**, everything is antidilutive, so diluted equals basic.
* Public companies show EPS for income from continuing operations and net income on the face of the income statement. Discontinued operations can go on the face or in the notes.
## Deep dive: intercompany profit in fixed assets
A gain on equipment sold inside the group is not real to outsiders. Remove the gain now, then add it back a little each year through lower depreciation.
$ Parent sells a machine with a $50,000 carrying amount to its subsidiary for $80,000. Five years are left. // Year of sale: remove a gain of 30,000 and extra depreciation of 6,000 // Consolidated income falls by **$24,000** in the first year, then rises by 6,000 a year
## Deep dive: what the SEC asks for
* **Regulation S-X** covers the form and content of financial statements. **Regulation S-K** covers the other disclosures, such as the discussion by management (MD&A).
* A 10-K has two years of balance sheets and three years of the other statements. Smaller reporting companies give two years. A 10-Q is **reviewed**, not audited.
* The 10-Q is due in 40 days for large accelerated and accelerated filers, and in 45 days for others. Most 8-K events are due in **4 business days**.
! A 10% stock dividend in December still counts from January 1. Cash raised in December counts for one month only.
? A company has 60,000 shares on January 1, issues 24,000 on May 1 and declares a 10% stock dividend on October 1. What is the weighted average number of shares?
+ 83,600
- 76,000
- 82,000
- 92,400
= (60,000 + 24,000 x 8/12) x 1.10 = 76,000 x 1.10 = 83,600. The stock dividend applies to the whole year.
? Options for 6,000 shares have an exercise price of $20 and the average market price is $25. How many incremental shares are added?
+ 1,200
- 6,000
- 4,800
- 1,500
= 6,000 - (6,000 x 20 / 25) = 6,000 - 4,800.
? Basic EPS is $2.00. Convertible bonds would add $90,000 of after-tax interest and 30,000 shares. How are they treated?
+ They are left out as antidilutive
- They are included, as all convertibles are
- Only the shares are added
- Only the interest is added
= 90,000 / 30,000 = $3.00 a share, which is above $2.00, so including them would raise EPS.
? A parent sells equipment to its subsidiary at a $40,000 gain with 8 years left. What is the net effect of the elimination on consolidated income in the first year, for a sale on January 1?
+ $35,000 decrease
- $40,000 decrease
- $5,000 decrease
- No effect
= Remove 40,000 of gain and 40,000 / 8 = 5,000 of extra depreciation.
% Treasury stock method :: Options - (options x exercise price / average market price)
% How do you test a convertible bond for dilution? :: After-tax interest / new shares is less than basic EPS
% 10-Q assurance :: Review, not audit
% Regulation S-X versus S-K :: S-X: financial statements. S-K: other disclosures such as MD&A
#+ far-5
## Deep dive: following one gift through the books
$ In Year 1 a donor gives $200,000 cash that must be spent on a youth program. In Year 2 the charity spends $150,000 on it. // Year 1: contribution revenue **with** donor restrictions, 200,000 // Year 2: release 150,000 to net assets **without** donor restrictions, and record a 150,000 expense there // Left in restricted net assets: **$50,000**
* A gift to buy a building is released when the building is **placed in service**, unless the donor says it must be used for a set time.
* An **endowment** is kept forever by the donor's rule. Its income is restricted until it is appropriated for spending.
* An **underwater** endowment is worth less than the original gift. The whole fund, with the shortfall, stays in net assets with donor restrictions.
* If a restriction is met in the same period as the gift, the charity may choose to report the gift directly as without restrictions, if it does so every time.
## Deep dive: pledges and present value
$ A donor promises $30,000 a year for 3 years, with the first payment in one year. The rate is 5% and the annuity factor is 2.72325. // Contribution revenue now = 30,000 x 2.72325 = **$81,698**, with a time restriction // The growth in present value each year is more **contribution revenue**, not interest income
* Record an allowance for promises that will not be collected.
* An **intention to give**, such as being named in a will, is not recorded until it becomes unconditional.
## Deep dive: functional expenses
Report **program services** (the mission) apart from **supporting services**: management and general, fundraising, and membership development.
* **Joint costs** of a mailing that both educates and asks for money are split only if purpose, audience and content tests are all met. If not, the whole cost is fundraising.
* Special event income is shown gross of direct costs unless the event is minor.
## Deep dive: hospitals and colleges
* **Hospital** patient revenue is shown at the amount expected to be collected, after contractual adjustments. **Charity care** is not revenue at all, only disclosed.
* **College** tuition is shown net of scholarships that reduce what the student pays.
* Cash flow statement: gifts restricted for **long-lived assets or endowment** are **financing** cash inflows. Other gifts are operating.
! Volunteers answering phones are not recorded. A volunteer electrician who wires the new building is.
? A donor gives $500,000 to construct a clinic. It is built and placed in service in Year 2. When is the restriction released, with no other donor instructions?
+ When the clinic is placed in service
- When the cash is received
- Evenly over the clinic's useful life
- When the first payment is made to the builder
= Without a time restriction on use, a gift for a long-lived asset is released when the asset is placed in service.
? A charity receives cash restricted by the donor for a permanent endowment. Where is it shown in the cash flow statement?
+ Financing activities
- Operating activities
- Investing activities
- Noncash disclosure
= Gifts restricted for endowment or for long-lived assets are financing inflows for a not-for-profit.
? A hospital provides $80,000 of care to patients who qualify for charity care. How is this reported?
+ Not as revenue, only disclosed
- As revenue with an equal expense
- As contribution revenue
- As bad debt expense
= Charity care is given with no expectation of payment, so no revenue is recorded.
? A museum's mailing both teaches about art and asks for donations, but was sent only to past donors chosen for their giving. How is the cost reported?
+ All as fundraising
- All as program expense
- Split evenly
- As management and general
= The audience test fails when recipients are chosen for their likelihood to give, so all of it is fundraising.
% When is a building gift released? :: When the building is placed in service, unless the donor set a time
% Charity care :: Not revenue. Disclosed only
% Gift restricted for endowment, cash flow class :: Financing
% Growth in the present value of a pledge :: More contribution revenue
#+ far-6
## Deep dive: what counts as cash
Include coins, currency, checking and savings balances, petty cash, money orders and cash equivalents. Leave out these:
* **Postdated checks** and IOUs: receivables.
* **Checks written but not mailed** by year-end: add back to cash and to accounts payable.
* **Compensating balances** that are legally restricted, and sinking funds: shown apart from cash.
* **Bank overdrafts**: a current liability, unless there is another account at the **same** bank with the right to offset.
$ Checking $42,000, including a $3,000 customer check dated January 10. Checks of $5,000 were written December 30 and mailed January 4. Bond sinking fund $60,000. 60-day Treasury bill $20,000. // 42,000 - 3,000 + 5,000 + 20,000 = **$64,000**
## Deep dive: the allowance account
Think of the allowance as a jar. Write-offs take out, recoveries put back, and expense fills it to the needed level.
$ Aging at year-end: current $200,000 at 1%; 31 to 60 days $50,000 at 5%; 61 to 90 days $20,000 at 15%; over 90 days $10,000 at 40%. // 2,000 + 2,500 + 3,000 + 4,000 = **$11,500** needed // If the allowance has a $1,500 **debit** balance, expense is **$13,000**
* A percentage of sales gives the **expense**. An aging gives the **ending balance**. Read which one the question gives you.
* Under CECL, even a receivable that is not yet late has some expected loss.
* For **held-to-maturity debt** and loans, the allowance covers expected loss over the whole life. If the borrower's collateral is what will repay the loan, use the fair value of the collateral.
## Deep dive: notes with odd interest rates
$ On January 1 a seller takes a $100,000, two-year note with no stated interest. The market rate is 8% and the factor is 0.85734. // Note recorded at **$85,734**, with a discount of 14,266 // Interest income in Year 1 = 85,734 x 8% = 6,859 // Carrying amount at year-end = 92,593
* Trade receivables due within about a year need no discounting.
$ A $50,000, 9%, 6-month note is discounted at the bank at 10% after 2 months. // Maturity value = 50,000 + 2,250 = 52,250 // Discount = 52,250 x 10% x 4/12 = 1,742 // Proceeds = **$50,508**
## Deep dive: factoring with recourse
$ $200,000 of receivables are factored without recourse. The fee is 3% and the factor holds back 5%. // Cash = 200,000 - 6,000 - 10,000 = 184,000 // Due from factor = 10,000. Loss on sale = **$6,000**
* **With recourse**, if it still counts as a sale, the loss grows by the fair value of the recourse obligation.
! The holdback is a receivable, not a loss.
? An aging shows a required allowance of $24,000. The allowance has a $4,000 credit balance before adjustment. What is credit loss expense?
+ $20,000
- $24,000
- $28,000
- $4,000
= The jar needs 24,000 and has 4,000, so add 20,000.
? At December 31 a company has $9,000 of its own checks to vendors, recorded but still in its office. What is the correct treatment?
+ Add $9,000 back to cash and to accounts payable
- Leave cash as recorded
- Subtract $9,000 from cash again
- Report $9,000 as restricted cash
= The money had not left the company's control at year-end, so the payment had not happened.
? Receivables of $300,000 are sold without recourse for a 4% fee, with a 10% holdback. What loss is recorded?
+ $12,000
- $42,000
- $30,000
- $0
= Only the fee is lost. The 30,000 holdback is a receivable from the factor.
? A $20,000, 12%, 90-day note is discounted at a bank after 30 days at 15%. Using a 360-day year, what are the proceeds?
+ $20,085
- $20,600
- $20,000
- $19,500
= Maturity value = 20,000 + 600 = 20,600. Discount = 20,600 x 15% x 60/360 = 515. Proceeds = 20,085.
% Unmailed checks at year-end :: Add back to cash and to accounts payable
% Percentage of sales versus aging :: Sales method gives expense. Aging gives the ending allowance
% Factor's holdback :: A receivable from the factor, not a loss
% Bank overdraft :: Current liability, unless offset against another account at the same bank
#+ far-7
## Deep dive: goods on the move and on loan
$ A count at December 31 shows $400,000. Not counted: $30,000 bought FOB shipping point, in transit; $18,000 at a consignee; $25,000 sold FOB destination, in transit (cost). Counted: $12,000 held on consignment **for** others. // 400,000 + 30,000 + 18,000 + 25,000 - 12,000 = **$461,000**
* Goods sold with a **right of return** stay in the seller's records as a right to recover product for the part expected back.
* **Bill-and-hold** goods can belong to the buyer though they sit in the seller's warehouse, if the buyer asked for it and the goods are set aside, ready and not usable for others.
## Deep dive: FIFO, LIFO and averages on one set of facts
| Date | Units | Unit cost |
| January 1 balance | 100 | $10 |
| March buy | 200 | 12 |
| June: sell 220 | | |
| October buy | 100 | 15 |
$ 180 units are left. // FIFO: 100 x 15 + 80 x 12 = **$2,460** // LIFO periodic: 100 x 10 + 80 x 12 = **$1,960** // LIFO perpetual: June takes 200 at 12 and 20 at 10, leaving 80 x 10, plus 100 x 15 = **$2,300** // Weighted average: 4,900 / 400 = 12.25, x 180 = **$2,205**
* **LIFO reserve** = FIFO inventory - LIFO inventory. The **change** in the reserve is the difference in COGS.
* **LIFO liquidation**: old, cheap layers are sold, so profit jumps for a reason that will not last. It is disclosed.
* Tax conformity: a company that uses LIFO for tax must use it for its main financial statements.
## Deep dive: retail and gross profit
The conventional retail method leaves **markdowns out** of the cost ratio, which gives a lower figure close to lower of cost or market.
$ At cost: goods available $62,000. At retail: $95,000 plus net markups of $5,000; net markdowns $4,000; sales $70,000. // Ratio = 62,000 / 100,000 = 62% // Ending retail = 100,000 - 4,000 - 70,000 = 26,000 // At cost = **$16,120**
$ Fire: opening inventory $80,000, purchases $300,000, sales $400,000, gross margin 30% of sales. // COGS = 280,000 // Inventory lost = 380,000 - 280,000 = **$100,000**
* A margin of 25% **on cost** is 20% of sales. Convert before you use it.
## Deep dive: purchase commitments
If a firm, noncancelable order is at a price above market at year-end, record the expected loss now, before the goods arrive.
! Lower of cost or net realizable value looks at selling price. Lower of cost or **market** looks first at replacement cost.
? Ending inventory was counted at $250,000. It includes $20,000 of goods held on consignment for another company and leaves out $35,000 of goods bought FOB shipping point that are in transit. What is the right amount?
+ $265,000
- $250,000
- $285,000
- $230,000
= 250,000 - 20,000 + 35,000. Consigned goods belong to the consignor, and the buyer owns goods shipped FOB shipping point.
? The LIFO reserve rose from $40,000 to $52,000. LIFO cost of goods sold was $600,000. What would FIFO cost of goods sold be?
+ $588,000
- $612,000
- $548,000
- $652,000
= The reserve rose by 12,000, so LIFO charged 12,000 more to COGS than FIFO would have.
? A store marks up goods by 25% of cost. Sales were $500,000. What was the cost of goods sold?
+ $400,000
- $375,000
- $125,000
- $450,000
= Sales are 125% of cost, so COGS = 500,000 / 1.25.
? A company has a noncancelable order for 1,000 units at $50. At year-end the market price is $42 and the order has not arrived. What is recorded?
+ A loss of $8,000 and a liability
- Nothing until the goods arrive
- Inventory of $42,000
- A disclosure only
= A loss on a firm purchase commitment is recognized when the price falls: 1,000 x 8.
% LIFO reserve :: FIFO inventory minus LIFO inventory
% FIFO COGS from LIFO COGS :: LIFO COGS minus the increase in the LIFO reserve
% Conventional retail ratio :: Include markups, leave out markdowns
% 25% on cost equals what percent of sales? :: 20%
#+ far-8
## Deep dive: lump-sum buys and self-built assets
$ A company pays $900,000 for land, building and equipment appraised at $300,000, $500,000 and $200,000. // Land = 900,000 x 30% = 270,000 // Building = **$450,000** // Equipment = 180,000
* Land cost: price, title fees, unpaid back taxes assumed, surveying, clearing, and demolition less scrap.
* Building cost: permits, architect fees, excavation for the foundation, and construction costs including interest.
* Self-built: direct materials, direct labor and overhead. If it costs more than fair value, the excess is a loss. If it costs less, there is **no gain**.
## Deep dive: interest with two loans
Use the rate on the **specific** construction loan first. Use the weighted average rate of other debt for spending above that loan.
$ Average accumulated expenditures $1,500,000. Construction loan $1,000,000 at 8%. Other debt averages 6%. // 1,000,000 x 8% + 500,000 x 6% = 80,000 + 30,000 = **$110,000**, if actual interest is at least that much
* Interest earned on idle construction funds does **not** reduce the amount, except for certain tax-exempt borrowings.
* Capitalization stops when the asset is ready for use, or while work is deliberately halted.
## Deep dive: depreciation, all methods on one asset
Cost $100,000, salvage $10,000, 5 years, 45,000 units in total, 12,000 made in Year 1.
| Method | Year 1 | Year 2 |
| Straight-line | $18,000 | $18,000 |
| Double-declining | 40,000 | 24,000 |
| Sum-of-years | 30,000 | 24,000 |
| Units of production | 24,000 | By use |
* **Component depreciation**: parts with different lives, such as a roof, may be depreciated apart.
* **Partial year**: with double-declining, take the first-year amount for the months used, then apply the rate to the new carrying amount.
## Deep dive: exchanges with boot
$ No commercial substance. Old machine: carrying amount $60,000, fair value $80,000. Received: a machine worth $72,000 and $8,000 cash. // Total gain 20,000. Boot is 10% of the 80,000 received, under 25%. // Gain recognized = 20,000 x 10% = **$2,000** // New machine = 72,000 - 18,000 deferred = 54,000
## Deep dive: asset retirement obligations
A legal duty to clean up or remove an asset is recorded at **fair value** (present value) when it arises. Add the same amount to the asset. Then depreciate the asset and grow the liability with **accretion expense**, which is an operating expense and not interest.
$ Cleanup in 10 years, present value $100,000, rate 6%. // Year 1 depreciation of the added cost = 10,000. Accretion = 6,000 // Total expense = **$16,000**
## Deep dive: goodwill and software
* Before the test in numbers, a company may do a **qualitative** check: is it more likely than not that fair value is under carrying amount? If not, stop.
* Test in this order: indefinite-lived intangibles, long-lived assets, then goodwill.
$ Reporting unit: carrying amount $5,000,000 with goodwill of $600,000. Fair value $4,300,000. // Shortfall = 700,000, limited to goodwill // Loss = **$600,000**
! Undiscounted cash flows of $1 above carrying amount mean no impairment, even if fair value is far below.
? An asset with a carrying amount of $500,000 has expected undiscounted cash flows of $480,000 and a fair value of $410,000. What impairment loss is recorded?
+ $90,000
- $20,000
- $70,000
- $0
= 480,000 is below 500,000, so the asset is impaired. The loss is carrying amount less fair value.
? Average accumulated expenditures are $800,000. A construction loan is $600,000 at 9%, and other debt averages 7%. Actual interest is well above the result. How much interest is capitalized?
+ $68,000
- $72,000
- $54,000
- $56,000
= 600,000 x 9% = 54,000, plus 200,000 x 7% = 14,000.
? A company builds its own warehouse for $700,000 when contractors asked $850,000. At what amount is it recorded?
+ $700,000
- $850,000, with a gain of $150,000
- $775,000
- $700,000, with a gain of $150,000 in OCI
= Savings from building an asset are not a gain. They show up as lower depreciation.
? A machine costs $80,000 with $8,000 salvage and a 4-year life. What is second-year depreciation under double-declining balance?
+ $20,000
- $40,000
- $18,000
- $16,000
= Rate 50%. Year 1: 40,000. Year 2: (80,000 - 40,000) x 50% = 20,000.
% Accretion expense :: Growth of an asset retirement obligation; an operating expense
% Order of impairment tests :: Indefinite-lived intangibles, long-lived assets, goodwill
% Interest capitalization with two kinds of debt :: Specific loan rate first, then the weighted average of other debt
% Self-built asset cheaper than buying :: No gain. Record at cost
#+ far-9
## Deep dive: one bond, three classes
$ A bond is bought at $95,000 (face $100,000). At year-end amortized cost is $96,000 and fair value is $99,000. // Held to maturity: balance sheet 96,000, no gain // Available for sale: balance sheet 99,000, **OCI gain 3,000** // Trading: balance sheet 99,000, **income gain 3,000** // All three record the same interest income, including 1,000 of discount amortization
* A held-to-maturity sale is allowed without tainting the rest only in narrow cases, such as credit decline of the issuer, or a sale within about 3 months of maturity.
* Transfers between classes are at **fair value**. Into or out of trading: through income. Held to maturity to available for sale: the unrealized part goes to OCI.
## Deep dive: credit loss on available-for-sale debt
$ Amortized cost $100,000, fair value $88,000, present value of expected cash flows $93,000. No plan to sell. // Total decline = 12,000 // Credit part = 100,000 - 93,000 = **$7,000** in income, through an allowance // Rest = **$5,000** in OCI
* If the present value were $85,000, the credit loss would stop at **$12,000**, since a holder could sell at fair value.
## Deep dive: the equity method with everything in it
$ On January 1 an investor buys 25% for $700,000. Net assets on the investee's books are $2,000,000. Equipment is undervalued by $400,000 with 8 years left. The rest is goodwill. Income is $320,000 and dividends are $80,000. // Excess = 700,000 - 500,000 = 200,000: equipment 100,000, goodwill 100,000 // Income share 80,000 less 12,500 extra depreciation = **$67,500** // Investment = 700,000 + 67,500 - 20,000 = **$747,500**
* Equity method goodwill is not amortized or tested alone. The whole investment is tested for a loss that is **other than temporary**.
* Stop recording losses at zero, unless the investor has guaranteed debts or promised support. Later profits first cover the losses not recorded.
* **Signs of influence**: a board seat, a say in policy, material transactions between the companies, shared staff.
* Buying more shares and gaining influence: add the cost of the new shares to the current basis, and use the equity method **from that date on**. No restatement.
* An entity can elect the **fair value option** for an equity method investment, instrument by instrument. The choice cannot be undone.
## Deep dive: fair value puzzles
$ Market A: price $26, transport $3, transaction cost $1. Market B: price $25, transport $1, transaction cost $2. No principal market. // Pick the market by net: A = 22, B = 22 // If B's transaction cost were $1, B's net of 23 wins // Fair value in B = 25 - 1 transport = **$24**. Transaction cost picks the market and is then left out of the value.
* **Highest and best use** applies to nonfinancial assets such as land, even if the owner uses it another way.
* Level 1 prices are used **without** adjustment. An item's level is set by its **lowest** important input.
! Dividend income goes to net income for fair value holdings, and to the investment account under the equity method.
? An investor owns 30% of an investee that earned $500,000 and paid $100,000 of dividends. The excess paid over book value causes $15,000 of extra yearly depreciation. What income does the investor report?
+ $135,000
- $150,000
- $120,000
- $105,000
= 30% x 500,000 - 15,000. Dividends of 30,000 reduce the investment and do not affect income.
? An available-for-sale bond has amortized cost of $50,000, fair value of $44,000 and a present value of expected cash flows of $47,000. The holder has no plan to sell. How much goes to net income?
+ $3,000
- $6,000
- $0
- $44,000
= The credit part is 50,000 - 47,000. The other 3,000 of decline goes to OCI.
? In the most advantageous market an asset sells for $80. Transport to that market is $5 and selling fees are $3. What is fair value?
+ $75
- $72
- $80
- $77
= Transport is part of getting the asset to the market and is subtracted. Transaction costs are not.
? An investor's equity method balance is $20,000 and its share of the year's loss is $35,000. It has no other commitments to the investee. How much loss is recorded?
+ $20,000
- $35,000
- $15,000
- $0
= Stop at zero. The other 15,000 is tracked and must be covered by later income first.
% AFS credit loss ceiling :: Amortized cost minus fair value
% Equity method losses below zero :: Stop at zero unless there are guarantees or commitments
% Transaction costs in fair value :: Used to choose the market, then left out of the value
% Gaining influence over an existing holding :: Add new cost to the current basis; equity method from then on
#+ far-10
## Deep dive: bonds from sale to maturity
$ $500,000 of 6%, 10-year bonds pay interest twice a year. The market rate is 8%. Factors for 20 periods at 4%: single sum 0.45639, annuity 13.59033. // Face: 500,000 x 0.45639 = 228,195 // Interest: 15,000 x 13.59033 = 203,855 // Price = **$432,050**
| Period | Expense at 4% | Cash | Amortized | Carrying amount |
| 1 | 17,282 | 15,000 | 2,282 | 434,332 |
| 2 | 17,373 | 15,000 | 2,373 | 436,705 |
* For twice-a-year interest: **halve** the rate and **double** the periods.
* **Discount**: expense is above cash and grows. **Premium**: expense is below cash and shrinks.
* The total interest cost over the bond's life = all cash interest + discount, or - premium.
## Deep dive: selling between interest dates
$ Bonds of $300,000 at 8% are dated January 1 with interest on January 1 and July 1. They are sold March 1 at par. // Accrued interest = 300,000 x 8% x 2/12 = 4,000 // Cash received = **$304,000** // On July 1 the full 12,000 is paid: 4,000 clears the payable and 8,000 is expense
## Deep dive: retiring early
$ Carrying amount before issue costs $485,000; unamortized issue costs $6,000; bought back at 101 on a $500,000 face. // Net carrying amount = 479,000 // Price = 505,000 // Loss = **$26,000** in continuing operations
## Deep dive: warrants and conversions
$ Bonds of $1,000,000 with detachable warrants sell for $1,040,000. Alone, the bonds are worth $980,000 and the warrants $70,000. // Warrants = 1,040,000 x 70/1,050 = 69,333 to paid-in capital // Bonds = 970,667
* **Conversion** at book value: move the bond's carrying amount to stock and paid-in capital. No gain or loss.
* **Induced conversion**: extra payment to encourage conversion is an expense.
## Deep dive: troubled debt with numbers
$ A debtor owes $1,000,000 plus $80,000 of unpaid interest. The creditor cuts principal to $800,000 and interest to $20,000 a year for 3 years. // Total future payments = 860,000, less than 1,080,000 // Gain = **$220,000**. All later payments reduce the debt, with no interest expense
* **Paying with an asset**: first adjust the asset to fair value (a gain or loss on the asset), then compare fair value with the debt (a gain on restructuring).
* **Not troubled**: compare present values. A change of **10% or more** is an extinguishment. Under 10% is a modification.
## Deep dive: current liabilities in detail
* **Payroll**: withheld income tax and the employee's share of FICA are liabilities, not expenses beyond gross wages. The employer's share of FICA and unemployment tax are extra expense.
* **Gift cards**: a contract liability. Expected breakage is recognized in proportion to the cards used.
* **Bonus based on income**: solve with algebra. For a 10% bonus after bonus: B = 10% x (income - B).
* **Exit costs**: one-time termination benefits are recorded when the plan is communicated, or over the time staff must stay to earn them.
! Bond issue costs lower the liability. They are not an asset.
? Bonds with a face of $200,000 pay 5% once a year. They were issued at $191,000 when the market rate was 6%. What is the carrying amount after one year?
+ $192,460
- $191,540
- $189,540
- $200,000
= Expense = 191,000 x 6% = 11,460. Cash 10,000. Carrying amount rises by 1,460.
? Bonds of $600,000 at 10%, dated April 1 with interest each April 1 and October 1, are sold on June 1 at 98. How much cash is received?
+ $598,000
- $588,000
- $610,000
- $600,000
= Price 588,000 + accrued interest for two months: 600,000 x 10% x 2/12 = 10,000.
? A debtor in a troubled restructuring owes $500,000. The new terms require total future payments of $540,000. What gain does the debtor record?
+ $0
- $40,000
- $500,000
- The present value of the savings
= Undiscounted future payments are above the carrying amount, so no gain. A new effective rate is used.
? A manager's bonus is 20% of income after deducting the bonus. Income before the bonus is $360,000. What is the bonus?
+ $60,000
- $72,000
- $90,000
- $50,000
= B = 0.20 x (360,000 - B), so 1.2B = 72,000 and B = 60,000.
% Semiannual bonds :: Halve the yearly rate, double the years
% Modification or extinguishment? :: Present value change of 10% or more is an extinguishment
% Bonds with detachable warrants :: Allocate by relative fair value; warrants to paid-in capital
% Gift card breakage :: Recognized in proportion to cards redeemed
#+ far-11
## Deep dive: contingency judgment calls
* **Unasserted claims**: disclose if it is probable a claim will be made and reasonably possible that the result is bad.
* A **range with a best estimate** uses the best estimate. Without one, use the low end and disclose the rest.
* **Insurance recovery** up to the loss is recorded when probable. Anything above the loss is a gain contingency.
* A **guarantee** is recorded at fair value when made, even if a payout is remote.
$ A lawsuit loss is probable, between $400,000 and $900,000, with $600,000 most likely. Insurance will probably pay all above $500,000. // Accrue 600,000 // Receivable 100,000 // Net effect on income = **$500,000**
## Deep dive: warranties over two years
$ Sales of $1,000,000 in Year 1 carry a 2-year warranty: 2% expected in the year of sale and 3% in the next. Spending in Year 1 is $15,000. // Expense in Year 1 = 1,000,000 x 5% = **$50,000** // Liability at year-end = 50,000 - 15,000 = **$35,000**
! The expense matches the **sale**, not the repair. Repairs reduce the liability.
## Deep dive: book value and stock questions
* **Book value per common share** = (total equity - preferred stock at **liquidation** value - preferred dividends in arrears) / common shares outstanding.
$ Equity $5,000,000; 10,000 preferred shares, par $100, liquidation $105, 6% cumulative, one year in arrears; 200,000 common shares. // 5,000,000 - 1,050,000 - 60,000 = 3,890,000 // **$19.45** a share
* **Subscribed stock** not yet paid: the receivable is normally shown as a reduction of equity.
* **Par value method** for treasury stock: remove par and original paid-in capital at once, as if the shares were retired.
* **Donated stock** and treasury stock are issued but not outstanding: no dividends and no votes.
## Deep dive: dividing dividends
$ Preferred: 5,000 shares, $100 par, 8%, cumulative, nonparticipating, two years unpaid before this year. Dividends of $150,000 are declared. // Preferred gets 40,000 x 3 = **$120,000** // Common gets 30,000
* Dividends in arrears are **not a liability**. Disclose them.
* **Participating** preferred shares in what is left after common gets a matching rate.
$ Property dividend: shares held as an investment cost $30,000 and are worth $45,000 on declaration and $48,000 on payment. // Gain 15,000 at declaration. Retained earnings falls by **$45,000**. The later change is ignored
## Deep dive: retained earnings
Opening balance, plus or minus prior period adjustments (net of tax), plus net income, less dividends. **Quasi-reorganization**: a troubled company writes assets to fair value, clears the deficit against paid-in capital, and starts again at zero.
? Sales are $800,000 with expected warranty cost of 4% over two years. The company spent $10,000 on claims this year, the first year. What is warranty expense for the year?
+ $32,000
- $10,000
- $22,000
- $42,000
= All expected cost of this year's sales is expensed now. The liability at year-end is 22,000.
? Cumulative preferred stock of $400,000 pays 7%. No dividends were paid last year. The board declares $70,000 this year. How much goes to common?
+ $14,000
- $42,000
- $70,000
- $28,000
= Preferred gets two years at 28,000, or 56,000. Common gets the other 14,000.
? A company finds that insurance will probably reimburse $300,000 for a fire that caused a $250,000 loss. How much is recorded as a receivable for now?
+ $250,000
- $300,000
- $0
- $50,000
= Recovery is recorded up to the loss. The extra 50,000 is a gain contingency until realized.
? A company declares a 30% stock dividend on 100,000 shares, par $5, market price $40. What amount moves out of retained earnings?
+ $150,000
- $1,200,000
- $0
- $500,000
= A large stock dividend is recorded at par: 30,000 x $5.
% Preferred dividends in arrears :: Not a liability; disclose
% Insurance recovery above the loss :: Gain contingency; wait until realized
% Property dividend measured at :: Fair value on the declaration date
% Book value per share numerator :: Equity - preferred at liquidation value - arrears
#+ far-12
## Deep dive: changing contracts
| New goods are | Priced at standalone price? | Treat as |
| Distinct | Yes | A separate new contract |
| Distinct | No | End of old, start of new: spread what is left over what remains (prospective) |
| Not distinct | Either | Part of the same contract: catch up now |
$ 100 units were sold at $80. After 60 are delivered, the customer adds 40 at $65, not the standalone price. // Left: 40 x 80 + 40 x 65 = 5,800 over 80 units = **$72.50** each from here on
## Deep dive: variable price
* **Expected value** suits many possible outcomes. **Most likely amount** suits two outcomes.
* **Right of return**: revenue only for goods expected to be kept, with a **refund liability** and an asset for the goods expected back.
$ 200 units are sold for cash at $50. Cost is $30. 5% are expected back. // Revenue = 190 x 50 = **$9,500** // Refund liability 500. COGS 5,700. Right to recover goods 300
* **Volume discount**: estimate the final price from the start, and catch up when the estimate changes.
* **Royalties** based on sales or use of licensed intellectual property wait until the sale or use happens.
## Deep dive: licenses and options
* **Functional** IP, such as software or a finished film, is used as is: recognize at a **point in time**.
* **Symbolic** IP, such as a brand or logo, depends on the owner's ongoing activity: **over time**.
* A **material right**, such as loyalty points, is its own performance obligation.
$ A store sells $100,000 of goods and gives points with a standalone value of $5,000. // Points = 100,000 x 5/105 = **$4,762** deferred
* **Upfront fees** that transfer nothing, such as a gym joining fee, are spread over the service.
## Deep dive: a three-year construction job
Price $3,000,000.
| | Year 1 | Year 2 | Year 3 |
| Cost to date | $800,000 | $1,890,000 | $2,750,000 |
| Expected total cost | 2,500,000 | 2,700,000 | 2,750,000 |
| Percent complete | 32% | 70% | 100% |
| Profit to date | 160,000 | 210,000 | 250,000 |
| Profit this year | **160,000** | **50,000** | **40,000** |
* Revenue this year = price x percent to date - revenue before. Year 2 = 2,100,000 - 960,000 = 1,140,000.
* If Year 2 showed an expected total cost of $3,100,000, the whole $100,000 loss is recognized, plus the $160,000 of earlier profit is reversed: a **$260,000 loss** in Year 2.
* **Point in time** jobs (completed contract) show no profit until the end, but an expected **loss** is still recorded at once.
* **Billings** above work done: contract liability. Work above billings: contract asset.
## Deep dive: repurchase agreements
A seller who must or may buy goods back has not passed control. Buy back below the first price: a **lease**. At or above it: a **financing**.
! Collection must be probable at the start. If it is not, cash received is a liability until the contract test is met or the cash is no longer refundable.
? A contractor's $4,000,000 job has cost $1,200,000 to date, with $1,800,000 more expected. No profit was recognized before. What gross profit is recognized under cost-to-cost?
+ $400,000
- $1,000,000
- $600,000
- $1,600,000
= Percent = 1,200,000 / 3,000,000 = 40%. Total profit 1,000,000 x 40%.
? A company sells 500 units at $20 for cash and expects 4% to be returned. How much revenue is recognized?
+ $9,600
- $10,000
- $400
- $9,800
= 480 units expected to be kept x $20. The other 400 is a refund liability.
? A gym charges a $120 joining fee and $50 a month for a 12-month contract. The fee covers sign-up paperwork. When is the fee recognized?
+ Over the period of gym access
- On the day the customer joins
- When the paperwork is complete
- At the end of the contract
= Paperwork transfers nothing to the customer, so the fee is an advance payment for gym access.
? A brand owner licenses its logo to a clothing maker for three years for a fixed fee. How is the fee recognized?
+ Over the three years
- When the contract is signed
- When the first shirt is sold
- At the end of three years
= A logo is symbolic intellectual property. Its value depends on the owner's continuing activity, so revenue is over time.
% Functional versus symbolic IP :: Functional: point in time. Symbolic: over time
% Loss expected on a long-term contract :: Recognize all of it now and reverse earlier profit
% Loyalty points :: A material right; allocate part of the price and defer it
% Modification with distinct goods not at standalone price :: Prospective: blend the remaining price
#+ far-13
## Deep dive: an operating lease in full
$ A 3-year operating lease costs $20,000 at each year-end. The rate is 5% and the annuity factor is 2.72325. // Liability and right-of-use asset = **$54,465** // Year 1: total lease cost = 20,000 straight-line. Interest inside it = 54,465 x 5% = 2,723 // Asset falls by 20,000 - 2,723 = 17,277. Liability falls by the same amount, to 37,188
| | Finance lease | Operating lease |
| Income statement | Interest + amortization, higher early | One level lease cost |
| Cash flow | Principal financing, interest operating | All operating |
| Asset falls by | Straight-line | The plug: cost less interest |
| Total cost over the term | Same | Same |
## Deep dive: what goes in the payments
**Include**: fixed payments, less incentives; variable payments tied to an **index or rate**, at the index on day one; a purchase option price if reasonably certain; a penalty for ending early if the term assumes it; amounts **probable** to be owed under a residual guarantee.
**Leave out**: variable payments based on sales or use; guarantees by someone else; costs for separate services such as maintenance (unless the lessee elects to combine them).
* The **lease term** includes renewal periods reasonably certain to be used, and free-rent periods.
* **Prepaid first payment**: goes in the asset, not the liability.
$ Five payments of $10,000, the first due at signing. Rate 6%; factor for 4 payments 3.46511. Initial direct costs $1,500; incentive received $2,000. // Liability after the first payment = 34,651 // Asset = 34,651 + 10,000 + 1,500 - 2,000 = **$44,151**
## Deep dive: amortization period
Use the **shorter** of lease term or useful life. Use the **useful life** if title passes or a purchase option is reasonably certain, as the lessee will keep the asset.
## Deep dive: uneven rent and short leases
$ An operating lease has rent of $0 in Year 1, $30,000 in Year 2 and $33,000 in Year 3. // Lease cost each year = 63,000 / 3 = **$21,000**
* **Short-term election**: 12 months or less with no purchase option expected. Expense straight-line, no asset or liability.
* **Leasehold improvements**: amortize over the shorter of their life or the lease term.
* **Remeasure** the liability if the term, a purchase decision or a probable guarantee payment changes. A change in an index alone waits.
* **Sale and leaseback**: if the buyer gets control, record the sale and gain now and account for the leaseback. If the leaseback is a finance lease, there was no sale: it is a loan.
! Balance sheet: an operating lease liability is not usually called debt, but it is still on the balance sheet.
? A 4-year operating lease has yearly rent of $10,000, $12,000, $14,000 and $16,000. What is lease cost in Year 1?
+ $13,000
- $10,000
- $16,000
- $12,000
= Straight-line: 52,000 / 4.
? A lessee makes the first $8,000 payment at signing. The present value of the remaining payments is $29,000, and initial direct costs are $1,000. What is the right-of-use asset?
+ $38,000
- $29,000
- $30,000
- $37,000
= 29,000 + 8,000 prepaid + 1,000. The liability is only 29,000.
? A store lease costs $5,000 a month plus 2% of sales. What enters the lease liability?
+ Only the fixed payments
- The fixed payments and expected sales rent
- Only the sales rent
- Neither
= Payments based on sales are variable and not tied to an index. They are expensed as incurred.
? A finance lease runs 6 years. The asset has a useful life of 8 years, and the lessee is reasonably certain to buy it at the end. Over what period is it amortized?
+ 8 years
- 6 years
- 7 years
- 14 years
= The lessee expects to keep the asset, so use its useful life.
% Operating lease asset reduction :: Straight-line lease cost minus interest on the liability
% Rent based on sales :: Not in the liability; expense as incurred
% Lease prepaid at signing :: Adds to the right-of-use asset, not the liability
% Lease discount rate, lessee :: The rate in the lease if known; if not, the borrowing rate. Private companies may elect a risk-free rate
#+ far-14
## Deep dive: sorting every difference
| Item | Type | Result |
| Municipal interest | Permanent | None |
| Fines, half of business meals, life insurance on officers (company is beneficiary) | Permanent | None |
| Depreciation faster for tax | Temporary | Liability |
| Prepaid expense deducted now for tax | Temporary | Liability |
| Installment sale: income later for tax | Temporary | Liability |
| Warranty and bad debt accruals | Temporary | Asset |
| Rent or subscriptions collected in advance and taxed now | Temporary | Asset |
| Net operating loss and tax credit carryforwards | Carryforward | Asset |
~ **Liability = Later tax.** If the books show the income first, or the tax return takes the deduction first, tax comes later.
## Deep dive: a full tax provision
$ Pretax income $800,000. Municipal interest $30,000. Tax depreciation above book by $100,000. Warranty expense above claims paid by $40,000. Rent received in advance $20,000, taxed now. Rate 25%. // Taxable = 800,000 - 30,000 - 100,000 + 40,000 + 20,000 = 730,000 // Current tax = **182,500** // Liability up 25,000. Asset up 15,000 // Total expense = 182,500 + 25,000 - 15,000 = **$192,500** // Check: (800,000 - 30,000) x 25% = 192,500
## Deep dive: rates that change
Use the **enacted** rate for the year the difference reverses. Not a proposed rate, and not today's rate if a future rate is already law.
$ A temporary difference of $200,000 was recorded at 25%. A new law sets 30%. // Liability rises from 50,000 to 60,000. The **$10,000** goes to tax expense in the period the law is **enacted**
## Deep dive: loss years
$ A company loses $600,000 this year. Rate 25%. It expects to use only $400,000 of the loss. // Deferred tax asset = 150,000 // Valuation allowance = 200,000 x 25% = 50,000 // Benefit in income = **$100,000**
* Federal losses after 2017 carry **forward without limit**, but can offset only 80% of taxable income in a year. Most cannot be carried back.
* **Signs that an allowance is needed**: a run of losses, losses that expired before, a poor outlook. **Signs against**: signed orders, assets worth more than book, steady earnings before one bad event.
## Deep dive: uncertain positions
1. **Recognize?** Only if it is more likely than not (over 50%) to be upheld on its technical merits, assuming the tax authority knows everything.
2. **Measure**: the largest amount with a cumulative chance above 50%.
$ A deduction saves $100,000 of tax. Chances: 30% keep all 100,000; 25% keep 80,000; 45% keep 50,000. // Cumulative: 30%, 55% // Recognize **$80,000**; the other 20,000 is a liability
## Deep dive: spreading tax around
**Intraperiod allocation** puts tax next to the item that caused it: continuing operations, discontinued operations, OCI, and prior period adjustments.
* **ASU 2023-09** needs more detail in the rate reconciliation, and taxes paid by place.
* **Disclosure**: gross deferred assets and liabilities, the allowance and its change, and carryforward amounts and expiry dates.
! Total tax expense is not pretax income times the rate when there are permanent differences. Take those out first.
? A company collects $60,000 of rent in advance in Year 1. It is taxed in Year 1 and earned in Year 2. The rate is 25%. What arises in Year 1?
+ A deferred tax asset of $15,000
- A deferred tax liability of $15,000
- A permanent difference
- A deferred tax asset of $60,000
= Tax is paid before the books show income, so there is a future benefit: 60,000 x 25%.
? Pretax book income is $500,000, including $40,000 of municipal interest and after $10,000 of nondeductible fines. The rate is 25%. What is total tax expense?
+ $117,500
- $125,000
- $115,000
- $127,500
= (500,000 - 40,000 + 10,000) x 25%. Permanent differences change the total.
? A tax benefit of $50,000 has a 60% chance of being upheld in full on audit. How much is recognized?
+ $50,000
- $30,000
- $0
- $25,000
= It passes the more-likely-than-not test, and the largest amount with over a 50% chance is the full 50,000.
? A deferred tax asset of $90,000 is likely to be used only two-thirds. What valuation allowance is recorded?
+ $30,000
- $60,000
- $90,000
- $0
= Reduce the asset to the part that is more likely than not to be used: 60,000.
% Future deductible amount creates :: A deferred tax asset
% Effect of a tax rate change :: In tax expense in the period of enactment
% Uncertain tax position measure :: Largest amount with a cumulative chance above 50%
% Intraperiod tax allocation :: Tax goes with the item that caused it: continuing, discontinued, OCI
`);
