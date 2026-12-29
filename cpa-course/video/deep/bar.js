/* The longer second half of each BAR video. Goes in before the recap. */
COURSE.videoMore(String.raw`
#V bar-1
@ part | Going deeper
- One company, every ratio
- What moves the current ratio
- Guessing costs with two points
> Let's take one company and read its whole story from the numbers. Then we'll play with the ratio everyone gets tested on.
@ math | How long is the cash tied up?
- Days goods sit on the shelf | 40.6
- Days until customers pay | 30.4
- Days until we pay suppliers | (30.4)
= Cash is tied up for | 40.6 days
> Goods sit on the shelf for about 41 days. Then customers take 30 days to pay. But we also wait 30 days to pay our suppliers. So our own cash is tied up for about 41 days. That's the cash cycle. Shorter is better.
@ math | Where do those days come from?
- Year-end inventory | 80,000
- Cost of goods sold, one day | 1,973
= Days on the shelf | 40.6
> How did we get 41? Cost of goods sold is $720,000 for the year. That's $1,973 a day. There's $80,000 of goods on the shelf at year-end. Divide, and that's about 41 days of goods.
@ table | What moves the current ratio?
- What happens|From 2.0 to
- Start: 200 over 100|2.0
- Pay 50 of bills|3.0
> Now the famous one. We have $200,000 of current assets and $100,000 of current liabilities. That's two to one. Pay $50,000 of bills. Now it's 150 over 50. The ratio jumps to three.
- Buy 50 of stock on credit|1.67
> Instead, buy $50,000 of stock on credit. 250 over 150. It drops to 1.67.
- Collect from a customer|No change
> Collect from a customer? Receivables fall, cash rises. Nothing changes.
@ list | The shortcut
- [up] Add the same to top and bottom | It moves toward 1
- [down] Take the same from both | It moves away from 1
> Here's the shortcut. Add the same amount to both sides, and the ratio moves toward one. Take the same amount away, and it moves away from one.
@ math | Two points tell you the cost
- Busy month: 9,000 hours | 71,000
- Slow month: 4,000 hours | (41,000)
= 5,000 extra hours cost | 30,000
> A machine shop has a busy month and a slow month. The busy one had 5,000 more hours, and cost $30,000 more. So each hour costs six dollars.
- Fixed: 71,000 less 9,000 x 6 | 17,000
> What about the fixed part? Take the busy month. $71,000, less 9,000 hours at six dollars. $17,000 is there no matter what.
@ list | Reading a regression
- [chart] R-squared of 0.90 | The line explains 90% of the change
- [check] Low p-value | Probably not luck
- [warn] It never proves the cause
> A regression draws the best line through all the points. An R squared of 0.90 means the line explains ninety percent of what happened. A low P value means it's probably not luck. But it never proves that one thing caused the other.
@ math | A price tag on growth
- Return on equity | 15%
- Share of profit kept in the business | 70%
= It can grow by | 10.5%
> How fast can a company grow without new money? Take return on equity, fifteen percent. If it keeps seventy percent of its profit, it can grow about ten and a half percent a year.
@ vs | Two ways to judge a manager
- Return on investment|Residual income
- A percent|Dollars left after a fair return
> And two ways to judge a manager. Return on investment is a percent. Residual income is the dollars left after paying a fair return.
- May say no to good projects|Says yes to anything above the fair return
> A manager who earns twenty percent might refuse a fifteen percent project, because it drags the average down. Even if the company only needs ten. Residual income fixes that.
@ quiz | One more
- Goods sit for 50 days. Customers take 35. We take 40 to pay. How long is cash tied up?
> Your turn. Goods sit for 50 days. Customers take 35. We take 40 days to pay. How long is our cash tied up?
~
+ 45 days
> 50 plus 35 is 85. Take off 40. Forty-five days.

#V bar-2
@ part | Going deeper
- Why the two methods disagree
- Half-finished goods
- Four variances and three decisions
> Cost accounting is really just careful counting. Let's count together.
@ math | Making more than you sell
- Made | 10,000
- Sold | (8,000)
= Left in the warehouse | 2,000
> A factory makes 10,000 units and sells 8,000. Its fixed factory cost is $100,000. That's ten dollars a unit.
- Fixed cost hiding in the warehouse | 20,000
> With absorption costing, each unit left in the warehouse carries ten dollars with it. So $20,000 of cost is sitting on the balance sheet, not in this year's expense. That's why absorption income is higher, by exactly $20,000.
@ trap | A manager could cheat
- Make extra goods, and absorption profit goes up
> See the danger? A manager could raise profit just by making things nobody wants.
@ math | Half-finished goods
- Finished | 8,000
- 2,000 still in process, half done | 1,000
= Work done, average method | 9,000
> Now, half-finished goods. We finished 8,000. Another 2,000 are half done. Half of 2,000 is like a thousand whole ones. So we did 9,000 units of work.
- Work done last month on the opening units | (400)
= Work done this month, FIFO | 8,600
> The FIFO method asks, what did we do this month? The opening units had 400 units of work in them already. Take that out. 8,600.
@ math | Material: price and use
- 8,300 pounds, 10 cents cheaper | 830 good
- 300 pounds too many, at $5 | 1,500 bad
> Next, variances. We should pay five dollars a pound, and use 8,000 pounds. We paid $4.90, and used 8,300. Ten cents less on every pound we bought saves $830. But 300 extra pounds, at five dollars, wastes $1,500.
@ math | Labor: rate and speed
- 2,100 hours, 50 cents too much | 1,050 bad
- 100 hours too many, at $24 | 2,400 bad
> Labor works the same way. We paid 50 cents too much on 2,100 hours. And we took 100 hours too long.
@ list | Now read the story
- [check] Cheaper material | The buyer looks great
- [warn] More waste, slower work | The factory looks bad
> Now read the story. The buyer found cheap material, and looks great. But it broke more often, so the factory used more and worked slower. One bad choice, three bad numbers. That's what the exam wants you to see.
@ math | Decision one: a special order
- They offer | 27
- It costs us, extra | (22)
= Each unit adds | 5
> Someone offers $27 for something we normally sell at $40. The full cost is $32. Say no? Wait. The fixed cost is there anyway. The extra cost is only $22. If we have room, each one adds five dollars. Say yes.
@ math | Decision two: make it or buy it
- Buy it for | 13.50
- What we'd really save by not making it | (13.00)
= Buying costs more by | 0.50
> Should we make a part, or buy it for $13.50? Count only the costs that would go away. Here, that's $13. So keep making it. The rent we'd still pay doesn't count.
@ vs | Decision three: not enough hours
- X: $30 profit, 3 hours|Y: $24 profit, 2 hours
- $10 an hour|$12 an hour
> Last one. X makes $30 of margin, and Y makes $24. Which do you make first? If machine hours are scarce, look at the margin per hour. Y wins, at $12 an hour.
@ quiz | One more
- A team should take 3,000 hours. It took 2,900, at a standard rate of $20. What's the efficiency variance?
> Your turn. A team should take 3,000 hours. It took 2,900. The standard rate is $20. What's the efficiency variance?
~
+ $2,000, good
> A hundred hours saved, at $20 each. $2,000, favorable.

#V bar-3
@ part | Going deeper
- One project, from start to finish
- What a stock is worth
- Short-term money
> Let's decide whether to buy a machine, with every step the exam could ask for.
@ math | Money out, today
- The machine | 100,000
- Extra stock to run it | 10,000
= Out today | 110,000
> The machine costs $100,000. We also need $10,000 of extra stock on hand. So $110,000 goes out today.
@ math | Money in, each year
- Savings after 25% tax | 30,000
- Tax saved by depreciation | 6,250
= Each year | 36,250
> It saves us $40,000 a year. After tax, that's $30,000. Depreciation isn't cash, but it cuts our tax. $25,000 of depreciation, at twenty-five percent, saves $6,250. So $36,250 comes in each year.
@ math | Is it worth it?
- Four years of that, in today's dollars | 114,913
- The stock money comes back | 6,830
- What we paid | (110,000)
= Net present value | 11,743
> Bring four years of that back to today, at ten percent. Add the stock money, which we get back at the end. Take off what we paid. We're ahead by $11,743. Buy the machine.
@ trap | Don't forget the money that comes back
- Working capital goes out at the start and returns at the end
> The part people forget is the money that comes back. Working capital is borrowed by the project, and then returned.
@ math | Selling the old one at a loss
- Sold for | 12,000
- Loss of 8,000 saves tax | 2,000
= Cash in | 14,000
> If we sell the old machine for $12,000, and it's on the books at $20,000, that's a loss of 8. A loss saves tax. So we're really ahead by $14,000.
@ math | What is a stock worth?
- Next year's dividend | 2.10
- Return wanted, less growth: 9% - 5% | 4%
= Price | 52.50
> What's a stock worth? Take next year's dividend. Divide by the return you want, less the growth. $2.10 divided by four percent is $52.50. Watch the wording. If the question gives last year's dividend, grow it first.
@ math | Should you pay early?
- Terms: 1% off in 15 days, or pay in 45 |
- Cost of waiting 30 more days, per year | 12.3%
- Bank loan | 9%
> A supplier offers one percent off if you pay in 15 days, or the full price in 45. Waiting costs you one percent for 30 days. Over a year, that's about twelve percent. The bank only charges nine. So borrow from the bank, and pay early.
@ list | Shrinking a risk
- [swap] Loan rate might rise | Swap it for a fixed rate
- [globe] Owed money in euros | Lock in the exchange rate
- [factory] Copper might cost more | Buy a futures contract
> Risk can be traded away. Worried your loan rate will rise? Swap it for a fixed one. Owed money in euros? Lock in the rate today. Need copper next spring? Buy a futures contract.
@ math | Will a price rise help?
- Price goes up | 10%
- Buyers drop by | 4%
= Elasticity | 0.4
> And one from economics. You raise your price ten percent, and lose four percent of your buyers. Four over ten is 0.4. That's less than one. People still need it. So your sales go up.
@ quiz | One more
- A stock pays $3.00 next year and grows 4% a year. You want 10%. What's it worth?
> Your turn. A stock will pay three dollars next year, and grow four percent a year. You want ten percent. What's it worth?
~
+ $50
> Ten less four is six percent. Three dollars, divided by six percent, is $50.

#V bar-4
@ part | Going deeper
- A purchase with hidden value
- The year after
- Profit that isn't real yet
> Let's buy a company, look for hidden value, and then live with it for a year.
@ math | What is the whole company worth?
- Cash we pay for 75% | 600,000
- A promise to pay more later | 30,000
- The other 25% | 190,000
= The whole company | 820,000
> We buy seventy-five percent of Sam's company for $600,000 cash. We also promise more if sales go well. That promise is worth $30,000 today. The other owners' quarter is worth $190,000. So the whole company is worth $820,000.
@ math | What's inside it?
- Net assets on the books | 500,000
- Equipment worth more than the books say | 80,000
- A customer list the books never showed | 60,000
= Real net assets | 640,000
> Now look inside. The books show $500,000. But the equipment is worth $80,000 more. And there's a customer list, worth $60,000, that was never on the books at all.
- Goodwill: 820,000 less 640,000 | 180,000
> That's $640,000 we can point to. We paid for 820. The rest, $180,000, is goodwill.
@ trap | Goodwill comes last
- Find every real asset first. What's left is goodwill
> Goodwill always comes last. Find every real thing first. What you can't explain is goodwill.
@ math | The year after
- Sam's own profit | 150,000
- Extra equipment cost, 80,000 over 8 years | (10,000)
- Customer list, 60,000 over 6 years | (10,000)
= Adjusted profit | 130,000
> A year goes by. Sam's company earns $150,000. But we found extra value in the equipment and the list. Those wear out. That's $20,000 of extra cost. So the real profit is $130,000.
- Ours: 75% | 97,500
- The other owners: 25% | 32,500
> We get three quarters. The other owners get $32,500.
@ math | Profit that isn't real yet
- Sam's profit on goods sold to us | 20,000
- Still on our shelf | 25%
= Not real yet | 5,000
> During the year, Sam's company sold us goods, and made $20,000 on them. A quarter of those goods are still on our shelf. To the outside world, the family hasn't sold them yet. So $5,000 of profit isn't real yet. Take it out.
@ vs | Who gives up that profit?
- Parent sold it|Subsidiary sold it
- All from the parent|Shared with the other owners
> Who gives it up? The seller. If we sold it to Sam, it's all ours. If Sam sold it to us, the other owners give up their quarter.
@ vs | The promise changes
- It's now worth more|It's now worth less
- A loss in income|A gain in income
> Remember the promise to pay more later? Say it's now worth $45,000, because sales were great. Do we change goodwill? No. The extra 15 is a loss in income.
@ list | When you don't need to own it
- [key] You make the big decisions
- [scale] You take the big wins or losses
> Finally, some companies are controlled without owning a share. If you make the big decisions, and you take the big wins or losses, you consolidate it. That's a variable interest entity.
@ quiz | One more
- You pay $480,000 for 80%. The other 20% is worth $110,000. Real net assets are $490,000. Goodwill?
> Your turn. You pay $480,000 for eighty percent. The other twenty is worth $110,000. Real net assets are $490,000. What's goodwill?
~
+ $100,000
> 480 plus 110 is 590. Less 490. $100,000.

#V bar-5
@ part | Going deeper
- A cash flow hedge from start to finish
- Turning a variable loan into a fixed one
- Translating a whole company
> These topics have scary names. But each one is a short story. Let's tell them.
@ flow | A fuel bill four months away
- October: buy a futures contract
- December: it's up 12,000
- February: buy the fuel
> It's October. An airline will need fuel in February, and it's afraid the price will rise. So it buys a futures contract. By December, prices are up, and the contract has gained $12,000.
@ vs | Where does the gain go?
- December|When the fuel is burned
- It waits in OCI|It cuts the fuel cost
> Where does that gain go? The fuel isn't bought yet. So the gain waits in O C I. In February, the fuel costs more. When it's burned, the gain comes out and lowers the cost. The good and the bad land in the same place, at the same time. That's the whole point of hedge accounting.
@ math | How it ends
- Fuel cost | 212,000
- The gain, out of OCI | (12,000)
= Fuel expense | 200,000
> The fuel cost $212,000. The gain takes off 12. The airline shows $200,000, just as it planned in October.
@ trap | If the plan falls through
- The purchase will never happen? Move the gain to income now
> What if the airline cancels its flights and never buys the fuel? Then there's nothing to wait for. Move the gain to income now.
@ math | A swap
- Interest on a variable loan, now 6% | 60,000
- We get 6% and pay 5% on the swap | (10,000)
= What we really pay | 50,000
> A company has a million dollar loan with a changing rate. It wants to sleep at night. So it signs a swap. It pays five percent, and receives whatever the changing rate is. Today that's six. So it pays $60,000 on the loan, and gets $10,000 from the swap. In the end, it always pays five percent.
@ math | Translate a whole company
- Start: 100,000 euros at $1.10 | 110,000
- Profit: 20,000 euros at the average, $1.12 | 22,400
= We'd expect | 132,400
> Now a company in France. It started the year with 100,000 euros, when a euro was $1.10. It earned 20,000 more, at an average of $1.12. So we'd expect about $132,400.
- End: 120,000 euros at $1.15 | 138,000
= Gain in OCI | 5,600
> But by the end, a euro is $1.15. So it's really worth $138,000. The extra $5,600 came from the exchange rate, not from selling anything. So it goes to O C I.
@ math | Pay that's settled in cash
- Year 1: 10,000 rights at $6, one-third done | 20,000
- Year 2: at $9, two-thirds done | 60,000
- Already recorded | (20,000)
= Year 2 expense | 40,000
> Some companies pay workers in cash, based on the stock price. That's a debt. So you measure it again every year. In year one, a third of the work is done. $20,000. In year two, the price is up, and two thirds is done. We should be at 60. We're at 20. So record $40,000.
@ vs | Compare it with options
- Real stock options|Rights paid in cash
- Fix the value on day one|Measure again every year
> With real stock options, you set the value on day one, and never touch it. With cash, you measure again every year. That difference is tested again and again.
@ quiz | One more
- You owe 200,000 euros. A euro was $1.08 when you bought. It's $1.05 at year-end. What do you record?
> Your turn. You owe 200,000 euros. A euro was $1.08 when you bought. Now it's $1.05. What do you record?
~
+ A $6,000 gain, in income
> A $6,000 gain. Each euro costs three cents less to pay back. And because it's a deal, not a whole company, it goes to net income.

#V bar-6
@ part | Going deeper
- A dealer's lease, line by line
- Sorting research costs
- Software in numbers
> Let's do the owner's side of a lease with real numbers. Then we'll sort some receipts from a lab.
@ math | A dealer's lease
- Payments, in today's dollars | 89,302
- What it'll be worth at the end, today | 698
= Net investment | 90,000
> A dealer leases out a machine that's worth $90,000. The payments are worth $89,302 today. The rest is the tiny value left at the end.
- It cost the dealer | (70,000)
= Profit today | 20,000
> It cost the dealer $70,000. So there's $20,000 of profit, and it's all recorded today. It's just like a sale.
@ math | Then the interest
- Net investment | 90,000
- First payment, made today | (20,000)
- Interest at 6% on 70,000 | 4,200
> After that, the dealer is really a lender. The first payment came in today, so $70,000 is still owed. Six percent of that is $4,200 of interest in the first year.
@ math | A few months free
- 21 months of rent at $4,000 | 84,000
- Spread over all 24 months | 3,500
> For a simple rental, the owner keeps the asset. Suppose three months are free, out of 24. You still earn rent in those free months. Spread it evenly: $3,500 every month.
@ table | Sort the lab's receipts
- Receipt|Research expense?
- Lab salaries|Yes, all of it
- Equipment only for this project|Yes, all of it, now
> Now you're holding a stack of receipts from a lab. Salaries? Research. Equipment that only works for this one project? Expense it all now.
- Equipment we'll use again|Only this year's depreciation
- A survey of customers|No. That's selling
> Equipment we can use again? Only this year's depreciation. A survey of what customers like? That's selling, not research.
- Work a client pays us for|No. That's the cost of a job
> Research that a client pays us to do? That's just the cost of a job.
@ flow | Software you'll sell
- Planning and early code: expense
- It works! Now capitalize
- Ready to sell: stop
> For software you'll sell, there's one magic moment. It's when you know it works. Before that, expense everything. After it, capitalize the coding. When it's ready to sell, stop.
@ math | Then write it off
- Capitalized | 240,000
- Share of expected sales this year | 30%
- Straight-line, 4 years | 25%
= Use the bigger: 30% | 72,000
> Then write it off. This year we made thirty percent of all the sales we ever expect. Straight-line would be twenty-five percent. Use the bigger one. That's $72,000.
@ vs | Sell it, and rent it back
- A normal rental back|You basically keep it
- A sale. Gain now|A loan. No gain
> You sell your building, and rent it back. If it's a normal rental, it's a real sale. Take the gain. If the lease is so long or so big that you basically keep the building, it's just a loan.
@ quiz | One more
- Lab equipment costs $60,000. You'll use it for many projects over 5 years. How much is research expense this year?
> Your turn. Lab equipment costs $60,000. You'll use it on many projects, over five years. You bought it on January 1. How much is research expense this year?
~
+ $12,000
> $12,000. Just one year of depreciation.

#V bar-7
@ part | Going deeper
- A year in the general fund
- Building a fire station
- Which fund does it go in?
> Let's run a small city for a year, and write down every entry.
@ je | January: the budget
- Dr Estimated revenues | 900,000
- Cr Appropriations | 880,000
- Cr Budgetary fund balance | 20,000
> In January, the city records its budget, right in the books. It expects $900,000 to come in, and allows $880,000 to go out. Notice that it's backwards. Expected revenue is a debit.
@ je | The tax bills go out
- Dr Taxes receivable | 500,000
- Cr Allowance for what won't be paid | 10,000
- Cr Revenue | 490,000
> The tax bills go out for $500,000. About $10,000 will never be paid. In a business, that's bad debt expense. In a city, you just record less revenue.
@ trap | The 60-day rule
- Property tax that comes in more than 60 days after year-end isn't revenue yet
> And if some of that won't come in until more than sixty days after year end, it isn't revenue yet. It waits as a deferred inflow.
@ steps | Buying supplies
- Order: put a hold on 30,000
- They arrive: take the hold off
- Record what they really cost: 31,000
> The city orders supplies for about $30,000. It puts a hold on that money. The supplies come, and the bill is $31,000. Take off the whole hold, at $30,000. Then record what was really spent: $31,000.
@ math | A new fire station
- Bonds sold | 2,000,000
- State grant | 500,000
- Spent on the building | (2,300,000)
> Now the city builds a fire station. It sells bonds, and gets a grant from the state. In the fund, the bond money isn't revenue. It's called another financing source. The grant is revenue. And the building is simply money spent.
@ vs | Two books, one building
- The fund|The whole-city books
- Money spent|An asset
- Bond money came in|A debt we owe
> In the fund's books, the building disappears. It's just money spent. In the whole city's books, it's an asset, and the bonds are a debt. Two books, one building.
@ table | Which fund?
- What|Fund
- Police|General
- Gas tax for roads|Special revenue
- Paying off bonds|Debt service
> Let's sort. Police? General fund. Gas tax that can only fix roads? Special revenue. Money to pay off bonds? Debt service.
- Water bills|Enterprise
- The city's own repair shop|Internal service
- Taxes held for the school district|Custodial
> The water company, which charges the public? Enterprise. The garage that fixes only city cars? Internal service. Taxes collected for the school district? That's not our money. Custodial.
@ math | What's really free to spend?
- Fund balance | 400,000
- Supplies on hand | (20,000)
- Grant money with rules | (90,000)
> At year end, there's $400,000 left. Can the mayor spend it? $20,000 is supplies. You can't spend paper. $90,000 came with rules.
- The council voted it for a park | (60,000)
- The manager plans to use it | (50,000)
= Really free | 180,000
> The council voted $60,000 for a park. The manager has plans for 50. What's really free is $180,000.
@ quiz | One more
- $700,000 of property tax came in this year. $40,000 more came within 60 days. $60,000 will come later. How much is revenue?
> Your turn. $700,000 of property tax came in this year. $40,000 more came in within sixty days. Another $60,000 will come later. How much is revenue?
~
+ $740,000
> $740,000. The last 60 has to wait.

#V bar-8
@ part | Going deeper
- The whole bridge, with numbers
- What the city owns, in three parts
- Net cost, and the water company
> You know there are two pictures of the city. Now let's walk across the bridge, with a full set of numbers.
@ math | From the funds to the whole city
- Fund balances | 600,000
- Buildings and roads, less wear | 3,200,000
- Bonds we owe | (2,000,000)
> Start with the fund balances: $600,000. The funds ignore buildings and roads. Add them: $3.2 million. The funds ignore long-term debt. Subtract 2 million.
- Interest and leave we owe | (100,000)
- Taxes we'll get, but late | 60,000
- The city's own repair shop | 140,000
= Net position | 1,900,000
> Subtract interest and unused leave we owe. Add taxes that will come in late, because the whole city view counts them now. Add the repair shop, because it serves the city. And we land on $1,900,000.
@ math | What does the city own, free and clear?
- Buildings and roads | 3,200,000
- Debt used to buy them | (1,900,000)
= Tied up in buildings | 1,300,000
> That $1.9 million comes in three parts. First, what's tied up in buildings. $3.2 million, less the debt that paid for them. We borrowed 2 million, but 100,000 of that isn't spent yet. So we use 1.9.
- With rules on it | 90,000
- Free to use | 510,000
> Then money with rules on it, $90,000. The rest, $510,000, is free to use.
@ table | What does each service really cost?
- Service|Spends|Brings in|Net cost
- Public safety|900|160|740
- Roads|500|250|250
> The city's main statement doesn't start with revenue. It starts with the cost of each service. Public safety spends 900. Fines and grants bring in 160. So taxpayers cover 740.
- Water|400|450|A gain of 50
> The water company brings in more than it spends. Then, at the bottom, taxes come in to cover the rest.
@ trap | Where do taxes go?
- Taxes are always general revenue. Even a tax meant for one thing
> Taxes always go at the bottom, as general revenue. Even a tax meant only for roads. But a grant meant only for roads goes next to roads.
@ math | The city sells some land
- The fund shows all the cash | 45,000
- What the land cost | (30,000)
= The whole city shows a gain of | 15,000
> The city sells land for $45,000. It cost 30. The fund shows all 45 as money in. The whole city view shows a gain of 15. So on the bridge, subtract the 30.
@ table | Cash flows at the water company
- Cash|Box
- Customers pay|Operating
- Interest earned|Investing
> The water company's cash flow statement has four boxes, not three. Customers pay their bills: operating. Interest earned: investing.
- Buying a pump, and interest on its loan|Capital financing
- A grant to help run things|Noncapital financing
> Buying a pump, and paying the loan that bought it: capital financing. A grant to help cover daily costs: noncapital financing.
@ list | Is that other group part of the city?
- [people] We pick most of its board, and can control it
- [cash] Or it depends on our money
> Is the airport authority part of the city? If we pick most of the board, and can tell it what to do, yes. If it depends on our money, yes. Usually it gets its own column.
@ quiz | One more
- The fund sold land for $110,000. It cost $80,000. What do you do on the bridge?
> Your turn. The fund sold land for $110,000. It cost $80,000. What do you do on the bridge?
~
+ Subtract $80,000
> Subtract the $80,000 cost. That turns 110 of cash into a gain of 30.
`);
