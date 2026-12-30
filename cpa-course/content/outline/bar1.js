/* BAR study outline, business analysis. Our own words and numbers */
COURSE.outline('BAR',String.raw`
T liqratio | Liquidity and turnover ratios | bar-1 | current ratio¦quick¦turnover¦days¦cash conversion¦liquid¦receivable¦payable | 1 | Can the company pay its bills, and how fast does money move?
## The formulas
| Ratio | Formula | Up means |
| **Working capital** | Current assets - current liabilities | More cushion |
| **Current** | Current assets / current liabilities | Safer in the short run |
| **Quick** | (Cash + marketable securities + net receivables) / current liabilities | Safer without selling stock |
| **Receivable turnover** | Net credit sales / **average** net receivables | Faster collection |
| **Inventory turnover** | Cost of goods sold / **average** inventory | Stock moves faster |
| **Payable turnover** | Cost of goods sold / **average** payables | Pays suppliers faster |
| **Days in receivables** | **Ending** receivables / (sales / 365) | Slower collection |
| **Days in inventory** | **Ending** inventory / (cost of goods sold / 365) | Slower stock |
| **Days in payables** | **Ending** payables / (cost of goods sold / 365) | Pays later |
F Cash conversion cycle = days in inventory + days in receivables - days in payables
$ Sales $1,460,000, cost of goods sold $1,095,000. Ending receivables $160,000, inventory $150,000, payables $105,000. // Sales a day = 4,000: receivables **40 days** // Cost a day = 3,000: inventory **50 days**, payables **35 days** // Cycle = 50 + 40 - 35 = **55 days**
## What does an event do to the ratio?
Take current assets of $240,000 and current liabilities of $160,000: a ratio of 1.5.
| Event | New ratio | Why |
| Pay a supplier $40,000 | 200 / 120 = **1.67** | Equal cut, ratio above 1 |
| Buy stock on credit, $40,000 | 280 / 200 = **1.40** | Equal rise |
| Collect $40,000 from customers | **1.50** | One current asset for another |
| Borrow $40,000 for five years | 280 / 160 = **1.75** | Only assets rise |
| Declare a $40,000 cash dividend | 240 / 200 = **1.20** | Only liabilities rise |
| Pay that dividend later | 200 / 160 = **1.25** | Equal cut, back up |
~ An equal **cut** pushes the ratio **away** from 1. An equal **rise** pulls it **toward** 1. So below 1.0, paying a bill makes it worse.
## Reading the story
* Days in receivables up, sales flat: customers pay late, or credit was loosened.
* Days in receivables up, sales **jump in the last month**: sales may be booked early.
* Inventory days up, margin down: old stock, sold at a discount.
* Payable days up sharply: the company may be short of cash, even if its cycle looks better.
Q Did the company really improve, or did it only stop paying its suppliers?
! **Turnover** uses **average** balances. **Days** use **ending** balances. Inventory and payables use **cost**, not sales.

T profratio | Profit, return and debt ratios | bar-1 bar-3 | margin¦return on¦DuPont¦leverage¦debt to equity¦interest earned¦price-earnings¦earnings per share¦payout¦growth rate¦residual income¦economic value | 1 | How much the company earns, on what, and with whose money.
## Profit and return
| Ratio | Formula |
| **Gross margin** | (Sales - cost of goods sold) / sales |
| **Profit margin** | Net income / sales |
| **Asset turnover** | Sales / average total assets |
| **Return on assets** | Net income / average total assets |
| **Return on equity** | Net income / average equity |
F Return on assets = profit margin x asset turnover
F Return on equity = profit margin x asset turnover x equity multiplier (average assets / average equity)
$ Sales $3,000,000, net income $150,000, average assets $2,000,000, average equity $800,000. // Margin 5%, turnover 1.5, multiplier 2.5 // Return on assets = 5% x 1.5 = **7.5%** // Return on equity = 7.5% x 2.5 = **18.75%**
* Two companies can reach the same return in different ways. A jeweler has a high margin and slow turnover. A grocer has the reverse.
## Debt
| Ratio | Formula | Watch |
| **Debt to equity** | Total liabilities / total equity | Higher means more risk |
| **Times interest earned** | Income before interest and tax / interest expense | Below about 2 is thin |
* Borrowing raises return on equity only while assets earn **more** than the after-tax cost of the debt.
$ Net income $90,000, tax $30,000, interest $40,000. // 160,000 / 40,000 = **4 times**
## Shareholders
| Ratio | Formula |
| **Price-earnings** | Price per share / earnings per share |
| **Dividend payout** | Cash dividends / net income |
| **Dividend yield** | Dividend per share / price per share |
| **Internal growth rate** | (Return on assets x share kept) / (1 - return on assets x share kept) |
$ Return on assets 9%, payout 1/3. // Kept 2/3: 9% x 2/3 = 6%. 6% / 94% = **6.4%**
## Judging a division
F Return on investment = operating income / assets
F Residual income = operating income - required return x assets
F Economic value added = after-tax operating income - WACC x (total assets - current liabilities)
$ A division earns $180,000 on $1,000,000: 18%. The company needs 12%. A new project earns $30,000 on $200,000: 15%. // New return on investment = 210,000 / 1,200,000 = **17.5%**: the manager says no // Residual income rises from 60,000 to 66,000: the manager says **yes**
! A manager paid on **return on investment** may refuse a good project. **Residual income** fixes that.

T trenddata | Trends, common size, peers and charts | bar-1 | common-size¦trend¦benchmark¦chart¦scatter¦analytic¦compet¦data¦month¦region | 1 | Three ways to compare, how to get data ready, and what a picture tells you.
## Three ways to compare
| Way | Do this | Answers |
| **Horizontal** (trend) | This year against last year, in dollars and % | What moved? |
| **Vertical** (common size) | Income lines / sales. Balance sheet lines / total assets | What changed in the mix? |
| **Peer** (benchmark) | Your ratios against a rival or the industry | Are we good? |
$ Sales $800,000 to $920,000. Selling cost $96,000 to $138,000. // Sales up **15%**. Selling cost up **43.75%** // As a share of sales: 12% to **15%**. Ask why
* Before you compare with a peer, line up size, year-end, accounting policies (FIFO or LIFO), and leases or buildings owned.
## Attribute structures: slicing the numbers
Data can be cut by **attribute**: product, region, customer type, channel, month. A total can hide the answer.
$ Company sales rose 2%. By region: East +14%, West +11%, South **-26%**. // The total looks calm. The problem is in one region
## Four levels of analytics
| Level | Question | Example |
| **Descriptive** | What happened? | Sales by month |
| **Diagnostic** | Why? | Which stores fell |
| **Predictive** | What will happen? | Forecast from a regression |
| **Prescriptive** | What should we do? | Best price to set |
## Get the data ready
1. **Request** the right fields, period and level of detail.
2. **Extract** it, and agree totals with the ledger.
3. **Clean**: duplicates, blanks, mixed date formats, wrong signs, returns coded as sales.
4. **Transform**: join tables, group, add ratios.
* **Structured** data sits in rows and columns. **Unstructured** data is text, sound and pictures.
## Pick the picture
| To show | Use |
| A trend over time | **Line** |
| Comparing groups | **Bar** |
| A link between two numbers | **Scatter** |
| Spread of values | **Histogram** |
| Steps from one total to another | **Waterfall** |
| Many numbers by place or time | **Heat map** |
* Check the **axis**. One that starts at 90 instead of 0 makes a small change look large.
! A link in a chart is not proof of a **cause**. Ice cream and sunburn rise together because of the sun.

T nongaap | Non-GAAP and non-financial measures | bar-1 bar-9 | non-GAAP¦EBITDA¦adjusted¦free cash flow¦scorecard¦non-financial¦retention¦learning and growth¦customer¦late deliver | 1 | Numbers from outside the statements: what they add and how they mislead.
## Non-GAAP measures
| Measure | Formula | Blind spot |
| **EBITDA** | Net income + interest + tax + depreciation + amortization | Ignores spending on equipment |
| **Adjusted net income** | Net income without unusual items | "Unusual" may come every year |
| **Free cash flow** | Cash from operations - capital spending | Can be raised by cutting needed spending |
| **Core earnings** | Profit from the main business | Each company defines it its own way |
$ Net income $210,000, tax $70,000, interest $45,000, depreciation $90,000, amortization $15,000. // EBITDA = 210 + 70 + 45 + 90 + 15 = **$430,000**
* **In SEC filings**: show the closest GAAP number with **equal or greater prominence**, **reconcile** the two, and say why the measure is useful.
* Not allowed: calling a cost "nonrecurring" if it happened in the past two years or is likely to within two.
## The balanced scorecard
| Side | Question | Sample measures |
| **Financial** | Do owners gain? | Return on equity, cash flow |
| **Customer** | Do they come back? | Retention, complaints, share of market |
| **Internal process** | Do we work well? | Defects, time per order |
| **Learning and growth** | Do we get better? | Training hours, staff turnover |
* The sides are linked. Training cuts defects, fewer defects keep customers, and customers bring profit.
* **Leading** measures (complaints, training) move first. **Lagging** measures (profit) report the past.
$ Start 4,000 customers, 700 new, end 4,300. // Kept = 4,300 - 700 = 3,600. Retention = 3,600 / 4,000 = **90%**
## The cost of quality
| Type | When | Example |
| **Prevention** | Before | Training, better design |
| **Appraisal** | While making | Inspection, testing |
| **Internal failure** | Found before delivery | Scrap, rework |
| **External failure** | Found by the customer | Returns, warranty, lost sales |
* Spending more on prevention usually cuts failure cost by a larger amount.
! EBITDA is **not** cash flow. It leaves out working capital, equipment, interest and tax paid.

T pvm | Price, volume and mix | bar-1 bar-2 | sales price variance¦volume¦mix¦units sold matched¦actual units¦budgeted units¦sales mix¦market share effect¦cut its price | 1 | Why profit differs from the budget, split into three clean parts.
## The three effects
F Price = (actual price - budget price) x actual units
F Volume = (actual total units - budget total units) x budget average margin
F Mix = (actual units of a product - its units at the budget mix) x its budget margin, added up
$ Budget: 700 basic at $20 margin, 300 deluxe at $50. Actual: 720 basic, 480 deluxe, at budget prices. // Budget profit = 14,000 + 15,000 = 29,000, or **$29** a unit // Volume = (1,200 - 1,000) x 29 = **5,800 favorable** // At budget mix, 1,200 units = 840 basic and 360 deluxe // Mix = (720 - 840) x 20 + (480 - 360) x 50 = -2,400 + 6,000 = **3,600 favorable** // Check: actual 14,400 + 24,000 = 38,400. 38,400 - 29,000 = 9,400
## Price on its own
$ Budget price $80, actual price $76, sold 5,000 units (budget 4,600). Budget margin $30. // Price = -4 x 5,000 = **20,000 unfavorable** // Volume = 400 x 30 = **12,000 favorable** // Net 8,000 unfavorable: the price cut did not pay for itself
## Market size and market share
The volume effect can be split again.
| Part | Formula |
| **Market size** | (Actual market - expected market) x expected share x average margin |
| **Market share** | (Actual share - expected share) x actual market x average margin |
$ Expected: market 50,000 units, share 10%. Actual: market 60,000, sold 5,400, a 9% share. Margin $12. // Size = 10,000 x 10% x 12 = **12,000 favorable** // Share = -1% x 60,000 x 12 = **7,200 unfavorable** // The market grew. The company lost ground
## What to say about it
* Volume up, price down: a sale or a rival's pressure.
* Volume the same, profit down, prices as planned: the **mix** moved to low-margin products.
! Price uses **actual** units. Volume and mix use **budget** margins.

T costflow | How costs behave and flow | bar-2 | variable cost¦fixed cost¦mixed¦high-low¦conversion¦prime¦overhead applied¦product cost¦period cost¦hours cost¦Machine cost | 1 | Fixed, variable and mixed costs, and their path to cost of goods sold.
## Kinds of cost
| Pair | Meaning |
| **Direct** or **indirect** | Can you trace it to the product? |
| **Product** or **period** | Goes into inventory, or straight to expense |
| **Variable** or **fixed** | In total: moves with output, or stays flat |
| **Prime** | Direct material + direct labor |
| **Conversion** | Direct labor + overhead |
* **Per unit** it flips: variable cost per unit stays the same, and fixed cost per unit falls as output rises.
* All of this holds only inside the **relevant range**.
* **Step** cost: flat, then jumps (one supervisor for each 20 workers). **Mixed** cost: part fixed, part variable.
## Split a mixed cost: high-low
$ 3,000 machine hours cost $47,000. 8,000 hours cost $82,000. // Variable = (82,000 - 47,000) / (8,000 - 3,000) = **$7** // Fixed = 82,000 - 56,000 = **$26,000** // At 6,000 hours: 26,000 + 42,000 = **$68,000**
* Pick the months with the highest and lowest **activity**, not cost.
## The path of cost
| Account | Goes in | Goes out |
| **Materials** | Purchases | Used in production |
| **Work in process** | Material, labor, overhead applied | Goods finished |
| **Finished goods** | Cost of goods made | Cost of goods sold |
$ Material used $90,000, labor $60,000, overhead applied $75,000. Work in process: opening $20,000, closing $30,000. Finished goods: opening $40,000, closing $25,000. // Cost of goods made = 225,000 + 20,000 - 30,000 = **$215,000** // Cost of goods sold = 215,000 + 40,000 - 25,000 = **$230,000**
## Overhead
F Rate = budgeted overhead / budgeted activity. Applied = rate x actual activity
$ Budget $480,000 and 40,000 hours: $12 an hour. Actual 41,000 hours and $499,000. // Applied 492,000. **Underapplied 7,000**
* Small: close to cost of goods sold. Large: share among work in process, finished goods and cost of goods sold.
! Factory rent is a **product** cost. Office rent is a **period** cost.

T processc | Job order and process costing | bar-2 | job order¦process costing¦equivalent¦weighted average¦work in process¦yachts¦spoil | 1 | Tracking cost by job or by department, with units that are half done.
## Which method?
| | **Job order** | **Process** |
| Products | Each one differs | All alike, made nonstop |
| Cost gathers in | A job | A department |
| Example | Custom boats, movies | Paint, fuel, cereal |
## Equivalent units
Half-finished units count as part of a whole one. 400 units that are 25% done equal **100**.
| Method | Units |
| **Weighted average** | Finished + closing units x % done |
| **FIFO** | Weighted average - opening units x % **already done** |
* Weighted average mixes last month's cost with this month's. FIFO looks at this month's work only.
## Five steps, one example
Opening 2,000 units, 30% converted, with cost of $9,000. Started 10,000. Finished 9,000. Closing 3,000 units, 40% converted. Conversion cost this month: $93,000.
1. **Count units**: 2,000 + 10,000 = 9,000 + 3,000.
2. **Equivalent units**: weighted average 9,000 + 1,200 = **10,200**. FIFO 10,200 - 600 = **9,600**.
3. **Costs to use**: weighted average 9,000 + 93,000 = 102,000. FIFO only 93,000.
4. **Cost per unit**: 102,000 / 10,200 = **$10.00**. FIFO 93,000 / 9,600 = **$9.69**.
5. **Assign**, weighted average: finished 90,000, closing 12,000.
* **Materials added at the start**: 100% done for every unit in process. Added at the **end**: 0% for closing units. Work out materials and conversion apart.
* With **no opening units**, both methods give the same answer.
## Spoilage
| Kind | Treatment |
| **Normal** | Part of the cost of good units |
| **Abnormal** | A **loss** of the period |
$ Finished 9,500 good units at $20. Another 300 normal and 200 abnormal units were spoiled at the end. // Good units carry 190,000 + 6,000 = **$196,000** // Loss = 200 x 20 = **$4,000**
! FIFO subtracts the work **already done** on opening units, not the work still to do.

T abcjoint | Activity-based costing, joint products and quality | bar-2 | activity-based¦joint¦by-product¦split-off¦cost driver¦setup¦order handling¦plant-wide¦complex products | 1 | Fairer overhead, and sharing one cost among several products.
## Why use activities?
One plant-wide rate spreads overhead evenly. Products that need many setups and checks get **too little** cost, and simple high-volume products get **too much**.
1. Name the activities (setups, orders, inspections).
2. Pick a **driver** for each: what makes the cost rise?
3. Rate = cost / driver volume.
4. Charge each product for the drivers it uses.
$ Setups $200,000 for 100 setups. Machine cost $300,000 for 30,000 hours. Product Z makes 1,000 units with 20 setups and 1,500 hours. // 20 x 2,000 + 1,500 x 10 = 40,000 + 15,000 = $55,000, or **$55 a unit** // One rate of 500,000 / 30,000 = $16.67 an hour gives only **$25 a unit**
| Level | Driver example |
| **Unit** | Machine hours |
| **Batch** | Number of setups |
| **Product** | Design changes |
| **Facility** | Plant manager's pay: hard to trace |
## Joint products
One process gives several products. The cost up to **split-off** must be shared.
$ Joint cost $120,000. Product A: 6,000 units, worth $15 at split-off. Product B: 4,000 units, worth $15. C has no value. // By sales value: A 90,000 and B 60,000 // A gets 120,000 x 90 / 150 = **$72,000**, B **$48,000**
| Method | Share by |
| **Sales value at split-off** | What each could sell for at that point |
| **Net realizable value** | Final sales - extra cost to finish. Use when there is no price at split-off |
| **Physical units** | Pounds, gallons |
* **By-product**: small value. Its net proceeds usually cut the joint cost.
## Sell now or process further?
$ B could be sold for $15, or finished for $4 more a unit and sold for $18. // Extra 3, cost 4: **sell at split-off**
! Joint cost is **sunk** in the choice to process further. How you share it does not matter for that choice.

T absorb | Absorption and variable costing | bar-2 | absorption¦variable costing¦Production was¦units and sells¦fixed overhead | 1 | One question: when does fixed factory overhead become an expense?
## The only difference
| Cost | Absorption (GAAP) | Variable (inside use) |
| Direct material, direct labor, variable overhead | Product | Product |
| **Fixed factory overhead** | **Product**: waits in inventory | **Period**: expensed now |
| Selling and office cost | Period | Period |
F Difference in income = change in inventory units x fixed overhead per unit
| Made against sold | Inventory | Higher income |
| Made **more** | Up | **Absorption** |
| The same | Flat | Same |
| Made **less** | Down | **Variable** |
## One set of facts
Make 12,000 units, sell 10,000 at $60. Variable factory cost $25 and variable selling cost $5 a unit. Fixed overhead $144,000, fixed office cost $80,000.
| | Absorption | Variable |
| Sales | 600,000 | 600,000 |
| Unit product cost | 25 + 12 = **37** | **25** |
| Cost of goods sold | 370,000 | 250,000 |
| Variable selling | 50,000 | 50,000 |
| Fixed overhead | in the 37 | 144,000 |
| Fixed office | 80,000 | 80,000 |
| **Operating income** | **100,000** | **76,000** |
$ Check: 2,000 units stayed in stock x $12 = **$24,000**, and 100,000 - 76,000 = 24,000
## Names on the statement
* Absorption shows **gross margin** (sales - all factory cost of the goods sold).
* Variable shows **contribution margin** (sales - all variable cost, selling cost included).
## Why managers should care
Under absorption costing, a manager can raise profit by **making more than can be sold**. Fixed cost hides in inventory. Variable costing shows no such gain.
! Variable **selling** cost is taken off in contribution margin, but it is **never** part of product cost.

T cvp | Break-even, target profit and leverage | bar-2 | break-even¦break even¦contribution margin¦margin of safety¦target¦how many units¦sales fall¦operating leverage¦Sales price is | 1 | How many units pay for the fixed costs, and what happens after that.
## The formulas
F Contribution margin per unit = price - all variable cost per unit
F Break-even units = fixed costs / contribution margin per unit
F Break-even dollars = fixed costs / contribution margin ratio
F Units for a target = (fixed costs + pretax profit) / contribution margin per unit
F Pretax profit = after-tax profit / (1 - tax rate)
$ Price $90, variable $54, fixed $288,000. // Margin 36, or 40% // Break-even = 288,000 / 36 = **8,000 units**, or 288,000 / 40% = **$720,000** // For $81,000 after tax at 25%: 108,000 pretax. (288,000 + 108,000) / 36 = **11,000 units**
## How safe, how sensitive?
F Margin of safety = actual sales - break-even sales
F Operating leverage = contribution margin / operating income
$ At 10,000 units: margin 360,000, income 72,000. // Safety = 2,000 units, or **20%** // Leverage = 360 / 72 = **5**. A 10% rise in sales lifts income by **50%**
* High fixed cost means high leverage: great in good years, painful in bad ones.
## Several products
Find the margin of one **basket** at the normal mix.
$ Mix 2 of X (margin $15) to 1 of Y (margin $30). Fixed $240,000. // Basket = 60. 240,000 / 60 = 4,000 baskets = **8,000 X and 4,000 Y**
## What moves break-even?
| Change | Break-even |
| Fixed cost up | Up |
| Variable cost up | Up |
| Price up | **Down** |
| More units sold | **No change** |
| Mix moves to high-margin products | Down |
## Built-in assumptions
Straight lines, one price, a steady mix, and production equal to sales, all inside the relevant range.
! Gross up an **after-tax** target first. Do not add the after-tax amount to fixed costs.

T matlabvar | Material and labor variances | bar-2 | variance¦standard¦pounds¦favorable¦hours a unit | 1 | Split a cost overrun into price and quantity, then ask who can explain it.
## Two formulas, four variances
| Variance | Formula |
| **Material price** | (Actual price - standard price) x **actual** quantity |
| **Material usage** | (Actual quantity - standard quantity allowed) x **standard** price |
| **Labor rate** | (Actual rate - standard rate) x **actual** hours |
| **Labor efficiency** | (Actual hours - standard hours allowed) x **standard** rate |
~ **"PURE"**: **P**rice and **U**sage for material, **R**ate and **E**fficiency for labor. Price and rate use actual quantity. Usage and efficiency use the standard price.
* **Allowed** = standard per unit x units **actually made**.
* Positive (actual above standard) is **unfavorable** for costs.
$ Standard: 3 pounds at $8, and 2 hours at $25. Made 1,000 units with 3,150 pounds at $7.80 and 1,960 hours at $26. // Material price = -0.20 x 3,150 = **630 favorable** // Usage = (3,150 - 3,000) x 8 = **1,200 unfavorable** // Rate = 1 x 1,960 = **1,960 unfavorable** // Efficiency = (1,960 - 2,000) x 25 = **1,000 favorable**
* If more was bought than used, the price variance may be worked out on the amount **bought**.
## Who explains it?
| Variance | First person to ask | Common cause |
| Material price | Buyer | Rush order, bulk discount, new supplier |
| Material usage | Production | Waste, poor quality, old machines |
| Labor rate | Production or staffing | Senior people on simple work, overtime |
| Labor efficiency | Production | Training, breakdowns, poor material |
* Look for **pairs**. Cheap material can cause waste **and** slow work. Skilled staff can cost more per hour and need fewer hours.
## In the books
Unfavorable is a **debit**, favorable is a **credit**.
J Record the material used above // Dr Work in process 24,000 // Dr Material usage variance 1,200 // Cr Material price variance 630 // Cr Materials 24,570
! Do not use **budgeted** output for the quantity allowed. Use what was really made.

T ohvar | Overhead variances and responsibility | bar-2 bar-1 | overhead¦flexible¦volume variance¦responsib¦cost center¦transfer¦investment | 1 | Four overhead variances, flexible budgets and who answers for what.
## Static or flexible?
| Budget | Built for | Good for |
| **Static** | The planned output | Planning |
| **Flexible** | The **actual** output | Judging efficiency |
$ Plan 10,000 units: variable cost $40,000, fixed $30,000. Actual 11,000 units, total cost $75,500. // Flexible budget = 44,000 + 30,000 = $74,000 // Real overspend **1,500**, not 5,500
## The four variances
| Variance | Formula |
| **Variable spending** | Actual variable overhead - actual hours x standard rate |
| **Variable efficiency** | (Actual hours - standard hours allowed) x standard variable rate |
| **Fixed spending** (budget) | Actual fixed - budgeted fixed |
| **Fixed volume** | Budgeted fixed - fixed **applied** (standard hours x fixed rate) |
$ Budget: fixed $60,000, normal 12,000 hours, so $5 an hour. Variable rate $3. Actual: 11,500 hours, 11,200 standard hours allowed, variable $35,400, fixed $61,000. // Variable spending = 35,400 - 34,500 = **900 unfavorable** // Variable efficiency = 300 x 3 = **900 unfavorable** // Fixed spending = **1,000 unfavorable** // Volume = 60,000 - 56,000 = **4,000 unfavorable** // Total: 96,400 actual - 89,600 applied = 6,800
* An unfavorable **volume** variance means that the plant was used less than planned. No one spent too much.
## Responsibility centers
| Center | Manager controls | Judge by |
| **Cost** | Cost | Variances |
| **Revenue** | Sales | Sales against budget |
| **Profit** | Both | Division profit |
| **Investment** | Both, and assets | Return on investment, residual income |
* Judge people only on what they can **control**. Shared head-office cost is not theirs.
## Transfer prices
F Lowest price = variable cost + margin lost on outside sales
$ Variable cost $30, market price $50. With spare capacity the floor is **$30**. At full capacity it is 30 + 20 = **$50**.
* The highest sensible price is what the buyer pays outside.
! There is **no** efficiency variance for **fixed** overhead. It has a volume variance.

T masterbud | The master budget | bar-1 bar-2 | budget¦production¦collections¦cash¦needed | 1 | From sales to a cash plan, one schedule at a time.
## The order
1. **Sales**: everything else depends on it.
2. **Production** = sales + closing stock wanted - opening stock.
3. **Materials** = needed for production + closing stock wanted - opening stock.
4. **Labor** and **overhead**.
5. **Selling and office** costs.
6. **Cash**, then the planned **income statement** and **balance sheet**.
$ Sales 8,000 units. Closing stock wanted 1,500, opening stock 1,100. // Make 8,000 + 1,500 - 1,100 = **8,400** // Each needs 3 pounds: 25,200. Want 4,000 pounds left, have 3,600. // Buy 25,200 + 4,000 - 3,600 = **25,600 pounds**
## Cash collected
$ Sales: January $200,000, February $240,000, March $300,000. Collected 60% in the month, 30% the next, 8% the month after, 2% never. // March = 180,000 + 72,000 + 16,000 = **$268,000**
| Cash budget | |
| Opening cash + receipts | What you can spend |
| - Payments | Suppliers, pay, equipment, tax, dividends |
| = Before borrowing | Compare with the minimum balance |
| + Borrow or - repay | The plug |
* **Depreciation** is not in the cash budget. **Equipment bought** is.
## Kinds of budget
| Kind | Idea |
| **Static**, **flexible** | One level of output, or any |
| **Rolling** | Always 12 months ahead |
| **Zero-based** | Justify every dollar from nothing |
| **Incremental** | Last year plus a bit |
| **Participative** | Managers help: more buy-in, risk of **slack** |
## Test the plan
Change one assumption at a time and see what breaks. If sales come in 10% low, does cash stay above the bank's minimum?
! Production looks at **closing** stock you **want**, which is often a percentage of **next** month's sales.

T forecast | Forecasting: regression, sensitivity and expected value | bar-1 bar-3 bar-2 | regress¦R-squared¦correlation¦sensitiv¦forecast¦expected value¦probab¦high-low¦Machine cost¦hours cost¦what-if | 1 | Turning past data into a prediction, and seeing how wrong it could be.
## Regression
F y = a + b x: total cost = fixed part + rate x driver
| Output | Meaning |
| **Intercept** (a) | The fixed part |
| **Coefficient** (b) | Change in y for one more x |
| **R-squared** | Share of the movement that is explained, 0 to 1 |
| **Correlation** (r) | Direction and strength, -1 to +1. It is the root of R-squared in a simple model |
| **p-value** | Low (under 0.05): the link is probably not luck |
| **Standard error** | Typical size of a miss |
$ Cost = 18,000 + 6.50 x hours, R-squared 0.88. At 5,000 hours: 18,000 + 32,500 = **$50,500**. Hours explain 88% of the movement in cost
* **Simple** regression has one driver. **Multiple** regression has several.
* Two drivers that move together (**multicollinearity**) blur which one matters.
* Do not predict **outside** the range of the data.
## Pick between two drivers
| Driver | R-squared | p-value | Use? |
| Machine hours | 0.91 | 0.01 | **Yes** |
| Number of staff | 0.34 | 0.27 | No |
## What if we are wrong?
| Tool | How many inputs change |
| **Sensitivity** | One at a time |
| **Scenario** | Several together: best, base, worst |
| **Simulation** (Monte Carlo) | Thousands of random runs |
$ Base case: 10,000 units, margin $8, fixed $60,000: profit 20,000. If units fall 10%: 72,000 - 60,000 = **$12,000**, a 40% fall in profit
## Expected value
Multiply each result by its chance and add.
$ 25% chance of $90,000, 50% of $40,000, 25% of -$30,000. // 22,500 + 20,000 - 7,500 = **$35,000**
* The most you should pay for perfect information = expected value **with** it - expected value **without** it.
## Other methods
**Moving average** smooths bumps. **Exponential smoothing** gives more weight to recent months. **Delphi**: experts reach agreement in rounds.
! A high R-squared shows a good fit. It does **not** show cause.

T specdec | Special decisions with relevant costs | bar-2 bar-3 | special order¦make or¦make a part¦buy¦idle¦spare capacity¦relevant¦sunk¦scarce¦opportunity cost¦process further¦drop | 1 | Which costs change because of the choice? Use those and nothing else.
## Relevant or not?
| Cost | Relevant? |
| Future cost that **differs** | **Yes** |
| **Sunk**: already spent | Never |
| Allocated fixed cost that stays | No |
| **Avoidable** fixed cost | **Yes** |
| **Opportunity** cost: the profit from the next best use | **Yes** |
## Special order
* **Idle capacity**: accept if price is above **incremental** cost.
* **Full capacity**: add the margin lost on regular sales.
$ Variable cost $32, normal price $55. An offer for 3,000 units at $40, plus $6,000 of tooling. // Idle: 8 x 3,000 - 6,000 = **+$18,000**, accept // If 1,000 regular sales are lost: 18,000 - 23,000 = **-$5,000**, refuse
## Make or buy
$ A part costs $9 variable. $20,000 of fixed cost would go away. Need 10,000 parts. A supplier asks $12. // Make = 90,000 + 20,000 = $110,000. Buy = $120,000: **make** // If the free space could be rented for $15,000: make really costs 125,000, so **buy**
## Drop a product line
$ Margin of the line $70,000. Its fixed costs are $95,000, of which $50,000 would stay. // Lose 70,000, save 45,000: dropping it costs **$25,000**. Keep it, though it "shows" a loss of 25,000
## One scarce resource
Rank by contribution margin **per unit of the scarce resource**.
$ P: margin $42, 3 hours. Q: margin $32, 2 hours. 1,200 hours, Q sells at most 400. // P $14 an hour, Q **$16**. Make 400 Q (800 hours), then 400 / 3 = **133 P**
## Sell or process further, keep or replace
Compare extra revenue with extra cost. For a machine, the old book value is sunk. Its **selling price** today is not.
! An allocated cost that **continues** is never saved by buying outside or dropping a line.

T wacc | Cost of capital | bar-3 | WACC¦weighted average cost¦cost of capital¦preferred¦beta¦CAPM¦risk-free¦tax rate¦flotation | 1 | What each source of money costs, and the blended rate.
## Each source
| Source | Cost |
| **Debt** | Market yield x (1 - tax rate) |
| **Preferred stock** | Yearly dividend / (price - issue costs) |
| **Common**, by CAPM | Risk-free rate + beta x (market return - risk-free rate) |
| **Common**, by dividend growth | Next dividend / price + growth rate |
| **Common**, by bond yield | The company's own bond yield + a risk premium |
$ Risk-free 3.5%, market 9.5%, beta 1.3. // 3.5 + 1.3 x 6 = **11.3%**
$ Preferred pays $5 on a $64 share, with $1.50 of issue costs. // 5 / 62.50 = **8%**
$ A dividend of $2.12 is due next year on a $53 share, growing 5%. // 4% + 5% = **9%**
## Blend them: WACC
F WACC = share of debt x after-tax cost + share of preferred x its cost + share of common x its cost
$ Market values: debt $30 million at 6%, preferred $10 million at 8%, common $60 million at 11.3%. Tax 25%. // 30% x 4.5% + 10% x 8% + 60% x 11.3% = 1.35 + 0.80 + 6.78 = **8.93%**
* Use **market** values for the weights, not book values.
* Use it for projects with **normal** risk. A riskier project needs a higher rate.
* **Beta** of 1 moves with the market. Above 1, more risk. It counts only market-wide risk, which spreading your money cannot remove.
## The best mix
| Amount of debt | What happens to WACC |
| A little more | Falls: debt is cheap, and interest is deductible |
| The **best** point | Lowest WACC, highest company value |
| Too much | Rises: lenders and owners both ask for more |
$ With tax only: value rises by tax rate x debt. $20 million of new debt at 25% adds **$5 million**, before any added risk
! Only **debt** gets the (1 - tax rate) step. Dividends are not deductible.

T funding | Debt, equity and loan covenants | bar-3 bar-1 | debt¦bond¦equity¦covenant¦lease¦borrow¦stock¦compensating¦loan | 1 | What each kind of money does to control, risk and the ratios.
## Compare
| | Debt | Common stock |
| Must you pay? | **Yes**, interest and principal | No |
| Deductible? | **Interest is** | Dividends are not |
| Control | Kept | Shared |
| Cost | Lower | Higher |
| Risk to the company | **Higher** | Lower |
* **Preferred stock** sits between: a set dividend, usually no vote, no tax saving.
* **Convertible** bonds pay less interest, since the holder may turn them into shares.
## Bonds
* Price falls when market rates **rise**. Long bonds with low coupons move most.
* **Secured** bonds have an asset behind them. A **debenture** has only the company's word.
* **Callable** helps the issuer. **Puttable** helps the investor.
$ $1,000 bond, 6% coupon, sells at $960. // Current yield = 60 / 960 = **6.25%**. Yield to maturity is higher still, since $40 is gained at the end
## A financing choice changes the ratios
Assets $500,000, liabilities $200,000, equity $300,000, income before interest and tax $90,000, interest $10,000. Raise $100,000.
| | Borrow at 8% | Sell stock |
| Debt to equity | 300 / 300 = **1.00** | 200 / 400 = **0.50** |
| Times interest earned | 90 / 18 = **5.0** | 90 / 10 = **9.0** |
* If a loan promise says "debt to equity no higher than 0.90", borrowing **breaks** it.
## Which gives the higher earnings per share?
$ Both plans raise $1,000,000. Now 100,000 shares, tax 25%. Debt at 8%, or 50,000 new shares. Income before interest and tax is $300,000. // Debt: (300,000 - 80,000) x 75% / 100,000 = **$1.65** // Stock: 300,000 x 75% / 150,000 = **$1.50** // The two are equal at $240,000. Below that, stock wins
## True cost of a bank loan
F Effective rate = interest paid / money you can use
$ $200,000 loan at 7%, 10% must stay on deposit. // 14,000 / 180,000 = **7.8%**
! Interest rates up means bond prices **down**. The coupon does not change.

T capbud | Capital budgeting: NPV, IRR and payback | bar-3 | NPV¦net present value¦payback¦IRR¦internal rate¦project¦depreciation¦after-tax¦machine¦equipment | 1 | Find the after-tax cash, bring it to today, and decide.
## The cash flows
| When | Include |
| **Start** | Price, shipping, setup, working capital, after-tax cash from the old asset |
| **Each year** | Cash savings x (1 - tax) + depreciation x tax rate |
| **End** | After-tax sale of the asset, working capital back |
* Leave out **sunk** costs and **interest** (it is in the discount rate already).
F After-tax cash from a sale = price - tax rate x (price - book value)
## A full project
$ Machine $150,000, 5 years, straight-line, no residual. Working capital $12,000. Savings $50,000 a year. Tax 25%, rate 8%. Annuity factor 3.993, year-5 factor 0.681. // Yearly = 50,000 x 75% + 30,000 x 25% = 37,500 + 7,500 = **$45,000** // Present value = 45,000 x 3.993 = 179,685, plus 12,000 x 0.681 = 8,172 // NPV = 187,857 - 162,000 = **+$25,857**: accept
## The methods
| Method | Rule | Good | Bad |
| **NPV** | Above 0 | Shows value added in dollars | Needs a rate |
| **IRR** | Above the hurdle rate | Easy to talk about | Can mislead on size and odd cash flows |
| **Payback** | Shorter | Simple, looks at risk | No time value, ignores later cash |
| **Discounted payback** | Shorter | Uses time value | Still ignores later cash |
| **Profitability index** | Above 1 | Ranks when money is short | Can favor small projects |
| **Accounting rate of return** | Above target | Uses the books | No time value, uses profit and not cash |
$ Payback = 162,000 / 45,000 = **3.6 years** // Index = 187,857 / 162,000 = **1.16**
* At the IRR, NPV is **zero**. If the needed rate is below the IRR, NPV is above zero.
* **Uneven cash**: add year by year until the cost is covered.
## Money is limited
$ $300,000 to spend. A costs 200,000, NPV 50,000. B costs 150,000, NPV 42,000. C costs 150,000, NPV 39,000. // B + C = 81,000, more than A alone at 50,000. Index: B 1.28, C 1.26, A 1.25. **B and C**
! Depreciation is not cash. Only its **tax saving** counts.

T valuing | Lease or buy, and putting a price on a business | bar-3 | leased¦lease¦stock will pay¦value¦dividend¦price-earnings¦option pricing¦Black-Scholes¦call option¦volatil¦growing | 1 | Compare ways to get an asset, and three ways to value a share.
## Make, lease or buy
Compare the **present value of after-tax costs**. The lowest wins.
| Buy | Lease |
| Price today | Rent x (1 - tax rate) each year |
| Less depreciation x tax rate each year | |
| Less after-tax resale value | |
$ Buy for $80,000, 4 years, no residual, tax 25%, factor 3.465. Tax saving 20,000 x 25% = 5,000 a year, worth 17,325. Net cost **$62,675** // Lease: $24,000 x 75% = 18,000 x 3.465 = **$62,370** // Lease, by $305: so close that service and flexibility decide
## Value a share or a company
| Method | Formula |
| **Steady dividend** | Dividend / required return |
| **Growing dividend** | **Next** dividend / (required return - growth) |
| **Discounted cash flow** | Present value of free cash flow + present value of the end value |
| **Market multiples** | Earnings x price-earnings of similar companies |
| **Assets** | Fair value of assets - liabilities |
$ Just paid $1.50, growing 4%, investors need 10%. // Next = 1.56. 1.56 / 0.06 = **$26**
$ Earnings $2.40 a share, peers trade at 15 times. // **$36**
* A small change in growth moves the price a lot. At 5% growth the first share is worth 1.575 / 0.05 = $31.50.
## Options
| | Right to | Worth using when market is |
| **Call** | Buy | **Above** the strike |
| **Put** | Sell | **Below** the strike |
* **Black-Scholes** uses: share price, strike price, time, risk-free rate, volatility, dividends. The **binomial** model uses a tree of up and down steps.
| Input rises | Call | Put |
| Share price | Up | Down |
| Strike price | Down | Up |
| Volatility | Up | Up |
| Risk-free rate | Up | Down |
! Use the **next** dividend. If the question gives the one just paid, grow it by one year first.

T workcap | Working capital: cash, customers, stock and suppliers | bar-3 bar-1 | discount¦economic order¦reorder¦safety stock¦net 40¦net 30¦lockbox¦carrying¦holding¦order costs¦compensating¦credit terms¦receivables to a finance¦90-day¦not taking | 1 | Free up cash without hurting the business.
## Cash
* **Speed up receipts**: lockbox, electronic payment, early-pay discounts.
* **Slow payments**: pay on the due date, use the full terms.
* **Float**: time between sending and clearing.
$ A lockbox saves 2 days on $75,000 of receipts a day, and money earns 6%. // 150,000 x 6% = $9,000 a year. If it costs $7,000: **worth it**
## Suppliers: take the discount?
F Yearly cost of skipping = discount % / (100% - discount %) x 365 / (full days - discount days)
$ 2/10, net 45. // 2 / 98 x 365 / 35 = **21.3%**. Borrow at 9% and take the discount
## Customers
Loosening credit raises sales, but also bad debts and money tied up.
$ New sales $300,000 at a 20% margin, 4% bad debts, $25,000 more in receivables at 10%. // 60,000 - 12,000 - 2,500 = **+$45,500**
* **Factoring**: sell receivables for cash now. **With recourse**, you still bear bad debts.
## Stock
F Order size = square root of (2 x yearly demand x cost per order / holding cost per unit)
F Reorder point = daily use x lead time + safety stock
$ Demand 9,000, order cost $80, holding cost $4. // Square root of 360,000 = **600 units**, 15 orders a year // 36 a day x 7 days + 50 safety = reorder at **302**
| Change | Order size |
| Demand or order cost up | Up |
| Holding cost up | **Down** |
* **Just in time**: little stock, many small deliveries. It needs reliable suppliers and good quality.
## How to fund it
| Style | Uses | Result |
| **Aggressive** | Short-term debt for long needs | Cheaper, riskier |
| **Conservative** | Long-term money for short needs | Safer, costlier |
! **Safety stock** changes the **reorder point**. It does not change the order size.

T erm | Enterprise risk management (COSO) | bar-3 | COSO¦ERM¦risk response¦appetite¦inherent¦residual¦insurance¦SWOT¦extreme heat¦governance | 1 | Five components, five responses, and how they fit a story.
## Why it exists
Risk and **strategy** belong together. The framework helps the board and managers create and protect value. It adds to the internal control framework and does not replace it.
## Five components, 20 principles
| Component | Principles | Sounds like |
| **Governance and culture** | 1-5 | The board oversees, people act on values |
| **Strategy and objective-setting** | 6-9 | Set risk **appetite**, compare strategies |
| **Performance** | 10-14 | Find, rate, rank and respond; see the **portfolio** |
| **Review and revision** | 15-17 | Something big changed. Improve |
| **Information, communication and reporting** | 18-20 | Use systems, tell people |
~ **"Goats Sure Prefer Round Ice"**: **G**overnance, **S**trategy, **P**erformance, **R**eview, **I**nformation.
## Words
| Word | Meaning |
| **Appetite** | How much risk we accept, broadly, to gain value |
| **Tolerance** | The range of results we accept for one goal |
| **Inherent** risk | Before any response |
| **Residual** risk | What is left after |
| **Portfolio view** | All risks together. Some cancel, some add up |
## Five responses
| Response | Example |
| **Accept** | Small theft in a shop |
| **Avoid** | Leave a country |
| **Pursue** | Take more risk for gain: launch fast |
| **Reduce** | Sprinklers, limits, training |
| **Share** | Insurance, hedging, joint venture |
$ A factory fire could cost $2,000,000, with a 3% chance: $60,000 expected. Sprinklers cost $12,000 a year and cut the chance to 1%. // Expected loss falls by 40,000 for 12,000: **reduce**
## Environmental, social and governance risks
Same steps. A drought can hit a drink maker's supply: rate it, choose a response, report it.
## SWOT
Strengths and weaknesses are **inside**. Opportunities and threats are **outside**.
! Risk **appetite** is set with strategy, before risks are rated. Insurance is **share**, not avoid.

T moneyrisk | Hedging interest, currency and price risk | bar-3 bar-5 | yen¦variable-rate¦swap¦hedge¦fear¦currency¦futures¦forward¦inflation¦rises | 1 | Name the direction of the danger, then pick the tool that gains when you lose.
## Match the tool
| Danger | Tool |
| Variable-rate debt, rates may **rise** | Swap to pay **fixed**, or buy a **cap** |
| Fixed-rate debt, rates may **fall** | Swap to pay **variable** |
| You **owe** foreign money later | **Buy** it forward, or buy a **call** |
| You will **receive** foreign money | **Sell** it forward, or buy a **put** |
| You will **buy** wheat | Buy futures |
| You will **sell** wheat | Sell futures |
| One customer is a large share of sales | Credit insurance, limits |
| Loans all fall due at once | Stagger the due dates |
## Forward or option?
| | Forward | Option |
| Cost now | None | A **premium** |
| If the rate moves your way | You miss the gain | You **keep** the gain |
| Must you go through with it? | **Yes** | No |
$ Owe 500,000 euros in 60 days. Forward $1.12, or a call at $1.12 for $6,000. // The euro goes to $1.08: forward pays **$560,000**. With the option you let it lapse: 540,000 + 6,000 = **$546,000** // The euro goes to $1.18: forward 560,000. Option 560,000 + 6,000 = **$566,000**, against 590,000 with no hedge
## A swap, in cash
$ Loan $4,000,000 at a variable rate. Swap: pay 5.5%, receive the variable rate. If it is 7%: loan interest 280,000, swap brings in 60,000. Net **$220,000** = 5.5%, whatever happens
## Kinds of currency risk
| Kind | Meaning |
| **Transaction** | A bill in foreign money changes in value |
| **Translation** | A foreign unit's statements change in dollars |
| **Economic** | Your prices become less competitive |
* **Without contracts**: borrow in the currency you earn, match receipts with payments, or bill in dollars.
* **Netting**: units of one group cancel what they owe each other and hedge only the rest.
## Interest rates in general
F Nominal rate = real rate + expected inflation, roughly
* Longer loans, weaker borrowers and assets that are hard to sell all carry higher rates.
! A hedge removes **bad** surprises. A forward removes the **good** ones too.

T econ | Economics that moves a business | bar-3 | elastic¦demand¦supply¦real price¦price index¦inflation¦opportunity¦equilibrium¦nominal | 1 | Demand, supply, elasticity, inflation and the cycle.
## Demand and supply
| Shifts **demand** | Shifts **supply** |
| Income, tastes, number of buyers | Cost of inputs, technology |
| Price of a **substitute** or **complement** | Taxes, subsidies, number of sellers |
| Expected future price | Expected future price |
* What each shift does:
| Change | Price | Quantity |
| Demand up | Up | Up |
| Demand down | Down | Down |
| Supply up | Down | Up |
| Supply down | **Up** | Down |
* The good's **own** price moves you **along** the curve. It never shifts it.
* A **price ceiling** below balance makes a shortage. A **floor** above balance makes a surplus.
## Elasticity
F Price elasticity = % change in quantity / % change in price
| Result (no sign) | Name | Raise the price and sales dollars... |
| Above 1 | **Elastic** | Fall |
| 1 | Unit | Stay |
| Below 1 | **Inelastic** | Rise |
$ Price up 5%, quantity down 12%. // 2.4: elastic. $100,000 x 1.05 x 0.88 = **$92,400**
* **Cross** elasticity: above 0 are **substitutes**, below 0 are **complements**.
* **Income** elasticity: above 0 is a **normal** good, below 0 an **inferior** one.
## Inflation
F Real price = nominal price / price index x 100
$ Pay rose from $30 to $33 an hour while the index went from 100 to 115. // 33 / 1.15 = **$28.70** in old money: a real cut
* Surprise inflation helps people who **owe** fixed amounts. It hurts lenders and those who hold cash.
* **Demand-pull**: too much spending. **Cost-push**: dearer inputs.
## The cycle and policy
Peak, recession, trough, recovery. **Leading** signs: building permits, share prices. **Lagging**: length of unemployment.
| To fight | Government | Central bank |
| Recession | Spend more, tax less | Cut rates |
| Inflation | Spend less, tax more | Raise rates |
* A stronger dollar makes imports cheaper and exports harder to sell.
## Opportunity cost
The profit from the **best** choice you gave up, not the sum of all of them.
! If demand is **elastic**, cutting the price **raises** sales dollars. It may still cut profit.
`);
