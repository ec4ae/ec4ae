/* FAR study outline, Area II: balance sheet accounts. */
COURSE.outline('FAR',String.raw`
T cash | Cash and bank reconciliations | far-6 | cash equivalent¦reconcil¦bank (statement|shows|wants|pay|will|has not)¦the bank pa¦in transit¦outstanding check¦petty cash¦restrict¦overdraft¦included in cash¦check (written|to a|of|dated)¦checks to vendors¦same bank | 2 | What counts as cash, and how to make the bank and the books agree.
## What counts
| Cash and cash equivalents | Something else |
| Coins, notes, checking and savings | Checks dated in the future: **receivable** |
| Customer checks not yet banked | Bounced (NSF) checks: **receivable** |
| Petty cash | IOUs and travel advances: **receivable** |
| Money market funds | Postage stamps: **supplies** |
| Bills and CDs with **3 months or less** to run **when bought** | Bills and CDs bought with longer to run: **investments** |
| Money orders and cashier's checks | Money set aside for a bond or by contract: **restricted cash** |
* **Count from the purchase date.** A one-year bill does not become cash in its last month.
* **Your own checks**: written but not mailed by year-end? Add them back to cash and to accounts payable.
* **Money in another currency**: use the rate on the balance sheet date.
## Restricted money and compensating balances
* **Restricted** cash is shown apart. It is noncurrent if it is for a long-term purpose.
* **Compensating balance**: money a lender wants left in the account.
** Legally locked: shown apart, current or noncurrent to match the loan.
** Only an informal understanding: stays in cash, with a note.
## Overdrafts
* **Another account at the same bank** with money in it: net the two.
* **A different bank**: the overdraft is a current liability. Don't net.
## The reconciliation
Q What does one side know that the other doesn't yet? Fix the side that doesn't know.
| Fix the **bank** side | Fix the **book** side |
| Add deposits in transit | Add notes and interest the bank collected |
| Subtract outstanding checks | Subtract bank fees |
| Fix the bank's own errors | Subtract bounced checks |
| | Fix our own errors |
* **Certified checks** already left the bank's balance, so they are not outstanding.
* **Voided checks** still on the outstanding list: remove them and add the cash back in the books.
* **Only the book side** gets journal entries.
$ The bank shows $18,400 and the books $16,130. Deposits in transit are $2,600 and outstanding checks $3,900. The bank collected a $1,200 note with $30 interest, charged a $40 fee and returned a $310 check. A $560 check to a supplier was written in the books as $650. // Bank side = 18,400 + 2,600 - 3,900 = **$17,100** // Book side = 16,130 + 1,230 - 40 - 310 + 90 = **$17,100**
JJ What the bank collected // Dr Cash 1,230 // Cr Note receivable 1,200 // Cr Interest income 30
JJ Fee and bounced check // Dr Bank fees 40 // Dr Accounts receivable 310 // Cr Cash 350
JJ Our error: 650 in place of 560 // Dr Cash 90 // Cr Accounts payable 90
## Month to month
F Deposits on the bank statement = deposits in the books - transit at the end + transit at the start
F Checks cleared by the bank = checks in the books - outstanding at the end + outstanding at the start
$ The books show $75,000 of deposits in May. Transit was $4,000 on May 1 and $6,500 on May 31. // Bank deposits = 75,000 - 6,500 + 4,000 = **$72,500**
## Cash moved between your own banks at year-end
* A transfer is wrong if it is **in** one bank's books in December and **out** of the other's in January. The same money is counted twice.
## Petty cash
JJ Set it up // Dr Petty cash 300 // Cr Cash 300
JJ Refill: receipts 214, cash left 83 // Dr Expenses 214 // Dr Cash over and short 3 // Cr Cash 217
* The refill brings the box back to $300: 300 - 83 = 217.
* **Petty cash itself** is touched only when the fund is opened, changed in size or closed.
! A "book error" question turns on direction. A check written too **high** in the books means cash is too **low**, so add the difference.
T receivables | Trade receivables and credit losses | far-6 | receivable¦allowance¦credit loss¦write.?off¦factor¦bad debt¦pledg¦assign¦sales return¦sales discount¦uncollect¦discounted at | 2 | Record it, estimate what won't be paid, roll it forward, and turn it into cash early.
## Recording the sale
* **Trade discount** (off the list price): never recorded. Record the net price.
* **Cash discount**, 2/10, n/30: take 2% if paid in 10 days, or pay all by day 30.
JJ Gross method: $5,000 sale // Dr Accounts receivable 5,000 // Cr Sales 5,000
JJ Net method: the same sale // Dr Accounts receivable 4,900 // Cr Sales 4,900
JJ Gross: paid on day 8 // Dr Cash 4,900 // Dr Sales discounts 100 // Cr Accounts receivable 5,000
JJ Net: paid on day 25 // Dr Cash 5,000 // Cr Accounts receivable 4,900 // Cr Discounts not taken 100
* **At year-end**, estimate discounts and **returns** still to come, and reduce sales now.
$ Sales of $200,000 cost $120,000, and 4% should come back. // Refund liability = **$8,000**, taken from sales // Right to get goods back = **$4,800**, taken from cost of goods sold
## Expected credit losses
* Estimate losses over the **whole life** from day one. It need not be probable. Use past losses, conditions today and a reasonable forecast.
* **Pool** receivables with like risks. Judge odd ones on their own.
* **Waiting until someone fails to pay** (direct write-off) is not GAAP unless the amounts are trivial.
| Way to estimate | Gives you | Beginning allowance |
| Percent of **sales** | The **expense** | Ignore it for the entry |
| Percent of **receivables**, or aging | The **ending allowance** | Work out the difference |
## The four entries
JJ Estimate the year's losses // Dr Credit loss expense 9,000 // Cr Allowance for credit losses 9,000
JJ Write off a customer // Dr Allowance for credit losses 2,500 // Cr Accounts receivable 2,500
JJ The customer comes back // Dr Accounts receivable 700 // Cr Allowance for credit losses 700
JJ And pays // Dr Cash 700 // Cr Accounts receivable 700
* **A write-off** changes neither expense nor **net** receivables.
* **A recovery** raises the allowance.
## Two rollforwards, side by side
| Accounts receivable | Amount | Allowance | Amount |
| Beginning | 140,000 | Beginning | 6,000 |
| + Credit sales | 610,000 | + Expense | 9,000 |
| - Cash collected | (580,000) | + Recoveries | 700 |
| - Write-offs | (7,500) | - Write-offs | (7,500) |
| **Ending** | **162,500** | **Ending** | **8,200** |
* **Write-offs are in both.** If one side is missing, use the other to find it.
* **Net receivables** = 162,500 - 8,200 = **$154,300**
$ The allowance began at $6,000, expense was $9,000, recoveries $700 and it ended at $8,200. What was written off? // 6,000 + 9,000 + 700 - 8,200 = **$7,500**
## Tying the customer list to the ledger
| Cause of a gap | Fix |
| An entry made in the ledger only | Post it to the customer's account, or reverse it |
| A payment posted to the wrong customer | Customer list only. The total was right |
| A sale after year-end recorded early | Both |
| A customer with a credit balance | Move it to liabilities if it matters |
## Getting cash early
| Way | Who keeps the receivable? | How to record it |
| **Pledge** | You | A loan. Say in the notes what backs it |
| **Assign** | You | A loan backed by named accounts |
| **Factor, no recourse** | The factor. It bears the bad debts | A sale |
| **Factor, with recourse** | The factor, but you pay if they don't | A sale if control has passed, with a liability for the promise. If not, a loan |
* **Control has passed** only if all three hold: the assets are out of reach of your creditors, the buyer may sell or pledge them, and you can't take them back.
$ $120,000 is factored without recourse. The fee is 4% and the factor holds back 6% for returns. // Fee = 4,800. Holdback = 7,200 // Cash = 120,000 - 4,800 - 7,200 = **$108,000**
J Factor it // Dr Cash 108,000 // Dr Due from factor 7,200 // Dr Loss on sale 4,800 // Cr Accounts receivable 120,000
* **With recourse** and a promise worth $1,500: the loss becomes 4,800 + 1,500 = $6,300, with a $1,500 liability.
## Notes receivable
* **Fair interest rate**: record at face value. **None, or far too low**: record at present value and earn interest over time.
* **Selling the note to a bank**, in three steps:
1. Value at maturity = face + all the interest.
2. Bank's cut = maturity value x bank's rate x time **left**.
3. Cash = step 1 - step 2.
$ An $80,000, 6%, 9-month note is sold after 3 months to a bank that takes 8%. // Maturity = 80,000 + 80,000 x 6% x 9/12 = 83,600 // Cut = 83,600 x 8% x 6/12 = 3,344 // Cash = 83,600 - 3,344 = **$80,256**
! With aging, a **debit** balance in the allowance is **added** to what you need. With $9,000 needed and a $1,000 debit balance, expense is $10,000.
T inventory | Inventory | far-7 | inventor¦FIFO¦LIFO¦FOB¦consign¦cost of goods¦net realizable¦gross profit method¦retail method | 2 | Who owns it, what it cost, which cost leaves first, and when to write it down.
## What it costs
| In the cost | An expense instead |
| Price, less discounts and returns | Freight **out** to customers |
| Freight **in** | Selling costs |
| Import duty, insurance on the way | Storing finished goods |
| Getting it ready to sell | Abnormal waste, idle plant |
* **Maker's accounts**: raw materials, then work in process, then finished goods.
## Whose is it?
| Situation at year-end | In your count? |
| You bought it, **FOB shipping point**, on the road | **Yes** |
| You bought it, **FOB destination**, on the road | No |
| You sold it, FOB shipping point, on the road | No |
| You sold it, FOB destination, on the road | **Yes** |
| Your goods at another store, on **consignment** | **Yes** |
| Another firm's goods in your store, on consignment | No |
| Goods sold on installments | No |
| Goods you must buy back at a set price | **Yes** |
* **Consignment**: the owner records the sale and cost when the store sells the goods, plus the commission as a selling expense. The store records only its commission. Freight to the store is part of the inventory's cost.
## Fixing a count
Q For each item: did we own it at midnight on December 31? And is it already in the number?
$ The count is $310,000. Left out: goods on the road bought FOB shipping point, $14,000, and goods held by a consignee, $9,000. Included: goods held **for** someone else, $6,500, and spoiled goods with no value, $2,000. // 310,000 + 14,000 + 9,000 - 6,500 - 2,000 = **$324,500**
## Periodic or perpetual
JJ Perpetual: buy // Dr Inventory 1,000 // Cr Accounts payable 1,000
JJ Periodic: buy // Dr Purchases 1,000 // Cr Accounts payable 1,000
JJ Perpetual: at each sale // Dr Cost of goods sold 600 // Cr Inventory 600
JJ Periodic: only at year-end // Dr Inventory, ending 400 // Dr Cost of goods sold 600 // Cr Purchases 1,000
F Beginning + net purchases + freight in = goods available
F Goods available - ending inventory = cost of goods sold
## Cost flows on one set of facts
$ Beginning 100 units at $10. Buy 200 at $12 in March. **Sell 150 in June.** Buy 100 at $15 in September. 250 units are left.
| Method | Ending inventory | Cost of goods sold |
| **FIFO**, either system | 100 x 15 + 150 x 12 = **3,300** | 1,600 |
| **LIFO periodic** | 100 x 10 + 150 x 12 = **2,800** | 2,100 |
| **LIFO perpetual** | 100 x 10 + 50 x 12 + 100 x 15 = **3,100** | 1,800 |
| **Weighted average**, periodic | 250 x 4,900 / 400 = **3,063** | 1,837 |
| **Moving average**, perpetual | 150 x 11.33 + 1,500 = **3,200** | 1,700 |
* All start from goods available of 1,000 + 2,400 + 1,500 = $4,900.
* **FIFO is the same** in both systems. LIFO usually isn't.
| When prices rise | FIFO | LIFO |
| Ending inventory | Higher | Lower |
| Net income and tax | Higher | Lower |
| Cash after tax | Lower | **Higher** |
* **Use LIFO for tax? Use it in the statements too** (the conformity rule). Disclose the LIFO reserve.
F LIFO reserve = FIFO inventory - LIFO inventory
* FIFO cost of goods sold = LIFO cost of goods sold - the **increase** in the reserve.
## Dollar-value LIFO in four steps
1. Ending inventory at today's prices / price index = ending inventory at base prices.
2. Find the new layer at base prices.
3. Multiply the new layer by **this year's** index.
4. Add it to the old layers.
$ The base layer is $200,000. At the end of the year stock is $253,000 at today's prices, and the index is 1.10. // At base prices = 253,000 / 1.10 = 230,000. New layer = 30,000 // LIFO inventory = 200,000 + 30,000 x 1.10 = **$233,000**
## Writing it down
| Method in use | Compare cost with |
| FIFO, average and the rest | **Net realizable value** = price - costs to finish and sell |
| LIFO or retail | **Market** = replacement cost, but no higher than net realizable value and no lower than net realizable value less normal profit |
$ LIFO stock cost $58. Replacement cost is $49. It sells for $70, with $10 to sell and a normal profit of $8. // Ceiling = 60. Floor = 52. Replacement 49 is below the floor, so market = 52 // Write down to **$52**
* On FIFO, the same item is compared with $60, so it stays at **$58**.
* No writing back up in later years.
* **Firm order at a bad price**: record the loss now, even before the goods come.
## Estimating without a count
* **Gross profit method**, for a fire or a quarter:
$ Beginning $50,000, purchases $230,000, sales $300,000, gross profit 30% of sales. // Cost of goods sold = 300,000 x 70% = 210,000 // Ending = 50,000 + 230,000 - 210,000 = **$70,000**
* **Retail method**: ending stock at selling prices x (cost / retail).
** Usual (conventional) version: put **markups** in the ratio, and leave **markdowns** out.
## When the count is wrong
| Ending inventory is | Cost of goods sold | Net income | Next year's income |
| Too high | Too low | Too high | Too low |
| Too low | Too high | Too low | Too high |
* It fixes itself after **two** years. In between, correct retained earnings.
! The unsold units decide the question. Work out the units left **before** you touch a price.
T ppe | Property, plant and equipment | far-8 | depreciat¦capitaliz¦impair¦land¦building¦machine¦equipment¦boot¦exchange¦disposal¦asset retirement | 2 | What to put in the cost, how to spread it, and what to do when it is sold, traded or worth less.
## The rule for cost
* Everything needed to get it **to the place and condition for use**.
| Land | Land improvements | Building | Equipment |
| Price, title and legal fees | Fences, paving, lights | Price or cost to build | Price less discounts |
| Clearing and draining | Parking lots | Permits and architect | Freight and insurance on the way |
| Removing an old building, less scrap sold | Sprinklers | Digging the foundation | Installing and testing |
| Back taxes you take on | | | |
| **No depreciation** | **Depreciate** | **Depreciate** | **Depreciate** |
* **Training staff** and **repairing damage** from delivery are expenses.
$ A site costs $400,000. Taking down an old shed costs $22,000 and scrap sells for $3,000. Legal fees are $5,000. // Land = 400,000 + 22,000 - 3,000 + 5,000 = **$424,000**
* **One price for several things**: split by fair value.
$ $600,000 buys land worth $210,000 and a building worth $490,000. // Land = 600,000 x 210/700 = **$180,000** // Building = **$420,000**
## Later costs
Q Does it last longer, do more, or work better? Then add it to the asset. Does it only keep it running? Then expense it.
* **New engine or roof**: capitalize. **Paint and oil**: expense.
## Interest while you build
1. **Average spending** = each payment x the part of the year it was in the project.
2. Multiply by the **project loan's** rate, and for spending above that loan, by the average rate on other debt.
3. Capitalize that, **or the interest really paid if lower**.
$ Payments are $600,000 on January 1 and $400,000 on July 1. A project loan of $500,000 costs 6%, and other debt averages 8%. // Average = 600,000 + 400,000 x 6/12 = 800,000 // Interest = 500,000 x 6% + 300,000 x 8% = 30,000 + 24,000 = **$54,000**
* **Not** for goods made over and over, or an asset already in use. Interest **earned** on idle loan money doesn't reduce it.
## Depreciation
$ A truck costs $50,000, with $5,000 of scrap value, 5 years, 100,000 miles.
| Method | Year 1 | Year 2 | Rule |
| Straight-line | 9,000 | 9,000 | 45,000 / 5 |
| Double-declining | 20,000 | 12,000 | 40% of **book value**, ignore scrap |
| Sum of the years | 15,000 | 12,000 | 45,000 x 5/15, then 4/15 |
| Units, 22,000 then 18,000 miles | 9,900 | 8,100 | $0.45 a mile |
* **Never go below scrap value**, whatever the method.
* **Bought midyear?** Count the months. Double-declining in Year 2 still uses the real book value.
* **New life or new scrap value**: no going back. Spread what is left over the years left.
$ A machine has a book value of $36,000 with 4 years left. It will now last 7 more, with $1,000 of scrap value. // (36,000 - 1,000) / 7 = **$5,000** a year from now on
* **Changing the method** counts as a change in estimate too.
## Getting rid of it
1. Depreciate up to the day it goes.
2. Gain or loss = what you get - book value.
JJ Sold for a gain // Dr Cash 18,000 // Dr Accumulated depreciation 35,000 // Cr Truck 50,000 // Cr Gain on sale 3,000
JJ Scrapped // Dr Accumulated depreciation 35,000 // Dr Loss on disposal 15,000 // Cr Truck 50,000
* **Fire or forced sale**: the insurance money is the price. Record the gain even if you buy a new one.
* **Sold for a note with no interest**: the price is the note's present value.
## Trading one asset for another
* **Most trades**: use fair value, and record the whole gain or loss.
* **No real change in future cash flows** (no commercial substance): losses are recorded now, and gains wait inside the new asset, except that
** if you **receive** cash of under 25% of the deal, record that part of the gain.
** at 25% or more, use fair value.
## Impairment of an asset you keep
1. **Look** only if something happens: a fall in price, damage, a new law, losses.
2. **Test**: is the **undiscounted** cash it will bring less than book value? If not, stop.
3. **Measure**: loss = book value - **fair value**.
| | Asset A | Asset B |
| Book value | 500,000 | 500,000 |
| Undiscounted cash | 520,000 | 470,000 |
| Fair value | 430,000 | 430,000 |
| **Loss** | **0** | **70,000** |
* The new book value is the new cost. **No writing back up.**
## Held for sale
* **All** must be true: management has decided, it can be sold as it is, a buyer is being sought at a fair price, a sale within a year is probable, and the plan won't likely change.
* **Then**: stop depreciating, show it on its own line, and use the **lower** of book value and fair value less cost to sell.
* **If value recovers**: write up, but only as far as past write-downs.
$ Book value $260,000, fair value $240,000, selling cost $10,000. Next quarter fair value is $255,000. // Loss now = 260,000 - 230,000 = **$30,000** // Next quarter = 255,000 - 10,000 = 245,000, a gain of **$15,000**
* **Changed your mind?** Use the lower of what book value would have been with depreciation, and fair value today.
## Duty to clean up later
* A legal duty to remove something: record a **liability at present value** and add it to the asset.
JJ Day one // Dr Oil rig 74,000 // Cr Asset retirement obligation 74,000
JJ Each year, growth at 5% // Dr Accretion expense 3,700 // Cr Asset retirement obligation 3,700
* Also depreciate the $74,000. **Accretion** is an operating cost, not interest.
## Rollforward
| | Cost | Accumulated depreciation |
| Beginning | 900,000 | 310,000 |
| + Bought, or expense | 150,000 | 85,000 |
| - Sold | (120,000) | (95,000) |
| **Ending** | **930,000** | **300,000** |
* **When the list and the ledger differ**, look for repairs capitalized by mistake, assets expensed by mistake, sales not removed, and wrong-year purchases.
! The undiscounted cash decides **whether**. Fair value decides **how much**. Mixing them up is the most common wrong answer.
T intangibles | Intangibles, software and the cloud | far-8 | intangible¦patent¦trademark¦customer list¦amortiz(e|ation|ed) (the|over|of the) ¦software¦cloud¦goodwill¦research¦copyright¦franchise | 2 | Assets with no physical form: which to record, which to amortize, and how each is tested.
## Bought or made at home?
| | Bought | Made inside |
| Patent, brand, list | Record at cost | **Expense** the research and development |
| Legal costs to register, or to **win** a case | Add to the asset | Add to the asset |
| Legal costs of a case you **lose** | Expense, and check the asset | Expense, and check the asset |
| Goodwill | Only when you buy a business | Never |
* **Research and development**: expense. Equipment with **another future use** is an asset, and its depreciation is the research cost.
* **Start-up costs**: expense as you go.
## Does its life end?
| | Limited life | No set end |
| Examples | Patent, copyright, customer list, franchise for 10 years | Trademark renewed for ever, some licenses, goodwill |
| Each year | Amortize | Don't amortize |
| Test | When something happens: **two steps**, like equipment | **At least yearly**: one step, compare fair value and book value |
* **Life** = the shorter of the legal life and the useful life.
$ A patent is bought for $96,000. The law gives it 14 more years, but it will be useful for 8. After 3 years, $15,000 is spent to defend it and the case is won. // Each year = 96,000 / 8 = $12,000. Book value after 3 = 60,000 // New amount = 75,000 / 5 = **$15,000** a year
* **Impairment of goodwill** and other assets with no set end, and software you build, are worked through in **BAR**. For FAR, know which group an asset belongs to.
## Software you buy
* Treat it like equipment: price, setup and testing. **Training and moving data over are expenses.**
## The cloud
Q Can you take the software away and run it yourself without a big penalty? Then it is a license you own. If not, it is a service.
| Cost of a cloud service | Treatment |
| Monthly or yearly fee | Expense over the time you use it |
| Setting up and tailoring it | Capitalize, and spread over the contract's term **with renewals you expect to use** |
| Planning, training, moving data | Expense |
* The spread cost goes on the **same line as the fee**. It is not called amortization of an intangible.
$ A three-year contract costs $24,000 a year, and one three-year renewal is likely. Setup coding costs $54,000 and training $7,000. // Setup cost each year = 54,000 / 6 = $9,000 // First-year expense = 24,000 + 9,000 + 7,000 = **$40,000**
## Digital coins
* Those that meet the rules, such as Bitcoin, are held at **fair value through net income**, on a line apart from other intangibles.
! A trademark can be renewed for ever, so don't amortize it. A copyright can't, so do.
T investments | Bonds and stocks you own | far-9 | available-for-sale¦held-to-maturity¦trading¦unrealized¦equity securit¦amortized cost¦debt securit¦\bbond¦shares (at|bought) | 2 | Three boxes for debt, one main rule for stock, and what to do when value falls.
## Debt: your plan picks the box
| | Trading | Available-for-sale | Held-to-maturity |
| **Plan** | Sell soon | Neither of the others | Keep to the end, and able to |
| **Balance sheet** | Fair value | Fair value | Amortized cost |
| **Change in value** | Net income | **OCI** | Not recorded |
| **Interest** | Net income | Net income | Net income |
| **Credit loss allowance** | No need | Yes, limited | Yes |
## Stock: how much say you have picks the method
| Share owned | Influence | Method |
| Under 20% | Little | Fair value through net income |
| 20% to 50% | Real | Equity method |
| Over 50% | Control | Consolidate |
* These are guides. A 15% owner with a board seat may have real influence.
* **No market price**: you may use cost, less impairment, moved to any price seen in a trade of the same or a similar share.
## The entries for a stock
JJ Buy 500 at $60 // Dr Equity securities 30,000 // Cr Cash 30,000
JJ Year-end price $66 // Dr Equity securities 3,000 // Cr Unrealized gain 3,000
JJ Dividend of $1 // Dr Cash 500 // Cr Dividend income 500
JJ Sell at $64 // Dr Cash 32,000 // Dr Loss 1,000 // Cr Equity securities 33,000
* The loss is measured from the **last fair value**, $66, not from cost.
* **Extra shares** from a stock dividend or split: no income. Spread the cost over more shares.
* **Liquidating dividend**: more than the company's earnings since you bought in. Reduce the investment.
## The entries for a bond
$ A $50,000, 4% bond is bought for $47,000 to earn 6%. Interest is paid yearly. // Income = 47,000 x 6% = 2,820. Cash = 50,000 x 4% = 2,000 // Amortized cost = 47,000 + 820 = **$47,820**. Fair value at year-end is $48,500
J All three boxes: interest // Dr Cash 2,000 // Dr Investment in bonds 820 // Cr Interest income 2,820
J Available-for-sale only // Dr Investment in bonds 680 // Cr Unrealized gain, OCI 680 // 48,500 - 47,820. If trading, the same 680 goes to net income. If held-to-maturity, there is no entry.
* **Order**: amortize first, then move to fair value.
* **Interest built up before you bought it** is a receivable, not part of the cost.
* **Zero-coupon bond**: no cash comes, but interest income still counts.
## Selling an available-for-sale bond
* Gain = price - **amortized cost**. Take what was in AOCI back out.
## When value falls
**Held-to-maturity**: allowance = amortized cost - present value of the cash you expect.
**Available-for-sale**, when fair value is below amortized cost:
1. Will you sell, or probably have to? Take the whole drop to **net income**.
2. If not, split it: the **credit** part goes to net income through an allowance, and the **rest** to OCI.
3. The credit part can't be more than the whole drop.
$ Amortized cost $90,000. Fair value $81,000. Expected cash is worth $85,000 today. // Credit loss = 90,000 - 85,000 = **$5,000** in net income // Rest = 9,000 - 5,000 = **$4,000** in OCI
* If fair value were $87,000, the credit loss would stop at **$3,000**, and OCI would have nothing.
## Moving between boxes
* Always at **fair value** on that day.
| Move | The gain or loss |
| Into trading | Net income now |
| Held-to-maturity to available-for-sale | OCI |
| Available-for-sale to held-to-maturity | Stays in AOCI and is spread over the bond's life |
! "Available-for-sale" is for debt only. If the question describes shares, OCI is a wrong answer.
T equitymethod | Equity method and fair value | far-9 | equity method¦significant influence¦investee¦level [123]¦fair value (option¦hierarch¦measure)¦principal market¦exit price¦observable | 2 | Following an investee's profits, and what "fair value" means.
## When you have real influence
* Usually **20% to 50%** of the votes.
* **Signs of influence**: a board seat, a say in policy, big trades between the two, shared managers, the other owners being small.
* **Signs against**: the investee fights you, a small group runs it, or you can't even get its numbers.
## Four entries
$ A company pays $260,000 for 40% on January 1. The investee earns $90,000 and pays $25,000 of dividends. The price includes $24,000 for equipment worth more than book, with 6 years left.
JJ Buy // Dr Equity method investment 260,000 // Cr Cash 260,000
JJ Share of profit, 40% // Dr Equity method investment 36,000 // Cr Equity in earnings 36,000
JJ Share of dividends // Dr Cash 10,000 // Cr Equity method investment 10,000
JJ Extra depreciation // Dr Equity in earnings 4,000 // Cr Equity method investment 4,000
F Ending investment = beginning + share of income - share of dividends - extra amortization
* 260,000 + 36,000 - 10,000 - 4,000 = **$282,000**. Income on the statement = **$32,000**.
## Where the extra price goes
| Extra paid for | Each year |
| Inventory | Take it off income when the goods are sold |
| Building or equipment | Depreciate it |
| Land | Nothing |
| Goodwill | Nothing |
## Special cases
* **Bought during the year**: count only the income since then.
* **Reaching influence later**: add the new cost and start the equity method **from that day**. Don't restate.
* **Losing influence**: stop, and carry it at fair value from that day.
* **Losses**: stop at zero unless you have promised support. Resume when later profits cover the losses you skipped.
* **Preferred stock** has no vote, so its dividends are plain income.
* **Impairment**: write down only if the fall in value is **other than temporary**. No writing back up.
| Same facts | Fair value method | Equity method |
| Investee earns money | Nothing | Income |
| Investee pays a dividend | Income | Reduces the investment |
| Share price moves | Net income | Nothing |
## What fair value is
* The price to **sell** an asset, or to pass on a debt, in an **orderly** trade between willing, informed parties **today**. It is an exit price.
* Use the **principal market** (the busiest one you can reach). If there is none, use the **most advantageous**: the best price after all costs.
* **Transaction costs** help you pick the most advantageous market, but never reduce the fair value. **Transport costs** do.
$ No main market. Market A pays $52, with $5 of deal costs and $2 of transport. Market B pays $50, with $1 and $2. // Net: A = 52 - 5 - 2 = 45. B = 50 - 1 - 2 = 47. So use B // Fair value = 50 - 2 = **$48**
* **Property and equipment**: assume the **best use** a buyer could make of it, not your own use.
## Three levels of inputs
| Level | Input | Example |
| **1** | Quoted price for the **same** item in a **busy** market | A listed share |
| **2** | Something else you can observe | The same item in a quiet market, or a similar item |
| **3** | Your own estimates | A forecast of cash flows |
* The **lowest** important input sets the level for the whole amount.
* **Three approaches**: market, income (present value) and cost (what it would take to replace).
* **Level 3 needs the most disclosure**, including a rollforward for public companies.
## Fair value option
* You may choose fair value for most financial assets and debts, **one at a time**, on day one, and you can't go back.
* Not for a subsidiary you consolidate, pensions or leases.
* Changes go to **net income**, except changes from your **own credit** on your debts, which go to OCI.
! A dividend is never income under the equity method. If you see it in an answer choice's income, cross it out.
T payables | Payables and accrued costs | far-10 far-11 | accru¦payable¦vacation¦payroll¦bonus¦warrant¦severance¦termination¦unrecorded¦self-insur | 2 | Bills, wages, vacations, bonuses, warranties and closing costs: what you owe at midnight on December 31.
## Accounts payable
* You owe it when you **own the goods** or have **had the service**, not when the bill comes.
JJ Gross method, 2/10, n/30 // Dr Inventory 8,000 // Cr Accounts payable 8,000
JJ Net method // Dr Inventory 7,840 // Cr Accounts payable 7,840
JJ Gross: paid in time // Dr Accounts payable 8,000 // Cr Cash 7,840 // Cr Inventory 160
JJ Net: paid late // Dr Accounts payable 7,840 // Dr Discounts lost 160 // Cr Cash 8,000
* **Net method** puts a light on discounts you failed to take.
## Finding bills nobody recorded
Q When was the work done or the goods received? Ignore the date of the bill and the date of payment.
| Found in January | December 31 |
| A bill for December's cleaning | Add |
| Goods received December 29, bill January 4 | Add |
| Goods shipped to us FOB destination, arrived January 3 | Leave out |
| Rent for January | Leave out |
| A check dated December 31, mailed January 5 | Add back to payables and cash |
| A supplier with a **debit** balance | Move to receivables |
$ The ledger shows $92,000. A $4,300 December repair was not recorded. A $6,000 machine part was recorded but arrived January 2, FOB destination. A $1,700 check was held until January. // 92,000 + 4,300 - 6,000 + 1,700 = **$92,000**. The errors cancel, but each still needs its own fix.
## Wages and payroll taxes
$ Staff earn $15,000 for a five-day week, paid on Friday. The year ends on Tuesday. // Accrue 15,000 x 2/5 = **$6,000**
JJ Pay of $40,000, with $6,000 income tax withheld // Dr Wage expense 40,000 // Cr Social Security and Medicare payable 3,060 // Cr Income tax withheld 6,000 // Cr Cash 30,940
JJ The employer's own share // Dr Payroll tax expense 3,060 // Cr Social Security and Medicare payable 3,060
* **Withheld money** is not an extra cost. It was always part of the $40,000.
* **The employer's match** (7.65%) and unemployment tax are extra costs.
## Vacation and sick days
* Accrue if **all four** are true: earned by work already done, it **carries over or must be paid out**, payment is probable, and you can estimate it.
* **Sick pay** that only carries over: you may choose. If it is paid out on leaving, accrue it.
$ Ten workers each carry 4 unused days. Pay is $200 a day. One day in ten is expected to be lost. // 40 days less 4 = 36 days // 36 x 200 = **$7,200**
## Bonuses
$ The bonus is 10% of income **after** the bonus. Income before it is $330,000. Ignore tax. // B = 10% x (330,000 - B), so 1.10 B = 33,000 // B = **$30,000**
* **Bonus for staying**: spread it over the time the person must stay.
## Warranties
JJ Year of sale: 3% of $500,000 // Dr Warranty expense 15,000 // Cr Warranty liability 15,000
JJ Repairs made // Dr Warranty liability 6,200 // Cr Cash 6,200
* Ending liability = 0 + 15,000 - 6,200 = **$8,800**. Repairs are not the expense.
* **A warranty sold on its own** is revenue, spread over the time it covers.
## Coupons and gift cards
* **Coupons and prizes**: estimate how many will come back, and record the cost with the sale.
* **Gift cards**: a liability. Recognize the part that will never be used in step with the cards that are used.
## Insuring yourself
* Record losses that **have happened** by year-end, even if not yet reported. Never save up for ordinary future losses.
## Closing a site
| Cost | When |
| One-time severance, no need to stay past the notice period | When the plan is told to staff |
| One-time severance, must stay longer | Spread over the time they must work |
| Severance under an existing plan | When probable and can be estimated |
| Ending a contract early | When you tell the other side, or stop using what it gives |
| Moving and retraining | As it happens |
* A board's decision alone creates no liability.
## Rollforward
F Ending = beginning + expense or purchases - cash paid
! A dividend becomes a payable when it is **declared**. Unpaid cumulative dividends that were never declared are only a note.
T notes | Notes, changed loans and covenants | far-10 far-15 | \bnote payable¦notes payable¦covenant¦troubled¦modif¦extinguish¦installment¦line of credit | 2 | Loans from the first payment to the last, what happens when the terms change, and the promises made to the lender.
## A loan paid in equal amounts
F Interest = balance x rate x time. The rest of the payment is principal.
$ A $100,000, 7% loan is paid with $24,389 at each year-end for 5 years.
| Year | Interest | Principal | Balance |
| 1 | 7,000 | 17,389 | 82,611 |
| 2 | 5,783 | 18,606 | 64,005 |
| 3 | 4,480 | 19,909 | 44,096 |
JJ First payment // Dr Interest expense 7,000 // Dr Note payable 17,389 // Cr Cash 24,389
JJ Year-end falls 3 months after it // Dr Interest expense 1,446 // Cr Interest payable 1,446
* 82,611 x 7% x 3/12 = 1,446.
* **Current part** after the first payment = next year's **principal**, $18,606. **Noncurrent** = $64,005.
* Interest falls and principal rises with each payment.
## No interest, or far too little
* Record the asset at its fair value, or at the note's **present value** at a normal rate. The gap is a discount, and becomes interest.
$ A truck is bought with a $30,000 note, no interest, due in 2 years. The normal rate is 8%. // Present value = 30,000 x 0.8573 = **$25,719** // First-year interest = 25,719 x 8% = **$2,058**
## Costs of borrowing
* **Bank and legal fees** to get a loan reduce its carrying amount and are spread over its life.
* **Fees for a line of credit** may be an asset, spread over the life of the line.
## The terms change: which path?
1. **Is the borrower in trouble, and did the lender give way?** Troubled debt restructuring.
2. **If not**, compare present values **at the old rate**. Is the change **10% or more**?
** Yes: the old loan is gone (**extinguishment**). Record the new one at fair value, with a gain or loss.
** No: it is only changed (**modification**). No gain or loss. Find a new rate.
* **Fees paid to the lender** count in the 10% test. **Fees to lawyers** in a modification are expensed.
$ The old loan has $200,000 left. At the old rate, the new payments are worth $184,000 and a $5,000 fee goes to the lender. // 184,000 + 5,000 = 189,000. Change = 11,000 / 200,000 = **5.5%**, so it is a modification
## Troubled debt, for the borrower
| The lender | The borrower records |
| Takes **property** instead | Gain or loss to bring the property to fair value, **and** a gain on the debt |
| Takes **stock** instead | Stock at fair value, and a gain on the debt |
| Changes the terms, and total future payments are **below** the carrying amount | Cut the debt to the total payments. A gain, and no interest afterwards |
| Changes the terms, and total payments are **above** it | No gain. A new, lower rate |
* **Use plain totals**, not present values, for the last two.
$ A borrower owes $80,000 plus $6,000 of interest. The bank accepts land with a book value of $55,000 and a fair value of $68,000. // Gain on the land = 68,000 - 55,000 = **$13,000** // Gain on the debt = 86,000 - 68,000 = **$18,000**
* **Lenders** no longer have a separate rule for troubled loans. They use the expected credit loss model.
## Covenants
* Promises in the loan contract, such as "keep the current ratio at 1.5 or more".
1. Read how the **contract** defines each number. It may differ from GAAP.
2. Work it out.
3. Compare: is it a **floor** or a **ceiling**?
4. If broken, is there a waiver or time to fix it? If not, the loan is **current**.
$ Debt may be no more than 3.0 times EBITDA. Debt is $1,240,000. Net income $210,000, interest $70,000, tax $60,000, depreciation and amortization $80,000. // EBITDA = 210,000 + 70,000 + 60,000 + 80,000 = $420,000 // 1,240,000 / 420,000 = **2.95**, so it passes // Room to borrow = 420,000 x 3 - 1,240,000 = **$20,000**
* **Moving a loan to current** can break the current ratio covenant on another loan.
! The present value test is for borrowers who are **not** in trouble. The plain total test is for those who are.
T bonds | Bonds payable | far-10 | bond | 2 | Price it, spread the discount or premium, and close it out early or on time.
## Two rates
| | Stated (coupon) rate | Market (effective) rate |
| Used for | The **cash** paid | The **price** and the **interest expense** |
| Changes? | Never | Fixed for this bond on the day it is sold |
* **Put the two rates side by side**, and you know which way everything goes:
| Market rate is | Bond sells at | Expense against cash | Carrying amount |
| Above the stated rate | A **discount** | More than cash | Climbs to face |
| Below it | A **premium** | Less than cash | Falls to face |
| Equal | Face | Same | Flat |
## Pricing
F Price = face x single-sum factor + cash interest x ordinary annuity factor, both at the market rate
* **Paid twice a year**: halve both rates and double the periods.
$ $400,000, 6%, 4-year bonds with yearly interest are sold to yield 7%. // Face = 400,000 x 0.76290 = 305,160 // Interest = 24,000 x 3.38721 = 81,293 // Price = **$386,453**, a discount of 13,547
* **"Sold at 96"** means 96% of face.
## The table
| Year | Expense at 7% | Cash | Spread | Carrying amount |
| 0 | | | | 386,453 |
| 1 | 27,052 | 24,000 | 3,052 | 389,505 |
| 2 | 27,265 | 24,000 | 3,265 | 392,770 |
| 3 | 27,494 | 24,000 | 3,494 | 396,264 |
| 4 | 27,736 | 24,000 | 3,736 | 400,000 |
JJ Sell them // Dr Cash 386,453 // Dr Discount on bonds payable 13,547 // Cr Bonds payable 400,000
JJ First interest // Dr Interest expense 27,052 // Cr Discount on bonds payable 3,052 // Cr Cash 24,000
* The last year is rounded so it lands on face.
* **All the interest over the life** = 96,000 cash + 13,547 discount = **$109,547**.
* **Straight-line** (13,547 / 4 = 3,387 a year) is allowed only if the result is about the same.
## The year ends between payments
* Accrue expense for the months gone, and split it the same way.
## Costs of selling the bonds
* Printing, legal and underwriting costs reduce the carrying amount and are spread as interest.
F Carrying amount = face + premium left - discount left - issue costs left
## Sold between interest dates
* The buyer pays you the interest built up since the last date, and gets it back at the next payment. It is a **liability**, not income.
$ $300,000 of 8% bonds, interest on January 1 and July 1, are sold at face on March 1. // Built-up interest = 300,000 x 8% x 2/12 = **$4,000** // Cash received = **$304,000** // July 1 pays 12,000, and expense is only 12,000 - 4,000 = **$8,000**
## Paying it off early
1. Bring the interest and the spreading up to date.
2. Gain or loss = carrying amount - price paid.
$ After Year 2, the $400,000 bonds above are bought back at 101. // Carrying amount 392,770. Price = 404,000 // Loss = 404,000 - 392,770 = **$11,230**
J Buy them back // Dr Bonds payable 400,000 // Dr Loss on extinguishment 11,230 // Cr Discount on bonds payable 7,230 // Cr Cash 404,000
* **Part only**: take the same share of the discount and costs.
* The loss is ordinary, in continuing operations.
## Extras attached to a bond
| Feature | How to record the sale |
| **Convertible** | All debt. Nothing goes to equity |
| **Warrants that come off** | Split the cash by relative fair value |
| **Warrants that don't come off** | All debt |
$ $100,000 of bonds with detachable warrants sell for $103,000. Alone, the bonds are worth $96,000 and the warrants $4,000. // Warrants = 103,000 x 4/100 = **$4,120** // Bonds = $98,880, a discount of $1,120
* **Only one value known?** Give it that value, and the other gets the rest.
* **When holders convert**: move the carrying amount to stock and paid-in capital. No gain or loss.
J $50,000 bonds, carrying amount $48,500, become 1,000 shares, par $5 // Dr Bonds payable 50,000 // Cr Discount on bonds payable 1,500 // Cr Common stock 5,000 // Cr Additional paid-in capital 43,500
## Kinds of bond
* **Term**: all due on one day. **Serial**: due in parts.
* **Debenture**: no property behind it. **Secured**: backed by property.
* **Callable**: the company may pay early. **Convertible**: the holder may swap it for stock.
! Interest expense uses the **carrying amount and market rate**. Cash uses the **face and stated rate**. Never cross them.
T equity | Stockholders' equity | far-11 | treasury stock¦stock dividend¦stock split¦paid-in capital¦retained earnings¦par¦dividend¦preferred¦partner¦common stock | 2 | Issuing, buying back, dividends and splits, plus owners' accounts in partnerships and S corporations.
## The accounts
* **Paid in by owners**: common stock, preferred stock, additional paid-in capital (APIC).
* **Earned**: retained earnings.
* **Other**: accumulated OCI, treasury stock (a minus), noncontrolling interest.
* **Count the right shares**:
| Shares | Meaning |
| **Authorized** | The most the charter allows |
| **Issued** | Sold at some time |
| **Outstanding** | Issued - treasury. These get dividends and count in EPS |
* **No deal in its own stock** ever gives a company a gain or loss.
* **Stock that must be bought back** on a fixed date is a **liability**.
## Selling stock
JJ 2,000 shares at $18, par $1 // Dr Cash 36,000 // Cr Common stock 2,000 // Cr Additional paid-in capital 34,000
JJ 500 shares for land worth $9,500 // Dr Land 9,500 // Cr Common stock 500 // Cr Additional paid-in capital 9,000
* **For goods or property**: use the fair value of the shares, or of what comes in if that is clearer.
* **Costs of selling the stock** reduce APIC.
* **Common and preferred sold together**: split by relative fair value.
* **Promise to buy shares later** (subscription): what is still owed is usually a **minus in equity**, not an asset.
## Treasury stock
$ 1,000 shares first sold at $15, par $1, are bought back at $20. Then 300 are sold at $26 and 300 at $12.
| Step | Cost method | Par value method |
| Buy 1,000 at $20 | Treasury 20,000 | Treasury 1,000, APIC 14,000, retained earnings 5,000 |
| Sell 300 at $26 | Treasury 6,000, APIC +1,800 | Treasury 300, APIC +7,500 |
| Sell 300 at $12 | Treasury 6,000, APIC -1,800, retained earnings -600 | Treasury 300, APIC +3,300 |
JJ Cost method: sell at $26 // Dr Cash 7,800 // Cr Treasury stock 6,000 // Cr APIC, treasury stock 1,800
JJ Cost method: then sell at $12 // Dr Cash 3,600 // Dr APIC, treasury stock 1,800 // Dr Retained earnings 600 // Cr Treasury stock 6,000
* **Total equity** is the same under both methods.
* **Retained earnings can go down** in these deals, and never up.
## Dividends: the dates
| Date | Entry |
| **Declared** | Debit retained earnings, credit dividends payable |
| **Record** | None. It only fixes who gets paid |
| **Paid** | Debit dividends payable, credit cash |
## Kinds of dividend
| Kind | Amount taken from retained earnings |
| Cash | Cash |
| Property | **Fair value**, with a gain or loss on the property first |
| Small stock dividend (under 20% to 25%) | **Market value** |
| Large stock dividend | **Par** |
| Liquidating | The part above retained earnings comes from **APIC** |
JJ Property: land, cost 30,000, worth 42,000 // Dr Retained earnings 42,000 // Cr Land 30,000 // Cr Gain 12,000
JJ 10% stock dividend: 10,000 shares, par $1, price $14 // Dr Retained earnings 14,000 // Cr Common stock 1,000 // Cr Additional paid-in capital 13,000
## Split or stock dividend?
| | 2-for-1 split | Stock dividend |
| Shares | Double | More |
| Par | Halved | Same |
| Retained earnings | Same | Down |
| Total equity | **Same** | **Same** |
| Entry | None, only a note | Yes |
## Sharing cash between preferred and common
1. **Unpaid years** (if cumulative) go to preferred first.
2. Then **this year's** preferred dividend.
3. The rest goes to common, unless preferred **participates**.
$ 5,000 shares of 6%, $100 par, cumulative preferred. No dividend last year. This year $95,000 is declared. // Each year = 5,000 x 100 x 6% = 30,000 // Preferred = 30,000 + 30,000 = **$60,000** // Common = **$35,000**
## Retained earnings
F Ending = beginning, corrected for old errors + net income - dividends - treasury stock and retirement charges
* **Set aside (appropriated)**: still retained earnings, just labeled. No cash moves.
## Book value per share
F (Total equity - preferred stock at its call price - unpaid preferred dividends) / common shares outstanding
## Owners' accounts in a partnership or S corporation
F Ending capital = beginning + money put in + share of income - share of losses - money taken out
* **Property put in** counts at fair value in the books.
* **Partnerships** follow their agreement: interest and salaries first, then the split of what is left.
$ Ana and Ben earn $90,000. Ana gets a $30,000 salary. Each gets 5% on capital of $200,000 and $100,000. The rest is split equally. // Left = 90,000 - 30,000 - 10,000 - 5,000 = 45,000 // Ana = 30,000 + 10,000 + 22,500 = **$62,500** // Ben = 5,000 + 22,500 = **$27,500**
* These entities usually record **no income tax**. The owners pay it.
* **Stock pay for employees** is tested in BAR.
! Dividends go on shares **outstanding**. If the company holds treasury stock, take it out before you multiply.
`);
