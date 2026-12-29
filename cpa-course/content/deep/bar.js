/* Deep dives for BAR: added to the end of each lesson, with extra questions and cards. */
COURSE.add('BAR',String.raw`
#+ bar-1
## Deep dive: one company, every ratio
Sales $1,200,000 (all on credit); cost of goods sold $720,000; interest $20,000; tax $30,000; net income $90,000. Averages: receivables $100,000, inventory $80,000, payables $60,000, assets $750,000, equity $450,000.
| Ratio | Working | Answer |
| Receivable turnover | 1,200 / 100 | 12 times |
| Days in receivables | 365 / 12 | 30.4 days |
| Inventory turnover | 720 / 80 | 9 times |
| Days in inventory | 365 / 9 | 40.6 days |
| Days in payables | 365 / (720 / 60) | 30.4 days |
| **Cash cycle** | 40.6 + 30.4 - 30.4 | **40.6 days** |
| Times interest earned | (90 + 30 + 20) / 20 | 7 times |
| Return on assets | 90 / 750 | 12% |
| Return on equity | 90 / 450 | 20% |
* Return on equity beats return on assets as borrowed money earns more than it costs. That is **financial leverage**.
## Deep dive: what moves the current ratio?
Say current assets are $200,000 and current liabilities are $100,000, a ratio of 2.0.
| Event | New ratio |
| Pay $50,000 of payables | 150 / 50 = **3.0** |
| Buy $50,000 of stock on credit | 250 / 150 = **1.67** |
| Collect a receivable | No change |
| Borrow $50,000 long term | 250 / 100 = **2.5** |
| Write off a bad account against the allowance | No change |
| Sell stock above cost for cash | Up |
~ Add the same amount to the top and bottom and the ratio moves **toward 1**. Take it from both and it moves **away from 1**.
## Deep dive: market ratios
* **Price-earnings** = price / earnings per share. High means investors expect growth.
* **Dividend payout** = dividends / net income. **Dividend yield** = dividend per share / price.
* **Sustainable growth** = return on equity x (1 - payout).
$ Price $48, earnings per share $4, dividend $1.20, return on equity 15%. // Price-earnings 12. Payout 30%. Yield 2.5% // Growth = 15% x 70% = **10.5%**
## Deep dive: forecasting and regression
Cost = fixed + variable x activity. **High-low** uses only the busiest and slowest months.
$ High: 9,000 hours, $71,000. Low: 4,000 hours, $41,000. // Variable = 30,000 / 5,000 = $6 an hour // Fixed = 71,000 - 54,000 = **$17,000**
* A regression with **R-squared of 0.90** explains 90% of the change. A low **p-value** (under 0.05) says the link is probably not chance.
* Do not predict far outside the range of the data.
* **Charts**: line for trends over time, bar to compare groups, scatter for two variables, histogram for spread.
* **Balanced scorecard**: financial, customer, internal process, and learning and growth.
* **Residual income** = operating profit - required return x assets. **Economic value added** = after-tax operating profit - cost of capital x capital used.
! A manager judged on return on investment may turn down a project that earns less than the division's rate but more than the company's cost of capital. Residual income avoids that.
? Current assets are $300,000 and current liabilities are $150,000. The company buys $30,000 of inventory on credit. What is the new current ratio?
+ 1.83
- 2.00
- 2.20
- 1.67
= 330 / 180. Adding equal amounts to both moves a ratio above 1 down toward 1.
? Days in inventory are 50, days in receivables 35 and days in payables 40. What is the cash conversion cycle?
+ 45 days
- 125 days
- 55 days
- 25 days
= 50 + 35 - 40. Inventory and receivable days tie up cash. Payable days give it back.
? A division has operating profit of $90,000 and assets of $500,000. The required return is 12%. What is residual income?
+ $30,000
- $60,000
- $90,000
- $10,800
= 90,000 - 12% x 500,000.
? Return on equity is 20% and the payout ratio is 40%. What is the sustainable growth rate?
+ 12%
- 8%
- 20%
- 50%
= 20% x (1 - 0.40). Only the profit that is kept pays for growth.
% Same increase in current assets and liabilities, ratio above 1 :: Ratio falls toward 1
% Sustainable growth :: Return on equity x (1 - payout ratio)
% Residual income :: Operating profit - required return x assets
% High-low variable cost :: Change in cost / change in activity
#+ bar-2
## Deep dive: absorption and variable on one set of facts
$ Make 10,000 units, sell 8,000 at $50. Variable making cost $20, variable selling cost $4 a unit. Fixed overhead $100,000, fixed selling $40,000. // Absorption unit cost = 20 + 10 = $30. Income = 8,000 x (50 - 30 - 4) - 40,000 = **$88,000** // Variable: 8,000 x (50 - 24) - 140,000 = **$68,000** // Difference = 2,000 units x $10 = 20,000
* When stock falls, the order flips: variable costing income is higher.
## Deep dive: several products
Use a **weighted** contribution margin for the sales mix.
$ Sell 3 of A (margin $10) for every 1 of B (margin $30). Fixed costs $180,000. // One basket = 30 + 30 = $60 // 180,000 / 60 = 3,000 baskets = **9,000 A and 3,000 B**
* **After-tax target**: $75,000 after tax at 25% needs $100,000 before tax.
## Deep dive: equivalent units
$ Opening work 1,000 units, 40% done. Started 9,000. Finished 8,000. Ending work 2,000 units, 50% done. // Weighted average: 8,000 + 1,000 = **9,000** // FIFO: 9,000 - 400 = **8,600**
* **Materials added at the start** are 100% done for any unit in process.
* **Normal** spoilage is a product cost. **Abnormal** spoilage is a loss.
* **Joint costs** can be shared by sales value at split-off, by net realizable value or by physical units. **By-products** are often credited against joint cost.
## Deep dive: all the variances in one factory
Standard for each unit: 2 pounds at $5, and 0.5 hours at $24. Made 4,000 units. Used 8,300 pounds bought at $4.90, and 2,100 hours at $24.50.
| Variance | Working | Result |
| Material price | 8,300 x (4.90 - 5.00) | $830 favorable |
| Material usage | (8,300 - 8,000) x 5 | $1,500 unfavorable |
| Labor rate | 2,100 x (24.50 - 24.00) | $1,050 unfavorable |
| Labor efficiency | (2,100 - 2,000) x 24 | $2,400 unfavorable |
* **Reading them together**: cheaper material and more waste may mean that poor quality was bought. The buyer looks good, and the factory looks bad.
* **Overhead**: spending variance = actual - budget at actual hours. Variable efficiency = (actual hours - standard hours) x variable rate. Fixed **volume** variance shows use of capacity.
* **Over or underapplied overhead**: small amounts go to cost of goods sold. Large ones are shared among work in process, finished goods and cost of goods sold.
## Deep dive: decisions with numbers
$ **Special order**: normal price $40, variable cost $22, fixed cost $10 a unit. An offer of $27 for 1,000 units, with idle capacity and $2,000 of setup. // Gain = 1,000 x 5 - 2,000 = **+$3,000**. Accept
$ **Make or buy**: making 5,000 parts costs $12 variable and $4 fixed each, and a quarter of the fixed cost would go away. Buying costs $13.50. // Avoidable = 12 + 1 = $13 // Buying costs 50 cents more: **keep making**, unless the space can earn over $2,500
$ **Scarce hours**: X earns $30 and takes 3 hours. Y earns $24 and takes 2. // X = $10 an hour, Y = **$12 an hour**. Make Y first
* **Transfer price** minimum = variable cost + lost margin on outside sales. The maximum is the market price.
* **Budgets** run in order: sales, production, materials, labor, overhead, cash, then statements. Production = sales + ending stock - opening stock.
! Drop a product only if the contribution margin lost is less than the fixed costs that really go away.
? A company makes 20,000 units and sells 18,000. Fixed overhead is $60,000. How does absorption income compare to variable costing income?
+ Higher by $6,000
- Lower by $6,000
- Higher by $60,000
- The same
= $3 of fixed overhead a unit x 2,000 units added to stock stays on the balance sheet.
? Opening work in process is empty. 5,000 units are started, 4,000 are finished and the rest are 30% done for conversion. What are equivalent units for conversion?
+ 4,300
- 5,000
- 4,000
- 4,700
= 4,000 finished + 1,000 x 30%. Unfinished units count only for the work done on them.
? Standard is 3 hours a unit at $20. A team made 1,000 units in 2,900 hours and was paid $60,900. What is the labor efficiency variance?
+ $2,000 favorable
- $2,000 unfavorable
- $2,900 unfavorable
- $900 unfavorable
= (2,900 - 3,000) x 20. The rate variance is separate: 60,900 - 58,000 = 2,900 unfavorable.
? A plant has spare capacity. Units cost $15 variable and $6 fixed. What is the lowest price that does not lose money on a one-time order with no extra costs?
+ $15
- $21
- $6
- $9
= Fixed costs do not change, so any price above variable cost adds to profit.
% FIFO equivalent units :: Weighted average units minus work already done in opening inventory
% Abnormal spoilage :: Loss of the period, not a product cost
% Scarce resource rule :: Make first the product with most contribution margin per unit of the scarce resource
% Minimum transfer price :: Variable cost + contribution margin lost on outside sales
#+ bar-3
## Deep dive: a full project
$ A machine costs $100,000 and needs $10,000 more working capital. It lasts 4 years, straight-line, with no salvage. Cash savings are $40,000 a year. Tax 25%, rate 10%. Annuity factor 3.170, single sum in year 4 0.683. // Yearly cash = 40,000 x 75% + 25,000 x 25% = 30,000 + 6,250 = 36,250 // Present value = 36,250 x 3.170 = 114,913, plus working capital back 10,000 x 0.683 = 6,830 // NPV = 121,743 - 110,000 = **+$11,743**
* **Selling an old machine**: cash = price - tax on the gain, or + tax saved on a loss.
$ An old machine with a book value of $20,000 sells for $12,000. Tax 25%. // 12,000 + 25% x 8,000 = **$14,000**
* **Payback** = 110,000 / 36,250 = about 3.0 years. **Accounting rate of return** = average income / investment.
* **Internal rate of return** assumes cash is reinvested at that same rate. Net present value assumes reinvestment at the cost of capital, which is more realistic.
* Limited money: rank by **profitability index**.
## Deep dive: bonds, stock and leverage
* **Current yield** = interest / price. **Yield to maturity** counts the gain or loss to maturity also.
* Long bonds with low coupons move most when rates change (longer **duration**).
* **Growth model**: price = next dividend / (required return - growth).
$ A stock just paid $2.00, growth is 5% and the required return is 9%. // Next dividend = 2.10 // Price = 2.10 / 0.04 = **$52.50**
* More debt lowers the cost of capital at first, since interest is deductible. Too much raises the risk of failure, and both debt and equity then cost more.
## Deep dive: short-term money
$ **Skipping 1/15, net 45**: (1 / 99) x (365 / 30) = **12.3%** a year. If the bank charges 9%, borrow and take the discount.
$ **Compensating balance**: borrow $100,000 at 8% and keep $10,000 on deposit without interest. // 8,000 / 90,000 = **8.9%**
$ **Order size**: demand 10,000 units, order cost $50, holding cost $4. // Square root of (2 x 10,000 x 50 / 4) = **500 units**
* **Speed up receipts**: lockbox, electronic payment. **Slow down payments**: pay on the due date, not before.
* **Aggressive** working capital uses more short-term debt: cheaper and riskier.
## Deep dive: risk tools
| Risk | Tool |
| Interest rate rises on a variable loan | Swap to fixed |
| Foreign currency owed to you | Sell a forward contract |
| Price of raw material | Buy futures |
| One customer fails | Credit insurance, limits |
| Risk in one stock | Diversify. Market risk (beta) stays |
$ **Expected value**: 60% chance of $50,000 and 40% chance of -$20,000. // 30,000 - 8,000 = **$22,000**
* **Sensitivity**: change one input. **Scenario**: change several. **Simulation**: thousands of random runs.
* COSO's ERM has 20 principles under its five components.
## Deep dive: economics that shows up
* **Elasticity** = % change in quantity / % change in price.
$ Price up 10%, quantity down 4%. // 0.4: **inelastic**, so revenue goes up
* **Demand moves** with income, tastes, and prices of related goods. **Supply moves** with input costs and technology. A price change alone moves you **along** the curve.
* **Fiscal policy**: taxes and spending. **Monetary policy**: interest rates and bank reserves.
* Leading signs (building permits, stock prices), coincident (output, jobs) and lagging (unemployment length, prime rate).
! Working capital put in at the start comes back at the end. Forgetting the return understates NPV.
? Terms are 2/10, net 40. What is the approximate yearly cost of not taking the discount, using 365 days?
+ 24.8%
- 2.0%
- 37.2%
- 18.3%
= (2 / 98) x (365 / 30).
? A machine with a book value of $30,000 is sold for $38,000. The tax rate is 25%. What is the after-tax cash flow?
+ $36,000
- $38,000
- $40,000
- $28,500
= 38,000 - 25% x (38,000 - 30,000).
? A stock will pay a $3.00 dividend next year, growing 4% a year. Investors want 10%. What is its value?
+ $50.00
- $30.00
- $75.00
- $52.00
= 3.00 / (0.10 - 0.04). The dividend given is already next year's.
? Annual demand is 7,200 units, each order costs $100 and holding costs $4 a unit. What is the economic order quantity?
+ 600
- 360
- 849
- 1,440
= Square root of (2 x 7,200 x 100 / 4) = square root of 360,000.
% Dividend growth price :: Next dividend / (required return - growth)
% Effective rate with a compensating balance :: Interest / money you can really use
% Cash from selling an old asset :: Price minus tax on the gain, or plus tax saved on the loss
% Change in price, same demand curve :: Movement along the curve, not a shift
#+ bar-4
## Deep dive: from price to goodwill, line by line
$ Pat buys 75% of Sam for $600,000 cash plus a promise of more cash later, worth $30,000 now. The other 25% is worth $190,000. Sam's books show net assets of $500,000. Equipment is undervalued by $80,000 (8 years). An unrecorded customer list is worth $60,000 (6 years). // Total value = 600 + 30 + 190 = 820 // Net assets at fair value = 500 + 80 + 60 = 640 // Goodwill = **$180,000**
$ A year later Sam's own income is $150,000. // Extra expense = 80,000 / 8 + 60,000 / 6 = 20,000 // Adjusted = 130,000: Pat 97,500, noncontrolling **$32,500**
* If the promise is later worth $45,000 because Sam did well, the extra $15,000 is a **loss** in income. Goodwill does not change.
* **Deferred taxes** arise on differences between fair value and tax basis. Goodwill itself does not get a deferred tax liability.
* Control may be reached **in steps**. Remeasure the old holding to fair value, with a gain or loss in income.
$ Owned 20% carried at $50,000 and worth $70,000, then buys 50% more. // Gain = **$20,000**
## Deep dive: the elimination entry on day one
| Account | Debit | Credit |
| Sam's equity accounts | 500,000 | |
| Equipment | 80,000 | |
| Customer list | 60,000 | |
| Goodwill | 180,000 | |
| Investment in Sam | | 630,000 |
| Noncontrolling interest | | 190,000 |
## Deep dive: inventory profit that is not real yet
$ Sam (owned 75%) sells goods costing $80,000 to Pat for $100,000. A quarter is left at year-end. // Remove sales and cost of goods sold of 100,000 // Unreal profit = 25% x 20,000 = **$5,000** // It is **upstream**: Pat bears 3,750 and the noncontrolling side 1,250
* Next year, when Pat sells the goods, the 5,000 comes back into income.
* Watch the wording: **markup on cost** of 25% is a 20% margin on sales.
## Deep dive: bonds inside the family
$ Pat has bonds outstanding with a carrying amount of $205,000. Sam buys all of them from outsiders for $196,000. // To the group, the debt is gone. Gain = **$9,000** in consolidation
## Deep dive: variable interest entities
1. Is the entity short of its own equity, or do its owners lack power or real risk?
2. If so, who has the **power** over its main activities **and** significant losses or benefits?
3. That party consolidates, even with **no** ownership.
* **Private companies** may elect not to apply this to entities under common control.
* Consolidated statements **leave out** the subsidiary's stock, retained earnings from before the purchase and dividends paid to the parent. Dividends paid to **others** are shown as paid to the noncontrolling interest.
* **Combined** statements join companies under common control with no parent. Transfers between such companies use **carrying amounts**, not fair value.
! Consolidated equity on day one = the parent's equity plus the noncontrolling interest. Not the sum of both companies.
? A buyer pays $480,000 for 80%. The other 20% is worth $110,000. Net assets have a book value of $450,000 and land is worth $40,000 more. What is goodwill?
+ $100,000
- $140,000
- $88,000
- $30,000
= 480 + 110 - 490. Goodwill is the whole company's value less its net assets at fair value.
? Contingent consideration, recorded as a liability of $50,000, is worth $35,000 a year later as targets were missed. What is recorded?
+ A $15,000 gain in income
- A $15,000 reduction of goodwill
- A $15,000 credit to paid-in capital
- Nothing until it is paid
= Changes from events after the acquisition go through income when the promise is a liability.
? A 90%-owned subsidiary sells goods to its parent at a $40,000 profit. Half are unsold at year-end. How much of the deferral falls on the noncontrolling interest?
+ $2,000
- $4,000
- $20,000
- $0
= Unreal profit is 20,000. The sale is upstream, so the noncontrolling side bears 10%.
? A parent owns 100% of a subsidiary. The parent's stockholders' equity is $900,000, and the subsidiary's is $300,000. What is consolidated equity right after a purchase at book value?
+ $900,000
- $1,200,000
- $600,000
- $1,500,000
= The subsidiary's equity is eliminated against the investment. Only the parent's equity remains.
% Contingent consideration liability goes up later :: Loss in income; goodwill stays
% Step acquisition :: Remeasure the earlier holding to fair value through income
% Upstream inventory profit :: Shared between parent and noncontrolling interest
% Common control transfers :: Recorded at carrying amounts
#+ bar-5
## Deep dive: a fair value hedge
$ A company holds inventory of metal that cost $500,000 and sells futures to protect its value. The metal falls by $30,000 and the futures gain $29,000. // Income: loss 30,000 and gain 29,000 = **net $1,000 loss** // Inventory is written down to 470,000, and the futures are an asset of 29,000
## Deep dive: a cash flow hedge
$ In October a company expects to buy fuel in February, and buys futures. By December 31 the futures are up $12,000. // December: asset 12,000 and **OCI 12,000**. No income // February: buys the fuel for $212,000. When the fuel is used, the 12,000 moves from OCI and cuts fuel expense to **$200,000**
* If the expected deal is **no longer probable**, stop the hedge. If it will probably not happen at all, move OCI to income now.
* An **interest rate swap**: pay fixed, receive variable. It turns a variable loan into a fixed one.
$ Loan of $1,000,000 at a variable rate, now 6%. Swap: pay 5%, receive the variable rate. // Interest 60,000, less 10,000 received = **$50,000**
* **Embedded derivatives** are split out if they are not closely related to the host, the whole is not at fair value through income, and alone they would be a derivative.
* **Options**: a call is the right to buy, a put the right to sell. In the money: call when market is above the strike price.
$ A call to buy 1,000 shares at $40 when the market is $46 and the option is priced at $7,500. // Intrinsic 6,000, time value **1,500**
## Deep dive: translating a foreign unit
$ Net assets on January 1: 100,000 euros at $1.10. Income of 20,000 earned at an average of $1.12. No dividends. December 31 rate: $1.15. // Closing net assets: 120,000 x 1.15 = 138,000 // Expected: 110,000 + 22,400 = 132,400 // Translation gain in OCI = **$5,600**
* Common stock: at the rate when issued. Retained earnings: carried forward, not translated afresh. Dividends: rate on the day declared.
* **Functional currency** is the one of the main economic setting. Signs that it is the local one: local sales, local costs, local borrowing.
* If books are kept in a third currency: **remeasure** first to the functional one, then **translate**.
## Deep dive: forward contracts without a hedge
$ On December 1 a company agrees to buy 50,000 pounds in 90 days at $1.30. On December 31 the forward rate for the same date is $1.33. // Gain = 50,000 x 0.03 = **$1,500** in income
## Deep dive: stock pay, three plans
| Plan | Measure | Later changes in share price |
| Options, 9,000 at fair value $4, 3 years | 12,000 a year | Ignored |
| Restricted shares, 1,000 at $30, 2 years | 15,000 a year | Ignored |
| Cash-settled rights, 3 years | Fair value at each year-end | Catch up each year |
$ 10,000 cash rights over 3 years. Fair value: Year 1 $6, Year 2 $9. // Year 1: 60,000 x 1/3 = 20,000 // Year 2: 90,000 x 2/3 - 20,000 = **$40,000**
* **Performance target** becomes probable in Year 2: record a catch-up for the time already served.
* Options that **expire** unused after vesting: no reversal of expense.
* A **modification** adds any increase in fair value.
* **Employee stock purchase plan**: no expense if the discount is 5% or less and nearly all employees can join on equal terms.
! Hedge accounting is a choice and needs paperwork from day one. With no paperwork, all changes go to income.
? A US company owes 200,000 euros. The rate was $1.08 at purchase and $1.05 at year-end. What is recorded at year-end?
+ A $6,000 gain in income
- A $6,000 loss in income
- A $6,000 gain in OCI
- Nothing until payment
= The debt costs fewer dollars. Transaction gains go through income as rates change.
? 6,000 cash-settled rights vest over 2 years. Fair value is $5 after Year 1 and $8 after Year 2. What is Year 2 expense?
+ $33,000
- $24,000
- $48,000
- $18,000
= Year 1: 30,000 x 1/2 = 15,000. Year 2: 48,000 - 15,000.
? A cash flow hedge of a forecast sale shows a $9,000 gain. The company now decides that the sale will not take place. What happens to the gain?
+ It moves from OCI to income now
- It stays in OCI until the original date
- It is reversed against the derivative
- It is recorded in retained earnings
= When the forecast deal will probably not occur, the amounts in OCI are recognized in income at once.
? A foreign subsidiary's functional currency is the US dollar. At which rate is its equipment remeasured?
+ The historical rate when bought
- The current rate
- The average rate
- The forward rate
= In remeasurement, nonmonetary items such as equipment use historical rates.
% Translation adjustment, quick method :: Closing net assets at current rate minus rolled-forward amount
% Cash-settled rights :: Remeasure at fair value each period, times the share of service done
% Forecast deal will not happen :: Move OCI to income now
% Option time value :: Option price minus intrinsic value
#+ bar-6
## Deep dive: a sales-type lease in full
$ A dealer leases a machine: cost $70,000, fair value $90,000. Five payments of $20,000 start today. Rate 6%, factor for an annuity due 4.46511. Expected residual $934 (value today $698), not guaranteed. // PV of payments = 89,302 // Net investment = 89,302 + 698 = **$90,000** // Sales = 89,302. Cost of sales = 70,000 - 698 = 69,302. Profit = **$20,000** // Interest in Year 1 = (90,000 - 20,000) x 6% = **$4,200**
* An **unguaranteed** residual is part of the net investment, but not of sales revenue.
* **Rent the lessor sets** = (fair value - PV of residual) / annuity factor.
* **Operating** lessor: level rent, keeps depreciating, spreads direct costs over the term.
$ Free rent for 3 months of a 24-month lease at $4,000 a month. // 84,000 / 24 = **$3,500** a month of income
## Deep dive: sale and leaseback, two answers
$ An office with a carrying amount of $600,000 is sold for its value of $1,000,000 and rented back for 5 years as an operating lease. // It is a sale: gain **$400,000** now // If the leaseback were a finance lease: no gain. The $1,000,000 is a loan
* If the price is **above** fair value, the extra is extra financing. If **below**, it is prepaid rent.
## Deep dive: sorting research costs
$ Salaries in the lab $200,000; equipment useful in later projects $90,000 (3 years); equipment for this project only $50,000; market study $30,000; work done for a paying client $80,000; test plant not fit for sale use $40,000. // R&D = 200 + 30 (depreciation) + 50 + 40 = **$320,000** // The market study is selling. Client work is a cost of the contract
* Research **bought in a business combination** is capitalized. Research bought in an **asset purchase** with no other use is expensed.
## Deep dive: software in numbers
$ Software for sale: planning $100,000; coding before feasibility $150,000; coding after $240,000; copying disks $20,000. // Expense 250,000. Capitalize **$240,000**. Copies are inventory // Year 1 revenue is $300,000 of an expected $1,000,000, over 4 years. Greater of 30% or 25%: amortize **$72,000**
* **Cloud** software you rent: set-up costs follow the internal-use rules, and spread over the contract term.
* **Website**: planning is expensed. Building it is capitalized. Running it is expensed.
## Deep dive: hard revenue cases
| Case | Rule |
| Customer pays 2 years early | Record interest expense, and more revenue later |
| Customer pays 2 years late | Record interest income apart from revenue |
| Seller gives the customer cash or credit | Lower revenue, unless it is for a distinct service |
| Paid in shares | Fair value at contract start |
| Customer rarely uses all of a prepaid card | Breakage in line with use |
| Consignment | Revenue when sold to the end customer |
* **Practical choice**: ignore financing if the gap is one year or less.
! Selling profit on a direct financing lease is not lost. It is spread through interest income.
? A lessor's machine cost $150,000. The present value of the payments, equal to its fair value, is $190,000, and title passes at the end. What does the lessor recognize on day one?
+ $40,000 of selling profit
- $0
- $190,000 of selling profit
- $40,000 deferred over the term
= Title transfer makes it a sales-type lease, so the profit is recognized at the start.
? Software for sale has $400,000 capitalized. Year 1 sales are $500,000 of an expected $2,500,000 total. The life is 4 years. What is Year 1 amortization?
+ $100,000
- $80,000
- $180,000
- $400,000
= Greater of 500 / 2,500 = 20% or straight-line 25%: 25% x 400,000.
? A company buys lab equipment for $60,000. It can be used for many projects over 5 years. How much is R&D expense in Year 1, for a purchase on January 1?
+ $12,000
- $60,000
- $0
- $30,000
= Equipment with alternative future uses is capitalized, and its depreciation is R&D expense.
? A building with a carrying amount of $300,000 is sold for $500,000, and leased back under terms that make it a finance lease. What gain is recognized?
+ $0
- $200,000
- $500,000
- $40,000 a year
= The seller never gave up control, so there is no sale. The cash is a borrowing.
% Unguaranteed residual, sales-type lease :: In net investment, not in sales revenue
% Failed sale and leaseback :: Keep the asset, record a loan
% Lab equipment with other uses :: Capitalize; depreciation is R&D expense
% Software for sale amortization :: Greater of revenue ratio or straight-line
#+ bar-7
## Deep dive: a full year in the general fund
| Event | Entry |
| Budget: revenue $900,000, spending $880,000 | Dr Estimated revenues 900,000. Cr Appropriations 880,000, Budgetary fund balance 20,000 |
| Levy property tax $500,000, 2% not expected | Dr Taxes receivable 500,000. Cr Allowance 10,000, Revenue 490,000 |
| Collect $450,000 | Dr Cash. Cr Taxes receivable |
| Order supplies $30,000 | Dr Encumbrances. Cr Budgetary fund balance: reserved for encumbrances |
| Supplies arrive, bill $31,000 | Reverse 30,000. Dr Expenditures 31,000. Cr Vouchers payable |
| Pay salaries $300,000 | Dr Expenditures. Cr Cash |
| Send $50,000 to debt service | Dr Other financing uses: transfer out. Cr Cash |
| Year-end | Close the budget and actual accounts |
* If $60,000 of the tax will be collected later than 60 days after year-end, that part is a **deferred inflow**, not revenue.
## Deep dive: a new fire station
$ The city sells $2,000,000 of bonds at 102, gets a $500,000 state grant and builds for $2,300,000. // **Capital projects fund**: other financing source 2,000,000 and premium 40,000; revenue 500,000 as conditions are met; expenditures 2,300,000 // The premium is often moved to **debt service** // **Government-wide**: asset 2,300,000 and bonds payable with premium, amortized over time
* Interest of $80,000 due January 1 is an expenditure when **due**. Government-wide accrues it by December 31.
## Deep dive: which fund?
| Activity | Fund |
| Police | General |
| Gas tax that must go to roads | Special revenue |
| Paying bond principal and interest | Debt service |
| Endowment whose income runs the city park | Permanent |
| Water utility that charges users | Enterprise |
| City garage serving other departments | Internal service |
| Pensions for city workers | Pension trust |
| Taxes collected for the school district | Custodial |
* A separate **enterprise fund** is required if its debt is backed only by fees, if law requires fees to cover costs, or if prices are set to do so.
## Deep dive: more on revenue
$ In December a city gets $200,000 of property tax meant for next year. // **Deferred inflow** until next year
$ A state promises $300,000 to repay costs for a program. The city has spent $180,000. // Revenue = **$180,000**, if also collected in time for the funds. Reimbursement grants follow spending
* **Fines and licenses**: usually when cash is received in the funds.
* **Special items**: within management's control and unusual **or** infrequent. GASB 103 replaces this with "unusual or infrequent items".
## Deep dive: supplies and prepaid items
**Purchases method**: expenditure when bought. **Consumption method**: expenditure when used. Either way, supplies on hand at year-end are **nonspendable**.
$ Fund balance of $400,000: inventory $20,000; grant money $90,000; council resolution for a park $60,000; manager plans for equipment $50,000. // Nonspendable 20, restricted 90, committed 60, assigned 50 // Unassigned = **$180,000**
! A transfer to an enterprise fund is a transfer. A payment to the city's own water utility for water is an **expenditure**.
? A city orders equipment for $45,000. It arrives with a bill for $46,200. What is the expenditure?
+ $46,200
- $45,000
- $1,200
- $0, as it is a capital asset
= Reverse the encumbrance at the estimate and record the expenditure at the actual amount.
? A county collects property tax for several towns and sends it to them. Which fund does it use?
+ Custodial
- Special revenue
- Agency general
- Internal service
= Money held for others without a trust goes in a custodial fund.
? Property taxes of $800,000 were levied for this year. $700,000 was collected by year-end, $40,000 in the next 60 days and the rest is expected later. What is general fund revenue?
+ $740,000
- $800,000
- $700,000
- $760,000
= Collected within the year or 60 days after is available. The other 60,000 is a deferred inflow.
? The city council, by formal vote, sets aside $100,000 for a library. How is this fund balance classified?
+ Committed
- Restricted
- Assigned
- Nonspendable
= The highest level of authority made a formal decision. Restricted would need an outside party or law.
% Tax collected for other governments :: Custodial fund
% Bond premium in the capital projects fund :: Other financing source, often moved to debt service
% Reimbursement grant revenue :: Recognized as allowed costs are spent
% Property tax collected early for next year :: Deferred inflow of resources
#+ bar-8
## Deep dive: the full reconciliation
$ Governmental fund balances total $600,000. Capital assets cost $5,000,000 with depreciation of $1,800,000. Bonds payable $2,000,000, accrued interest $25,000. Leave payable $75,000. Taxes not yet available $60,000. Internal service fund net position $140,000. // 600 + 3,200 - 2,000 - 25 - 75 + 60 + 140 = **$1,900,000** net position
| Flow item | Fund statement | Government-wide | Change to make |
| Buy a truck, $50,000 | Expenditure | Asset, then depreciation | + 50,000 - depreciation |
| Sell land, cost $30,000 for $45,000 | 45,000 proceeds | 15,000 gain | - 30,000 |
| Issue bonds, $200,000 | Financing source | Liability | - 200,000 |
| Repay principal, $40,000 | Expenditure | Less debt | + 40,000 |
| Taxes that become available this year, earned last year | Revenue | Already counted | - |
## Deep dive: net position in three parts
$ Capital assets net $3,200,000; related debt $2,000,000, of which $100,000 is unspent cash; grant money left $90,000; total net position $1,900,000. // Net investment in capital assets = 3,200 - (2,000 - 100) = **$1,300,000** // Restricted 90,000 // Unrestricted = **$510,000**
* **Deferred outflows** act like assets of the future (such as pension payments after the measurement date). **Deferred inflows** act like future revenue.
## Deep dive: reading the statement of activities
| Function | Expenses | Charges | Operating grants | Capital grants | Net cost |
| Public safety | 900 | 60 | 100 | 0 | (740) |
| Roads | 500 | 20 | 80 | 150 | (250) |
| Water (business type) | 400 | 450 | 0 | 0 | 50 |
* Then come **general revenues**: taxes, unrestricted grants, investment income, and transfers.
* Fines and licenses are **charges for services**. A grant for a named program is a program revenue. Taxes are always general, even if for one purpose.
* **Interest on long-term debt** is usually its own line.
## Deep dive: who is in the report?
A legally separate unit is a **component unit** if the primary government names a voting majority of its board **and** can impose its will, or there is a financial benefit or burden. Or if it depends on the government financially.
* **Major funds** in the fund statements each get a column. The rest are added together as nonmajor.
* **Internal service funds**: shown in one column next to the enterprise funds, never as major. In the government-wide statements they join **governmental activities**.
* The **budget comparison** for the general fund shows original budget, final budget and actual amounts.
## Deep dive: cash flows for a city utility
| Cash flow | Category |
| Customers pay their water bills | Operating |
| Interest received | Investing |
| Interest paid on bonds that built the plant | Capital and related financing |
| Grant for operating costs | Noncapital financing |
| Buying a pump | Capital and related financing |
A reconciliation from **operating income**, not net income, to operating cash is required.
## Deep dive: infrastructure and pensions
* **Modified approach**: no depreciation on roads if the city keeps an asset system, checks condition every 3 years, and meets its own standard. All upkeep is expense.
* **Pension expense**: service cost and interest on the total liability, less expected return on plan assets, plus yearly shares of other changes. Differences between expected and actual returns are spread over **5 years**.
! The proprietary funds are already on full accrual, so they need little or no conversion.
? Governmental funds sold land with a cost of $80,000 for $110,000. What adjustment turns the change in fund balances into the change in net position?
+ Subtract $80,000
- Subtract $110,000
- Add $30,000
- No adjustment
= The fund shows 110,000 of proceeds. Government-wide shows a gain of 30,000, so take out the cost of 80,000.
? A city's water fund pays interest on bonds that were used to build a treatment plant. How is the payment classified?
+ Capital and related financing
- Operating
- Noncapital financing
- Investing
= Debt used for capital assets, and its interest, belong in capital and related financing.
? Capital assets are $8,000,000 with $3,000,000 of depreciation. Debt used to buy them is $2,500,000. What is net investment in capital assets?
+ $2,500,000
- $5,000,000
- $5,500,000
- $8,000,000
= 8,000,000 - 3,000,000 - 2,500,000.
? How is a state grant restricted to running the city's bus service shown in the statement of activities?
+ Program revenue: operating grants
- General revenue
- Charges for services
- Other financing source
= A grant tied to one function reduces that function's net cost.
% Selling land: reconciliation :: Subtract its cost, as the fund shows the full proceeds
% Internal service funds, government-wide :: Usually part of governmental activities
% Modified approach for roads :: No depreciation if condition standards are kept
% Taxes in the statement of activities :: Always general revenue
`);
