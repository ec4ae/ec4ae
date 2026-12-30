/* BAR practice questions, set 1: business analysis. Every wrong answer says why it is wrong */
COURSE.add('BAR',String.raw`
#+ bar-1
? Current assets are $90,000 and current liabilities are $120,000. The company uses $30,000 of cash to pay a supplier. What happens to the current ratio?
+ It falls from 0.75 to 0.67
- It rises from 0.75 to 0.80 :: An equal cut raises the ratio only when it starts above 1.
- It stays at 0.75 :: Both parts fall by the same amount, not by the same percentage.
- It rises to 1.00 :: That would need the liabilities to fall more than the assets.
= Before: 90 / 120 = 0.75. After: 60 / 90 = 0.67. Below 1, an equal cut pushes the ratio further down.

? Year sales are $1,825,000 and cost of goods sold is $1,095,000. Receivables were $180,000 at the start and $200,000 at the end. Under the AICPA formula, what are days in receivables?
+ 40 days
- 38 days :: This uses average receivables. The days formula uses the ending balance.
- 36 days :: This uses opening receivables.
- 66.7 days :: This divides by cost of goods sold. Receivables go with sales.
= Sales a day = 1,825,000 / 365 = 5,000. 200,000 / 5,000 = 40 days.

? Cost of goods sold is $900,000. Inventory was $100,000 at the start and $140,000 at the end. What is inventory turnover?
+ 7.5 times
- 6.4 times :: This divides by ending inventory. Turnover uses the average.
- 9.0 times :: This divides by opening inventory.
- 0.13 times :: The ratio is upside down.
= Average inventory = 120,000. 900,000 / 120,000 = 7.5.

? A company's cash conversion cycle fell from 60 to 45 days. Days in receivables and inventory did not change. What happened?
+ It took 15 days longer to pay suppliers
- It paid suppliers 15 days sooner :: Paying sooner makes the cycle longer.
- It sold stock 15 days faster :: Days in inventory did not change.
- It collected from customers faster :: Days in receivables did not change.
= The cycle = inventory days + receivable days - payable days. Only a rise in payable days is left. Ask whether this is good planning or a cash shortage.

? Profit margin is 4%, asset turnover is 2.5 and the equity multiplier is 1.8. What is return on equity?
+ 18.0%
- 10.0% :: This is return on assets. It leaves out the equity multiplier.
- 7.2% :: This leaves out asset turnover.
- 8.3% :: The three numbers are multiplied, not added.
= 4% x 2.5 x 1.8 = 18%. This is the DuPont formula.

? Net income is $126,000, income tax $42,000 and interest expense $32,000. What is times interest earned?
+ 6.25 times
- 3.94 times :: This uses net income. Add back tax and interest first.
- 5.25 times :: This leaves interest out of the top number.
- 4.94 times :: This leaves out the tax.
= Income before interest and tax = 126 + 42 + 32 = 200. 200 / 32 = 6.25.

? Two companies have the same return on assets. Company X has a return on equity twice as high as Company Y. What explains it?
+ X uses more debt
- X has higher prices :: A higher margin would raise return on assets too.
- X turns its assets faster :: That would also raise return on assets.
- X has more equity :: More equity lowers return on equity.
= Return on equity = return on assets x equity multiplier. If return on assets is equal, the difference is the multiplier: more borrowed money.

? A share sells for $54 and earns $3.60. The yearly dividend is $0.90. Which is right?
+ Price-earnings is 15 and payout is 25%
- Price-earnings is 60 and payout is 25% :: 60 is price divided by the dividend.
- Price-earnings is 15 and payout is 1.7% :: 1.7% is the dividend yield.
- Price-earnings is 0.07 and payout is 25% :: The ratio is upside down.
= 54 / 3.60 = 15. 0.90 / 3.60 = 25%. The yield is 0.90 / 54 = 1.7%.

? A division has operating income of $240,000 and assets of $1,500,000. The company requires 11%. What is residual income?
+ $75,000
- $165,000 :: This is the required return itself.
- $213,600 :: The 11% applies to assets, not to income.
- $240,000 :: The charge for using assets was not taken off.
= 240,000 - 11% x 1,500,000 = 240,000 - 165,000 = 75,000.

? In a common-size income statement, office cost is 14%. What does it mean?
+ Office cost is 14% of sales
- Office cost rose 14% :: That is horizontal analysis, a change over time.
- Office cost is 14% of total assets :: Total assets are the base for the balance sheet.
- Office cost is 14% of net income :: The base is sales, the top line.
= On a common-size income statement, every line is shown as a percentage of net sales.

? Which chart is best to see whether advertising and sales move together over 36 months?
+ A scatter plot
- A pie chart :: It shows parts of one total.
- A histogram :: It shows the spread of one number.
- A waterfall chart :: It shows steps from one total to another.
= A scatter plot puts one number on each axis, so a pattern between two numbers is easy to see.

? An analyst builds a model that suggests the price to charge for each room each night. Which type of analytics is it?
+ Prescriptive
- Descriptive :: This only tells what happened.
- Diagnostic :: This explains why something happened.
- Predictive :: This says what is likely. The model here goes on to say what to do.
= Prescriptive analytics recommends an action.

? Total sales rose 1%. By channel, stores fell 18% and online sales rose 40%. What does this show about looking at one total?
+ A total can hide opposite trends in its parts
- The total must be wrong :: Opposite moves can cancel out in a correct total.
- Store sales caused the online growth :: Nothing here proves a cause.
- Only the total matters to managers :: They need the parts to act on store sales.
= Cutting data by an attribute, such as channel or region, shows what the total hides.

? Before comparing a company's inventory turnover with a rival's, which difference must be adjusted first?
+ One uses LIFO and the other FIFO
- The rival has a different logo and brand colors :: This has no effect on the numbers.
- The rival has a different auditor :: The auditor does not change the method used.
- The rival is listed on another exchange :: This does not change inventory cost.
= LIFO and FIFO give different inventory and cost of goods sold, so the ratios are not alike until adjusted.

? Net income is $310,000, interest $40,000, tax $90,000, depreciation $75,000 and amortization $25,000. What is EBITDA?
+ $540,000
- $440,000 :: This leaves out depreciation and amortization.
- $410,000 :: This leaves out interest and tax.
- $515,000 :: This leaves out amortization.
= 310 + 40 + 90 + 75 + 25 = 540.

? A public company's press release shows adjusted earnings in large type in the headline, and GAAP net income only in a small table at the end. What is the main problem?
+ The GAAP number must have equal or greater prominence
- Adjusted earnings may never be shown :: They may, with the closest GAAP number and a reconciliation.
- The release must be audited :: Press releases are not audited.
- Only cash flow measures may be adjusted :: Earnings measures may be adjusted too.
= The closest GAAP measure must be shown at least as clearly as the non-GAAP one.

? A bakery spends more on staff training and less on refunds to customers. In cost of quality terms, what changed?
+ Prevention cost rose and external failure cost fell
- Appraisal cost rose and internal failure cost fell :: Training is not inspection, and refunds happen after the sale.
- Prevention cost rose and internal failure cost fell :: Refunds are paid after the customer has the goods, so they are external.
- External failure cost rose and appraisal cost fell :: Refunds fell. That cuts external failure.
= Training stops errors before they happen. Refunds are the price of errors that the customer found.

? Which of these is a leading measure of next year's profit?
+ The number of customer complaints this month
- Last year's return on equity :: It reports the past.
- This year's net income :: It is the result, a lagging measure.
- Dividends paid last quarter :: They follow past profit.
= Complaints move before sales are lost, so they give an early warning. Financial results lag.

? Budget: 2,000 units, 60% basic at a $10 margin and 40% premium at a $25 margin. Actual: 2,200 units in total. What is the volume effect on profit?
+ $3,200 favorable
- $2,000 favorable :: This uses the margin of the basic product only.
- $5,000 favorable :: This uses the margin of the premium product only.
- $3,500 favorable :: This uses a simple average of the two margins, not the budget mix.
= Budget average margin = 60% x 10 + 40% x 25 = 16. 200 more units x 16 = 3,200.

? Expected market is 80,000 units and share 5%. The actual market is 100,000 units and the company sold 4,500. The average margin is $20. What is the market share effect?
+ $10,000 unfavorable
- $10,000 favorable :: Share fell from 5% to 4.5%, which hurts.
- $20,000 favorable :: This is the market size effect: 20,000 x 5% x 20.
- $8,000 unfavorable :: This uses the expected market. The share effect uses the actual one.
= Actual share = 4.5%. -0.5% x 100,000 x 20 = -10,000.

? Expected unit sales are 9,000 in April and 10,000 in May. Closing stock should be 20% of next month's sales. How many units must be made in April?
+ 9,200
- 9,000 :: This ignores the change in stock.
- 8,800 :: Opening stock is taken off and closing stock is added, not the reverse.
- 11,000 :: Opening stock of 1,800 was not taken off.
= 9,000 + 20% x 10,000 - 20% x 9,000 = 9,000 + 2,000 - 1,800 = 9,200.

? Credit sales are $150,000 in June and $180,000 in July. 70% is collected in the month of sale and 28% in the next month. What is collected in July?
+ $168,000
- $126,000 :: This leaves out the June sales collected in July.
- $176,400 :: This takes 98% of July sales. Part of it comes in August.
- $42,000 :: This leaves out the July sales collected in July.
= 70% x 180,000 + 28% x 150,000 = 126,000 + 42,000 = 168,000.

? A budget must be built from nothing each year, and every cost must be justified. Which kind is it?
+ Zero-based
- Incremental :: It starts from last year's numbers.
- Rolling :: It always looks a set number of months ahead.
- Flexible :: It adjusts to the real level of activity.
= Zero-based budgeting takes no past cost for granted.

? Which item does NOT belong in a cash budget?
+ Depreciation
- Purchase of a delivery van :: Cash is paid, so it belongs.
- Dividends to be paid :: Cash is paid, so it belongs.
- Repayment of a bank loan :: Cash is paid, so it belongs.
= Depreciation uses no cash. It appears in the planned income statement only.

? A regression gives: monthly cost = $12,400 + $3.10 x miles, with an R-squared of 0.94. The data runs from 8,000 to 20,000 miles. Which use is weakest?
+ Predicting cost at 60,000 miles
- Predicting cost at 15,000 miles :: This is inside the range of the data.
- Saying miles explain 94% of the movement in cost :: This is what R-squared means.
- Using $3.10 as the variable cost of a mile :: This is the slope.
= 60,000 is far outside the range. The fixed cost and the rate may both change there.

? Two possible cost drivers were tested. Driver A: R-squared 0.86, p-value 0.02. Driver B: R-squared 0.41, p-value 0.30. Which should be used?
+ A, since it explains more and is unlikely to be chance
- B, since its p-value is higher :: A high p-value means the link may be luck.
- B, since a low R-squared means less error :: A low R-squared means more is left unexplained.
- Neither, since both are below 1.0 :: A value of 1.0 is a perfect fit, which is not needed.
= Look for a high R-squared and a p-value under 0.05.

? Units sold matched the budget in total, at budget prices and unit costs. Premium units were 100 over plan and basic units 100 under. Premium earns $40 and basic $15. What is the sales mix effect on profit?
+ $2,500 favorable
- $4,000 favorable :: This leaves out the margin lost on basic units.
- $0, since total units matched :: The products do not earn the same margin.
- $2,500 unfavorable :: More of the high-margin product was sold.
= 100 x 40 - 100 x 15 = 2,500. Volume had no effect, since total units were on plan.

? A company cut its price from $40 to $37 and sold 12,000 units. The budget was 10,000 units with a $15 margin. What is the total of the price and volume effects?
+ $6,000 unfavorable
- $36,000 unfavorable :: This is the price effect alone.
- $30,000 favorable :: This is the volume effect alone.
- $0 :: The extra units did not fully cover the lower price.
= Price: -3 x 12,000 = -36,000. Volume: 2,000 x 15 = +30,000.

? Why is a budget margin, not the actual margin, used for the sales volume effect?
+ To keep price changes out of the volume effect
- To make every variance favorable :: The margin used has no such aim.
- To follow a rule of the SEC :: These are internal measures with no SEC rule.
- To include fixed costs :: Margin leaves fixed costs out.
= Each effect should measure one cause. Price changes are measured in the price effect.

? A manager changes only the interest rate in a model to see how profit reacts. What is this called?
+ Sensitivity analysis
- Scenario analysis :: This changes several inputs together.
- Simulation :: This runs many random cases.
- Regression :: This finds a link in past data.
= Sensitivity analysis moves one input at a time to find which matters most.

? A new product has a 30% chance of earning $400,000, a 50% chance of $100,000 and a 20% chance of losing $150,000. What is the expected value of the forecast?
+ $140,000
- $116,667 :: This is a simple average that ignores the chances.
- $170,000 :: This leaves out the possible loss.
- $200,000 :: This adds the loss rather than taking it off.
= 120,000 + 50,000 - 30,000 = 140,000.

? A correlation of -0.9 between price and units sold tells an analyst that:
+ units tend to fall when price rises, and the link is strong
- there is almost no link :: Close to -1 is strong. Close to 0 is weak.
- price explains 90% of the movement in units :: That is R-squared, which is 0.81 here.
- a higher price causes more sales :: The sign is negative, and correlation does not prove cause.
= The sign gives direction and the size gives strength.

#+ bar-2
? A machine's cost was $29,000 at 2,000 hours, $47,000 at 5,000 hours and $44,000 at 5,200 hours. Which two points does the high-low method use?
+ 2,000 hours and 5,200 hours
- 2,000 hours and 5,000 hours :: 5,000 has the highest cost, but not the highest activity.
- 5,000 hours and 5,200 hours :: The lowest activity is needed too.
- All three hours :: High-low uses only two points. Regression uses all.
= Choose by activity, not by cost. The result can be weak if one point is unusual.

? Opening work in process is $35,000, material used $120,000, direct labor $80,000, overhead applied $100,000 and closing work in process $45,000. What is cost of goods manufactured?
+ $290,000
- $310,000 :: Opening work is added and closing work taken off, not the reverse.
- $300,000 :: This ignores work in process.
- $335,000 :: Closing work in process was not taken off.
= 120 + 80 + 100 + 35 - 45 = 290.

? Budgeted overhead is $600,000 for 50,000 machine hours. Actual overhead was $590,000 and actual hours 48,000. What is the result?
+ Underapplied by $14,000
- Overapplied by $10,000 :: This compares actual with budget, not with applied.
- Underapplied by $24,000 :: This compares applied with budget.
- Overapplied by $14,000 :: Applied is less than actual, so it is underapplied.
= Rate $12. Applied = 48,000 x 12 = 576,000. Actual 590,000 is 14,000 more.

? What are conversion costs?
+ Direct labor and factory overhead
- Direct material and direct labor :: These are prime costs.
- Direct material and factory overhead :: Material is what gets converted, not a conversion cost.
- Factory overhead and selling costs :: Selling cost is a period cost.
= Conversion cost is what it takes to turn material into finished goods.

? Opening work in process: 1,500 units, 60% converted. Finished: 12,000. Closing: 2,000 units, 25% converted. What are FIFO equivalent units for conversion?
+ 11,600
- 12,500 :: This is the weighted average answer.
- 11,900 :: This takes off the 40% still to do. FIFO takes off the 60% already done.
- 13,100 :: Closing units count only for the 25% that is done.
= Weighted average = 12,000 + 500 = 12,500. Less 1,500 x 60% = 900. FIFO = 11,600.

? Material is added at the start and conversion evenly. Closing work in process has 800 units, 30% converted. Material costs $5 and conversion $10 per equivalent unit. What is closing work in process?
+ $6,400
- $3,600 :: This treats material as 30% done. It was all added at the start.
- $12,000 :: This treats conversion as fully done.
- $4,000 :: This leaves out conversion.
= Material 800 x 5 = 4,000. Conversion 800 x 30% x 10 = 2,400.

? When do weighted average and FIFO give the same cost per equivalent unit in process costing?
+ When there is no opening work in process
- When there is no closing work in process :: Opening units can still carry last month's cost.
- When all material is added at the end :: The methods differ on opening units, not on when material goes in.
- When there is abnormal spoilage :: Spoilage does not remove the difference.
= FIFO differs only by taking out the work and cost in opening units. With none, nothing is taken out.

? A department expects 2% normal spoilage. This month an operator error ruined 400 extra units that cost $18 each. How is the $7,200 recorded?
+ As a loss of the period
- As part of the cost of good units :: Only normal spoilage goes there.
- As part of closing work in process :: The units are ruined and are not in process.
- As a reduction of sales :: Nothing was sold.
= Spoilage beyond the normal level is abnormal. It is a loss.

? Inspection costs $150,000 for 1,000 inspections. Assembly overhead costs $450,000 for 30,000 labor hours. Product K needs 60 inspections and 900 labor hours for 500 units. What is overhead per unit of K under activity-based costing?
+ $45
- $36 :: This spreads all 600,000 on labor hours: 20 x 900 / 500.
- $18 :: This leaves out assembly overhead.
- $27 :: This leaves out inspection.
= 60 x 150 = 9,000. 900 x 15 = 13,500. 22,500 / 500 = 45.

? A joint process costs $200,000. Product M sells for $180,000 after $30,000 of further work. Product N sells for $120,000 after $20,000 of further work. By net realizable value, how much joint cost goes to M?
+ $120,000
- $100,000 :: This splits the cost equally.
- $144,000 :: This compares M's sales with the net value of both.
- $180,000 :: This is M's sales value, not a share of the cost.
= Net values: M 150,000 and N 100,000. 200,000 x 150 / 250 = 120,000.

? A product can be sold at split-off for $8 or processed for $3 more and sold for $12. Its share of joint cost is $6. What should the company do?
+ Process further, for $1 more a unit
- Sell at split-off, since total cost is $9 :: The joint cost is sunk and does not matter for this choice.
- Sell at split-off, to save $3 :: Extra revenue is $4, which is more than $3.
- Process further, for $4 more a unit :: The extra cost of $3 must be taken off.
= Compare extra revenue (12 - 8 = 4) with extra cost (3).

? A company made 6,000 units and sold 7,000. Fixed factory overhead is $9 a unit. How does absorption income compare with variable costing income?
+ It is $9,000 lower
- It is $9,000 higher :: That would be so if stock had gone up.
- They are the same :: That needs production equal to sales.
- It is $54,000 lower :: Only the change in stock matters, not all units made.
= Stock fell by 1,000 units, so 9,000 of old fixed overhead came out of inventory into cost under absorption costing.

? Which cost is treated differently under absorption and variable costing?
+ Rent of the factory
- Sales commissions :: This is a period cost under both.
- Direct labor :: This is a product cost under both.
- Office salaries :: This is a period cost under both.
= Only fixed factory overhead differs. Absorption puts it in inventory. Variable costing expenses it.

? A plant manager is paid on absorption income. Sales are flat. What could the manager do to raise the bonus without helping the company?
+ Make more units than can be sold
- Cut waste of material :: This raises profit and helps the company.
- Raise the quality of the goods :: This does not lift this year's profit by itself, and it helps.
- Lower stock levels :: This cuts absorption income.
= Extra production moves fixed overhead into inventory, so profit looks better this year.

? The contribution margin ratio is 35% and fixed costs are $420,000. What are break-even sales in dollars?
+ $1,200,000
- $147,000 :: This multiplies by the ratio. Divide.
- $646,154 :: This divides by 65%, the variable cost ratio.
- $1,620,000 :: Fixed costs were added again after the division.
= 420,000 / 0.35 = 1,200,000.

? Contribution margin is $25 a unit, fixed costs are $310,000 and the tax rate is 20%. How many units give $72,000 of after-tax profit?
+ 16,000
- 15,280 :: This adds the after-tax profit without grossing it up.
- 12,400 :: This is break-even.
- 14,704 :: This multiplies by 80%. Divide by 80%.
= 72,000 / 0.80 = 90,000 before tax. (310,000 + 90,000) / 25 = 16,000.

? Contribution margin is $500,000 and operating income is $125,000. Sales rise 8%. By how much does operating income rise?
+ 32%
- 8% :: Fixed costs do not rise, so profit moves more than sales.
- 2% :: Leverage multiplies the change. It does not divide it.
- 4% :: 4 is the degree of leverage, not the change.
= Leverage = 500 / 125 = 4. 8% x 4 = 32%.

? Which change lowers the break-even point?
+ A higher selling price
- A higher fixed cost :: This raises it.
- A higher variable cost per unit :: This cuts the margin and raises it.
- More units sold :: Units sold do not change where break-even is.
= A higher price gives more margin per unit, so fewer units pay for the fixed costs.

? The standard is 4 kilos at $6 a unit. 2,500 units were made with 10,400 kilos that cost $59,280. What is the material price variance?
+ $3,120 favorable
- $3,120 unfavorable :: The price paid is $5.70, below standard, so it is favorable.
- $3,000 favorable :: This uses the standard quantity. Price variance uses the actual.
- $2,400 unfavorable :: This is the usage variance.
= Actual price = 59,280 / 10,400 = 5.70. (5.70 - 6.00) x 10,400 = -3,120.

? Material price variance is favorable, and material usage and labor efficiency are both unfavorable. What is the most likely story?
+ The buyer got cheap material of poor quality
- Workers were given a pay rise :: That affects the labor rate.
- The plant ran above its normal capacity :: That affects the fixed overhead volume variance.
- Sales were lower than planned :: These variances are based on actual output, so sales do not matter.
= Poor material creates waste and slows work. Look at variances together, not one at a time.

? Standard labor is 1.5 hours a unit at $30. For 4,000 units, 6,300 hours were worked and $185,850 was paid. What is the labor rate variance?
+ $3,150 favorable
- $9,000 unfavorable :: This is the efficiency variance: 300 hours x 30.
- $5,850 unfavorable :: This is the total labor variance.
- $3,000 favorable :: This uses standard hours. The rate variance uses actual hours.
= Standard rate for actual hours = 6,300 x 30 = 189,000. Paid 185,850, so 3,150 favorable.

? Budgeted fixed overhead is $240,000 for 40,000 standard hours. Output this year allowed 37,000 standard hours. What is the volume variance?
+ $18,000 unfavorable
- $18,000 favorable :: The plant was used less than planned.
- Zero, since fixed cost does not change :: The cost is the same, but less of it was applied to units.
- $6,000 unfavorable :: The gap of 3,000 hours must be multiplied by the $6 rate.
= Rate = 6. Applied = 37,000 x 6 = 222,000. 240,000 - 222,000 = 18,000 not covered.

? Planned output was 5,000 units with variable cost of $100,000 and fixed cost of $60,000. Actual output was 5,500 units at a total cost of $168,000. What is the flexible budget variance?
+ $2,000 favorable
- $8,000 unfavorable :: This compares with the static budget for 5,000 units.
- $8,000 favorable :: This uses fixed cost as if it moved with output: 176,000 - 168,000.
- $2,000 unfavorable :: Actual cost is below the flexible budget.
= Flexible budget = 5,500 x 20 + 60,000 = 170,000. Actual is 2,000 less.

? A division makes a part for $14 variable cost and sells it outside for $23. It is at full capacity. What is the lowest transfer price it should accept from another division?
+ $23
- $14 :: This is right only with spare capacity.
- $9 :: This is the margin alone.
- $37 :: This adds the full market price to the variable cost.
= Variable cost 14 + margin lost on outside sales 9 = 23.

? The manager of a shop can choose prices and staff but not the size of the store or equipment. How should the shop be judged?
+ As a profit center
- As an investment center :: The manager does not control the assets.
- As a cost center :: The manager controls revenue too.
- As a revenue center :: The manager controls costs too.
= Judge managers on what they control: here, both revenue and cost.

? A plant at full capacity sells 20,000 units at $50. Variable cost is $30. A one-time order asks for 2,000 units at $44. What is the effect on profit of accepting?
+ $12,000 lower
- $28,000 higher :: This is right only with idle capacity. Here regular sales are lost.
- $88,000 higher :: This counts revenue and ignores cost and lost sales.
- $40,000 lower :: This counts the lost margin and ignores the margin on the order.
= Order margin 2,000 x 14 = 28,000. Lost margin 2,000 x 20 = 40,000.

? A product shows a loss of $15,000: contribution margin $85,000 less fixed costs of $100,000. If it is dropped, $60,000 of the fixed costs remain. What happens to company profit?
+ It falls by $45,000
- It rises by $15,000 :: This believes that all fixed costs go away.
- It rises by $40,000 :: This counts the saving and forgets the lost margin.
- It falls by $85,000 :: This forgets that 40,000 of fixed cost is saved.
= Lose 85,000 of margin and save 40,000: 45,000 worse.

? Product A earns a $36 margin and uses 4 machine hours. Product B earns $20 and uses 2. Machine hours are scarce and demand is strong for both. What should be made first?
+ B, with $10 an hour
- A, with $36 a unit :: Rank by margin per scarce hour, not per unit.
- A, with $9 an hour :: B earns more for each hour.
- Equal amounts of both :: This wastes hours on the weaker product.
= A: 36 / 4 = 9. B: 20 / 2 = 10.

? A company paid $70,000 for a market study last year. It is now deciding whether to launch the product. How should the $70,000 be treated?
+ Ignore it, as a sunk cost
- Add it to the project's cost :: It is spent whether or not the product is launched.
- Spread it over the product's life :: This does not make it relevant.
- Include only its tax effect :: The deduction does not depend on this choice either.
= Only future amounts that differ between the choices matter.

? What costing method fits a law firm that bills each client for time and expenses?
+ Job order costing
- Process costing :: That is for large runs of identical units.
- Joint product costing :: No single process gives several products here.
- Standard process costing :: Each client's work is different.
= Each client case differs, so costs are gathered for each job.

? A by-product brings in $4,000 after $1,000 of selling cost. The joint process cost $90,000. How is the by-product usually handled?
+ The joint cost to share is cut by $3,000
- It takes a full share of the joint cost :: By-products have small value and get no share.
- It is ignored until year-end :: The net proceeds are used when known.
- $4,000 is added to the joint cost :: Proceeds lower the cost.
= Net proceeds 4,000 - 1,000 = 3,000 are taken off the joint cost of the main products.

? Which is a batch-level cost in activity-based costing?
+ Setting up a machine for each run
- Direct material :: This rises with each unit.
- The factory manager's salary :: This supports the whole facility.
- Designing a new product :: This is a product-level cost.
= A setup is needed once for each run, whatever the number of units in it.

? A company moves from one overhead rate to activity-based costing. Total overhead does not change. What does change?
+ How much overhead each product gets
- Total company profit, if all units are sold :: The same total cost is expensed.
- The amount of direct labor :: Tracing direct costs is not affected.
- Variable selling cost per unit :: Only the sharing of overhead changes.
= Activity-based costing shares the same cost pool in a fairer way.

? Production was equal to sales, and unit costs did not change. How do absorption and variable costing incomes compare?
+ They are equal
- Absorption is higher :: That needs inventory to rise.
- Variable is higher :: That needs inventory to fall.
- It depends on the selling price :: Price affects both in the same way.
= With no change in inventory, all fixed overhead of the year is expensed under both.

? Units cost $40 of material and labor, $8 of variable overhead and $12 of fixed overhead. 5,000 units are made and 4,200 sold. What is closing inventory under variable costing?
+ $38,400
- $48,000 :: This is absorption costing. It includes fixed overhead.
- $32,000 :: Variable overhead is a product cost too.
- $201,600 :: This is the cost of units sold.
= 800 units are left, at variable factory cost: 800 x (40 + 8) = 38,400.

? Actual sales are $900,000 and break-even sales are $675,000. What is the margin of safety ratio?
+ 25%
- 33% :: This divides by break-even sales.
- 75% :: This is break-even as a share of sales.
- $225,000 :: This is the amount, not the ratio.
= (900 - 675) / 900 = 25%. Sales could drop by a quarter before a loss.

? A company sells products P and Q in a ratio of 4 to 1. Contribution margins are $5 and $20. Fixed costs are $160,000. How many units of P are sold at break-even?
+ 16,000
- 4,000 :: This is the number of baskets, and also of units of Q.
- 32,000 :: This ignores the margin that Q brings.
- 20,000 :: This is P and Q together.
= One basket gives 4 x 5 + 20 = 40. 160,000 / 40 = 4,000 baskets, with 4 P in each.

? A company replaces hourly workers with machines. Variable cost per unit falls and fixed cost rises. What happens to operating leverage?
+ It rises, so profit swings more with sales
- It falls, so profit is steadier :: Higher fixed cost makes profit less steady.
- It does not change :: The mix of fixed and variable cost sets leverage.
- It falls, since break-even is lower :: More fixed cost usually raises break-even.
= A larger contribution margin over the same income means higher leverage.

#+ bar-3
? A share pays a dividend of $3.00 next year and sells for $50. Growth is 5%. New shares cost $2 each to issue. What is the cost of new common stock?
+ 11.25%
- 11.00% :: This ignores the issue cost.
- 6.25% :: This leaves out growth.
- 11.56% :: The dividend given is already next year's. It must not be grown again.
= 3.00 / 48 = 6.25%, plus 5% growth = 11.25%.

? Market values are: debt $40 million, common stock $60 million. Pretax debt costs 7%, stock 12%, and tax is 25%. What is WACC?
+ 9.3%
- 10.0% :: This leaves out the tax saving on interest.
- 9.5% :: This is a simple average of 7% and 12%.
- 7.5% :: This applies the tax saving to stock too.
= 40% x 5.25% + 60% x 12% = 2.1 + 7.2 = 9.3%.

? A company's WACC is 9%. It is looking at a project far riskier than its usual business. What rate should it use?
+ A rate above 9%
- 9% for every project :: WACC fits projects with the company's average risk.
- The after-tax cost of the loan taken for it :: The project uses the whole company's capacity to borrow, not one loan.
- The risk-free rate :: The project is not free of risk.
= Match the rate to the risk of the project. With 9%, risky projects look better than they are.

? A 10-year bond and a 2-year bond both pay a 5% coupon. Market rates rise by 1%. What happens?
+ Both prices fall, and the 10-year bond falls more
- Both prices rise, and the 10-year bond rises more :: Prices move against rates.
- Only the 2-year bond falls :: Both pay less than the market now offers.
- Neither moves, since the coupons are fixed :: Fixed coupons are why the price must move.
= Longer bonds are locked in at the old rate for more years, so they are more sensitive.

? A loan agreement requires times interest earned of at least 4.0. Income before interest and tax is $360,000 and interest is $70,000. How much more interest can the company take on?
+ $20,000
- $90,000 :: This is the total interest allowed, not the extra.
- $290,000 :: This is income before tax now.
- $0, since the ratio is already broken :: 360 / 70 = 5.1, which passes.
= Highest interest = 360,000 / 4 = 90,000. It has 70,000 now.

? A company borrows $500,000 at 6% and must keep $50,000 in an account that pays nothing. What is the effective rate?
+ 6.67%
- 6.00% :: The company cannot use all of the money.
- 5.45% :: This divides by 550,000. The usable amount is smaller, not larger.
- 10.00% :: This is the share kept on deposit.
= Interest 30,000 / usable 450,000 = 6.67%.

? A project costs $240,000 and brings in after-tax cash of $70,000, $90,000, $100,000 and $60,000 in four years. What is the payback period?
+ 2.8 years
- 3.0 years :: This divides the cost by the average yearly cash. With uneven cash, add year by year.
- 2.4 years :: 80,000 is still needed after Year 2, not 40,000.
- 3.2 years :: After Year 3 the total is 260,000, which already covers the cost.
= After 2 years 160,000. 80,000 more is needed, and Year 3 gives 100,000: 0.8 of a year.

? A new machine costs $90,000 plus $6,000 for delivery and setup. It needs $10,000 more inventory. The old machine is sold for $15,000, with a book value of $11,000. Tax is 25%. What is the net cash paid at the start?
+ $92,000
- $91,000 :: The tax of $1,000 on the gain was left out.
- $106,000 :: The cash from the old machine was left out.
- $82,000 :: The inventory was left out.
= 90 + 6 + 10 = 106. Old machine: 15,000 - 25% x 4,000 = 14,000. 106,000 - 14,000 = 92,000.

? A project has an internal rate of return of 13%. The company needs 10%. What is true?
+ Net present value at 10% is above zero
- Net present value at 10% is zero :: It is zero at 13%.
- Net present value at 13% is above zero :: At the internal rate of return it is exactly zero.
- The project should be refused :: It earns more than is needed.
= The internal rate of return is the rate where net present value is zero. At a lower rate, value is positive.

? Cash savings before tax are $64,000 a year and depreciation is $24,000. Tax is 25%. A manager works out yearly cash as $30,000. What was the mistake?
+ Depreciation was not added back
- Tax was left out :: 64,000 - 24,000 = 40,000, and 40,000 x 75% = 30,000, so tax is there.
- Interest was taken off :: Nothing in the numbers shows interest.
- Nothing: $30,000 is right :: That is profit after tax. Cash is 54,000.
= Profit after tax = 30,000. Depreciation is not paid in cash, so add 24,000. Cash = 54,000.

? A company has $500,000 to invest. Project X costs $500,000 with an NPV of $90,000. Y costs $300,000 with $62,000. Z costs $200,000 with $40,000. What is best?
+ Y and Z together
- X alone, for the highest NPV :: Y and Z together give 102,000.
- Y alone, for the highest index :: This leaves 200,000 idle.
- X and Y together :: They cost 800,000, more than is available.
= With limited money, choose the group with the highest total NPV: 62 + 40 = 102.

? A truck can be leased for $15,000 a year for 5 years, paid at year-end. Tax is 20% and the annuity factor is 4.10. Buying has a net present cost of $50,500. Which is cheaper?
+ Leasing, by $1,300
- Buying, by $11,000 :: This ignores the tax saved on rent.
- Leasing, by $38,200 :: This takes the tax saving, not the after-tax rent.
- They cost the same :: 49,200 and 50,500 are not equal.
= 15,000 x 80% = 12,000. 12,000 x 4.10 = 49,200, against 50,500.

? A company just paid a dividend of $2.00. Dividends grow at 3% and investors require 11%. What is a share worth?
+ $25.75
- $25.00 :: This uses the dividend just paid. Use next year's.
- $18.73 :: This leaves out growth in the bottom number.
- $68.67 :: This divides by the growth rate.
= Next dividend = 2.06. 2.06 / (0.11 - 0.03) = 25.75.

? Similar companies trade at 14 times earnings. A private company has net income of $3,000,000, which includes a one-time gain of $400,000 after tax. What is a fair estimate of its value?
+ $36,400,000
- $42,000,000 :: This counts the one-time gain as if it came every year.
- $47,600,000 :: The gain was added again. Take it out.
- $41,600,000 :: This takes the gain off the final value. Take it out of earnings, before the multiple.
= Normal income = 2,600,000. x 14 = 36,400,000.

? Annual demand is 12,000 units, an order costs $60 and holding a unit costs $4 a year. The holding cost doubles, and nothing else changes. What happens to the best order size?
+ It gets smaller
- It gets larger :: Holding stock now costs more, so hold less.
- It stays the same :: Holding cost is part of the formula.
- It doubles :: It is under the square root and in the bottom number.
= Order size = square root of (2 x demand x order cost / holding cost). A larger bottom number gives a smaller result.

? A shop sells 40 units a day. New stock takes 9 days to arrive. It keeps 60 units of safety stock. At what level should it reorder?
+ 420 units
- 360 units :: This leaves out safety stock.
- 300 units :: Safety stock is added, not taken off.
- 60 units :: This is only the safety stock.
= Use during the wait, plus the cushion: 40 x 9 + 60 = 420.

? A supplier offers 3/10, net 40. What is the yearly cost of not taking the discount, using 365 days?
+ About 37.6%
- About 36.5% :: This divides by 100% rather than 97%.
- About 28.2% :: This uses 40 days. The extra time is 30 days.
- About 3.1% :: This is the cost for one 30-day period.
= The discount buys 30 more days: 3 / 97 x 365 / 30 = 37.6%.

? A bank lockbox would bring in cash 3 days sooner. Receipts are $50,000 a day and money earns 5%. What is the most the company should pay for it each year?
+ $7,500
- $2,500 :: This counts one day only.
- $150,000 :: This is the cash set free, not what it earns.
- $912,500 :: This is 5% of a full year's receipts. Only 3 days are gained.
= 3 x 50,000 = 150,000 of cash set free. 150,000 x 5% = 7,500.

? A company looks at how all its risks interact, and finds that two of them cancel in part. Which idea of the COSO risk framework is this?
+ The portfolio view
- Risk tolerance :: This is the range of results accepted for one goal.
- Inherent risk :: This is the risk before any response.
- Risk avoidance :: This is a response, not a view of all risks.
= The performance component asks for a view of risk across the whole organization.

? After a merger, managers ask whether their risk practices still fit. Which COSO risk component is this?
+ Review and revision
- Governance and culture :: This covers oversight, values and people.
- Strategy and objective-setting :: This covers risk appetite and the choice of strategy.
- Information, communication and reporting :: This covers sharing data about risk.
= A large change calls for a new look at risk and performance.

? A company with a profitable new product takes on more risk to reach the market before its rivals. Which response is this?
+ Pursue
- Accept :: Accepting means taking no action. Here it takes more risk on purpose.
- Share :: No risk is passed to another party.
- Reduce :: The risk goes up, not down.
= To pursue is to take more risk to gain more, within the risk appetite.

? A US exporter will receive 2 million euros in 90 days. It wants protection if the euro falls and still wants to gain if it rises. What fits best?
+ Buy a put option on euros
- Sell euros forward :: This fixes the rate, so there is no gain if the euro rises.
- Buy a call option on euros :: This gains when the euro rises. It gives no protection.
- Buy euros forward :: This doubles the exposure to a falling euro.
= A put is the right to sell at a set price. If the euro rises, let it lapse and sell at the market.

? A lender with fixed-rate loans to customers fears that rates will rise. Which swap helps it?
+ Pay fixed and receive variable
- Pay variable and receive fixed :: It already receives fixed. This adds to the danger.
- A swap of euros for dollars :: The danger is interest, not currency.
- No swap can help a lender :: Lenders use swaps often.
= Its income is fixed. By paying fixed and receiving variable, its income rises along with market rates.

? The price of coffee rises 20%, and tea sales rise 6%. What is the cross elasticity, and how are the goods related?
+ 0.3, and they are substitutes
- 0.3, and they are complements :: Complements have a value below zero.
- 3.3, and they are substitutes :: The numbers are upside down.
- -0.3, and they are complements :: Both changes are positive.
= 6% / 20% = 0.3. Above zero means that people switch from one to the other.

? The government sets a highest rent that is below the market rent. What is the likely result?
+ A shortage of homes to rent
- A surplus of homes to rent :: A price floor above the market does that.
- No change, since landlords set rents :: The law stops them from charging the market price.
- Higher rents for all :: The limit stops that.
= Below the market price, more people want homes and fewer are offered.

? A shop cuts its price by 10% and sells 25% more units. What happened to sales dollars?
+ They rose about 12.5%
- They rose 15% :: The two changes multiply. They do not just add.
- They fell 10% :: The extra units more than make up for the lower price.
- They stayed the same :: That needs an elasticity of exactly 1.
= 0.90 x 1.25 = 1.125. Demand is elastic (2.5), so a lower price raises sales dollars.

? A lender wants a real return of 3% and expects 4% inflation. About what rate should it charge?
+ 7%
- 1% :: This takes one from the other.
- 4% :: This only keeps up with inflation.
- 12% :: The rates are added, not multiplied.
= Nominal rate = real rate + expected inflation, roughly.
? A company sells $500,000 of receivables to a finance company without recourse for $485,000. Who bears later bad debts?
+ The finance company
- The seller :: That is so for a sale with recourse.
- Both, in equal parts :: The contract passes all of the credit risk.
- The customers' banks :: They are not part of the deal.
= Without recourse, the buyer of the receivables takes the risk that customers do not pay.

? A company loosens its credit terms. Sales will rise by $200,000 at a 25% contribution margin. Bad debts will be 6% of new sales and carrying the extra receivables costs $4,000. What is the effect on profit?
+ $34,000 higher
- $50,000 higher :: Bad debts and carrying cost were left out.
- $38,000 higher :: Carrying cost was left out.
- $184,000 higher :: This counts all new sales as profit.
= 50,000 - 12,000 - 4,000 = 34,000.

? A company pays for its permanent inventory with 90-day loans. How is this policy described?
+ Aggressive: lower interest cost but a risk that loans are not renewed
- Conservative: higher interest cost and less risk :: That uses long-term money.
- Matched: loans last as long as the assets :: The inventory is permanent and the loans are not.
- Risk-free: short-term loans can always be renewed :: Lenders may refuse or raise the rate.
= Long needs paid with short-term debt are cheap but risky. The lender may say no when each loan ends.

`);
