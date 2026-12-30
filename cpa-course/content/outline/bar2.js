/* BAR study outline, technical accounting and reporting. Our own words and numbers */
COURSE.outline('BAR',String.raw`
T goodwillb | Goodwill and other assets with no set life | bar-4 | goodwill¦indefinite¦impair¦trade name | 2 | Test for lost value, in the right order, and never write it back up.
## What is not amortized
Goodwill, trade names and licenses that renew for ever, and research bought in a business combination until it is finished or dropped.
* **Private companies** may choose to amortize goodwill over 10 years or less.
## When to test
At least **once a year**, on the same date, and whenever something suggests a loss: falling sales, lost customers, a lower share price, new laws, key people leaving, plans to sell the unit.
## Step zero (your choice)
Is it **more likely than not** (over 50%) that fair value is below carrying amount? If no, stop. You may skip this and go to the numbers.
## Goodwill: one step
F Loss = carrying amount of the reporting unit - its fair value, limited to the goodwill
$ Unit's carrying amount $5,200,000, goodwill inside it $700,000, fair value $4,800,000. // Loss = **$400,000**. Goodwill left $300,000 // If fair value were $4,300,000: the gap is 900,000, but the loss stops at **$700,000**
J Record the first case // Dr Loss on impairment of goodwill 400,000 // Cr Goodwill 400,000
## Other assets with no set life
F Loss = carrying amount - fair value
$ License carried at $610,000, fair value $540,000, undiscounted cash flows $900,000. // Loss **$70,000**. The cash flows do not matter here
## Compare the three tests
| Asset | Test |
| **With** a set life (patent, machine) | Two steps: undiscounted cash flows, then fair value |
| **No** set life (trade name) | One step: fair value |
| **Goodwill** | One step, for the whole **reporting unit** |
## Order when several are tested
1. Inventory, receivables and assets with no set life.
2. Long-lived assets.
3. **Goodwill last**, since the other losses lower the carrying amount first.
* If a trade name **gets** a set life, test it, then amortize it from now on.
* Goodwill is given to reporting units on the purchase date. A unit with zero or negative carrying amount has no loss, but its goodwill is disclosed.
! No loss on assets held for use, or on goodwill, is **ever reversed** under U.S. GAAP.

T softw | Software: to sell, to use, or in the cloud | bar-6 | software¦technological feasib¦application development¦cloud | 2 | Why the software was made decides which costs become an asset.
## To sell, lease or market
| Stage | Treatment |
| Before **technological feasibility** (plan or working model) | R&D **expense** |
| From then until ready for customers | **Capitalize** |
| Copies, packaging | Inventory |
| Upkeep and support | Expense |
F Amortize the greater of: capitalized cost x this year's revenue / total expected revenue, or straight-line
$ Capitalized $600,000, 5 years. Year 1 revenue $900,000 of $3,000,000 expected. // Revenue share 30% = 180,000. Straight-line = 120,000. Take **$180,000** // Left: 420,000. If net realizable value is $390,000, write off **$30,000** more
* The loss is not reversed later.
## For your own use
| Stage | Treatment |
| **Preliminary**: compare options | Expense |
| **Application development**: design, code, install, test | **Capitalize** |
| **After** it is in use: training, upkeep | Expense |
| **Upgrade** that adds something it could not do before | Capitalize |
* Capitalize: outside fees, pay for staff who work on it directly, and interest. **Not**: training, general overhead, most data conversion.
* Amortize straight-line from when it is **ready for use**, even if no one uses it yet.
$ Choosing a system $25,000, coding $310,000, testing $40,000, training $30,000, moving old data $15,000. // Asset = 310,000 + 40,000 = **$350,000**. Expense 70,000
## In the cloud
You rent it, so there is no software asset. **Set-up** costs follow the own-use rules. Spread them over the contract term, on the **same line** as the fee, not as amortization expense.
## What changes next
**ASU 2025-06** drops the stages for own-use software. Start to capitalize once management has approved and will pay for it, and it is **probable** it will be finished and used. It applies to years that begin after December 15, 2027. Early use is allowed.
! For software to **sell**, coding before feasibility is an expense. For your **own** use, coding is an asset.

T rnd | Research and development | bar-6 bar-4 | research and dev¦R&D¦lab¦in-process¦prototype | 2 | Which costs count, and when a research cost becomes an asset.
## The rule
**Expense as incurred.** The future benefit is too uncertain.
| Counts as R&D | Does not |
| Lab research, looking for uses | Routine testing in production |
| Design and test of **prototypes** | Fixing problems in production |
| Pilot plant, too small to sell from | Small seasonal changes in design |
| Staff, materials, a fair share of overhead | **Market research** |
| Research bought from others | Legal work to file or defend a patent |
## Equipment and materials
| Other future use? | Treatment |
| **Yes** | Asset. Its **depreciation** is R&D expense |
| **No** | R&D expense at once |
$ Lab pay $340,000. Prototype $85,000. Tester for this project only $60,000. Microscope for many projects $120,000, 6 years, bought January 1. Quality checks in the factory $45,000. Patent lawyer $18,000. // R&D = 340 + 85 + 60 + 20 = **$505,000** // Quality checks go to production, and the lawyer to the patent
## Who pays?
| Case | Treatment |
| You pay another firm to do it | **R&D** expense |
| A customer pays you, win or lose | Not R&D: a cost of that contract |
| Investors pay, and you must **pay them back** whatever happens | A loan. Your cost is R&D expense |
* **Advance** payments for future research are an asset until the work is done.
## Bought research
| Bought through | Treatment |
| A **business combination** | Asset with no set life, at fair value, until finished or dropped |
| An **asset purchase**, no other use | Expense |
* When finished, start to amortize it. When dropped, write it off.
! Total R&D expense for the year must be **disclosed**.

T revadv | Revenue: contracts, price and timing | bar-6 | revenue¦variable¦bonus¦contract¦performance obligation¦most likely¦financing | 2 | The five steps on contracts with twists.
## Five steps
1. **Contract**: approved, rights and payment terms clear, commercial substance, collection **probable**.
2. **Performance obligations**: goods or services that are distinct.
3. **Price**, with variable amounts.
4. **Allocate** by stand-alone selling prices.
5. **Recognize** as control passes.
## Is it distinct?
Two tests, **both** needed: the customer can use it alone or with things easily bought, **and** the promise is separate from the others in the contract. Bricks and labor for one wall are a single promise.
## Variable price
| Method | Best when |
| **Expected value**: weigh by chance | Many similar contracts, many outcomes |
| **Most likely amount** | Two outcomes: bonus or none |
* Include it only if a big reversal later is **not probable** (the constraint).
$ Fee $400,000. Bonus: 50% chance of $60,000, 30% of $30,000, 20% of nothing. // Expected value = 30,000 + 9,000 = 39,000. Price **$439,000**
* Sales-based and usage-based **royalties** on licenses: wait until the sale or use happens.
## Allocate
$ Machine $90,000 and two years of service $30,000 if sold alone. Bundle price $108,000. // Machine 108 x 90 / 120 = **$81,000**. Service **$27,000**, or 13,500 a year
## Over time or at a point?
Over time if **any one** is true: the customer gets the benefit as you work; you improve something the customer controls; or it has **no other use** to you and you can bill for work done.
$ Contract $2,000,000. Cost to date $600,000, still to spend $900,000. // 600 / 1,500 = 40%. Revenue **$800,000**, profit 200,000 // If total cost rose to $2,150,000: record the **whole** loss of 150,000 now
## Changes to a contract
| The change adds | Treat as |
| Distinct goods at their normal price | A **new**, separate contract |
| Distinct goods at another price | End the old contract, start a new one for what is left |
| Goods that are not distinct | Part of the old one: **catch up** now |
## Data that looks wrong
Sales piled on the last days, round amounts, many January returns, sales to new customers with long terms, revenue with no shipping record.
! Low credit quality is judged in **step 1**. A bad debt later is an **expense**, not a cut in revenue.

T revspecial | Revenue: licenses, agents, buybacks and more | bar-6 | license¦principal¦agent¦consign¦repurchase¦warrant¦refund¦gift card¦revenue ¦returns¦customer | 2 | Contracts where the first look at who, what and when is often wrong.
## Principal or agent
| | **Principal** | **Agent** |
| Before the sale | **Controls** the goods | Arranges the sale |
| Revenue | **Gross** price | Its **fee** |
| Signs | Main duty to deliver, holds stock, sets the price | None of these |
$ A website sells tickets for $250 and passes $220 to the airline. It never holds a seat. // Revenue **$30**
## Licenses
| Kind | Example | When |
| **Functional**: works as it is | Software, a film | At a **point in time**, once the customer can use it |
| **Symbolic**: worth depends on what you keep doing | Team logo, brand | **Over time** |
## Buyback terms
| Term | Result |
| You **must** or **may** buy back for **less** than the price | **Lease** |
| You must or may buy back for the price **or more** | **Loan** |
| The **customer** may sell it back at a low price it is unlikely to use | Sale with a right of return |
$ Sell for $100,000, agree to buy back for $108,000 in a year. // No sale. A loan with **$8,000** of interest
## Others
| Case | Rule |
| **Right of return** | Revenue only for what you expect to keep. Refund liability, and an asset for goods coming back |
| **Warranty**: works as promised | Cost and liability, not a separate promise |
| **Warranty**: extra service, or sold apart | A separate **performance obligation** |
| **Consignment** | When the dealer sells it |
| **Bill and hold** | Good reason for it, goods set apart, ready, and you cannot use them |
| **Gift cards** | Revenue when used. Unused share in line with use |
| **Material right**: a discount others do not get | A separate obligation |
| **Paying the customer** | Cut in revenue, unless for a distinct service at fair value |
$ 2,000 units at $50, cost $30, 5% likely to come back. // Revenue = 1,900 x 50 = **$95,000**. Refund liability 5,000. Cost of sales 57,000. Asset for returns 3,000
## Costs of a contract
* **Commission** that is paid only if you win: capitalize (or expense if the term is one year or less). Bid costs paid either way: expense.
! Agent or principal depends on **control**, not on who collects the cash.

T stockpay | Stock compensation | bar-5 | option¦grant¦vest¦share-based¦appreciation right¦award¦cash-settled | 2 | Value it once or value it each year: shares or cash decides.
## Equity or liability?
| | **Equity** award | **Liability** award |
| Settled in | Shares | **Cash** |
| Examples | Options, restricted shares | Cash-settled appreciation rights |
| Measure | Fair value on the **grant date** | Fair value at **each** balance sheet date |
| Spread over | The service period | The service period, with catch-up |
| Credit | Additional paid-in capital | Liability |
* **Grant date**: terms are agreed, approved, and both sides understand them.
## Options, start to end
$ January 1: 12,000 options, strike $20, fair value $5, vest over 3 years. // Cost 60,000, or **$20,000** a year
J Each year // Dr Compensation expense 20,000 // Cr Additional paid-in capital: options 20,000
J All are used in Year 4 (par $1) // Dr Cash 240,000 // Dr Additional paid-in capital: options 60,000 // Cr Common stock 12,000 // Cr Additional paid-in capital 288,000
* If they **expire** after vesting: move 60,000 to ordinary paid-in capital. The expense **stays**.
## Workers who leave
Before vesting: **reverse** what was recorded for them. You may estimate this in advance or record it as it happens.
$ End of Year 2: 10% leave. // Cost now 54,000 x 2/3 = 36,000, less 20,000 = **$16,000** in Year 2
## Conditions
| Kind | Example | Effect |
| **Service** | Stay 3 years | Spread the cost |
| **Performance** | Reach $5 million of sales | Expense only if **probable**; reverse if missed |
| **Market** | Share price reaches $60 | Already in the fair value. **No** reversal if missed |
## Cash-settled rights
$ 5,000 rights, vest over 2 years. Fair value: Year 1 $8, Year 2 $11. // Year 1: 40,000 x 1/2 = **$20,000** // Year 2: 55,000 - 20,000 = **$35,000**
* After vesting, keep adjusting until they are paid.
## Vesting in steps
**Graded vesting** (a third each year): treat as separate awards, or straight-line if only service is needed.
* **Modified** award: add any **rise** in fair value caused by the change.
* **Private companies** may use a simple estimate of volatility, or intrinsic value for liability awards.
! A lower share price after the grant date does **not** cut the cost of an equity award.

T buscomb | Buying a business: price and goodwill | bar-4 | acqui¦combination¦bargain¦contingent¦goodwill¦legal fees¦measurement period¦buyer pays¦for 75%¦for \b80%\b | 2 | What you paid, what you got, and what to do with the difference.
## Business or a group of assets?
If nearly all the value sits in **one** asset or a group of similar ones, it is an **asset purchase**.
| | Business | Assets |
| Deal costs | Expense | Part of the cost |
| Goodwill | Yes | **No**: spread the cost by fair values |
| Research bought | Asset | Expense if no other use |
## Four steps
1. Find the **acquirer**: who gets control?
2. Set the **acquisition date**.
3. Record identifiable assets, liabilities and any noncontrolling interest at **fair value**.
4. Record **goodwill** or a **bargain gain**.
F Goodwill = price + noncontrolling interest + earlier stake, all at fair value - net identifiable assets at fair value
$ Cash $700,000, own shares worth $500,000, a promise of more later worth $60,000, for 90%. The other 10% is worth $135,000. Assets at fair value $1,900,000, liabilities $730,000. // Total 1,395,000 - 1,170,000 = **$225,000** goodwill
## What is part of the price?
| Item | Treatment |
| Cash, shares, debt taken on | In the price, at fair value |
| **Contingent** payment | In the price at fair value on day one |
| Lawyers, advisers | **Expense** |
| Cost to issue shares | Cut paid-in capital |
| Cost to issue debt | Cut the debt |
| Pay for **staying** as an employee | Later compensation cost |
## Things sellers often leave off their books
Customer lists, trade names, patents, technology, good leases. Record those that come from a contract or could be sold apart. **Not** the workforce: that is in goodwill.
* **Exceptions** to fair value: deferred tax, leases, pensions, and contract assets and liabilities (use the revenue rules).
## Afterwards
| Event | Treatment |
| New **facts about the acquisition date**, within **one year** | Adjust goodwill |
| Later events, such as meeting a target | Income |
| Contingent payment that is a **liability** | Fair value each period, through **income** |
| Contingent payment in **equity** | Leave it |
* **Bargain**: check everything again, then record a **gain**.
* **In steps**: bring the earlier stake to fair value, gain or loss in income.
! Earning a target after the deal is **not** a measurement period change. Goodwill stays.

T consday1 | Consolidation: day one and each year | bar-4 | consolidat¦noncontrolling¦subsidiary¦parent's¦stockholders' equity | 2 | Take out the investment and the subsidiary's equity, bring in fair value.
## Who consolidates?
Over **50%** of the votes, or the main beneficiary of a **variable interest entity**. Not if control is lost, for example in bankruptcy.
## Day-one entry
Ana buys 80% of Ben for $960,000. The other 20% is worth $240,000. Ben's equity on its books is $900,000. A building is worth $150,000 more (15 years). A brand (no set life) is worth $50,000.
$ Total value 1,200,000. Net assets at fair value = 900 + 150 + 50 = 1,100,000. Goodwill **$100,000**
J On the worksheet only // Dr Ben's common stock and retained earnings 900,000 // Dr Building 150,000 // Dr Brand 50,000 // Dr Goodwill 100,000 // Cr Investment in Ben 960,000 // Cr Noncontrolling interest 240,000
## What the group shows on that date
| Item | Amount |
| Assets and liabilities | Ana's at book + Ben's at **fair value** + goodwill |
| Common stock, retained earnings | **Ana's only** |
| Noncontrolling interest | In **equity**, on its own line |
## One year later
$ Ben earns $140,000 and pays dividends of $40,000. Extra depreciation 150,000 / 15 = 10,000. // Adjusted income 130,000: Ana 104,000, others **$26,000** // Noncontrolling interest = 240,000 + 26,000 - 8,000 = **$258,000**
| On the income statement | |
| Revenue and expense | 100% of both, from the purchase date |
| Consolidated net income | Ana's own + Ben's adjusted |
| Split below | Share of the parent, share of the others |
* **Dividends**: those to Ana cancel. Those to the others cut noncontrolling interest.
* Whether Ana keeps the investment at cost or by the equity method on her own books, the group's result is the same.
* **Year-ends** may differ by up to about three months, with major events adjusted or disclosed.
! Take **100%** of the subsidiary's assets and income, then show the outside share. Never add only 80%.

T interco | Removing deals inside the group | bar-4 | intercompany¦upstream¦unsold¦sells goods¦sells inventory¦sold it a machine¦eliminat¦gain¦90%-owned | 2 | A group cannot profit from itself: stock, equipment, bonds and loans.
## The basics
Remove sales, cost, interest, rent, loans, receivables and dividends between group companies: **100%**, even with outside owners.
## Inventory
$ A 70% subsidiary sells goods to its parent for $200,000, cost $140,000. The parent still has 25%. // Remove sales of 200,000 // Profit not yet real = 25% x 60,000 = **$15,000**
J On the worksheet // Dr Sales 200,000 // Cr Cost of goods sold 185,000 // Cr Inventory 15,000
| Direction | Who bears it |
| **Downstream**: parent to subsidiary | Parent, all |
| **Upstream**: subsidiary to parent | Shared: here 10,500 and 4,500 |
* Next year, when the goods are sold outside, the 15,000 comes back into income.
* **Markup on cost** of 25% = margin on sales of 20%. Read which one is given.
## Equipment
$ On January 1 the parent sells its subsidiary a machine for $90,000. Its carrying amount was $60,000, with 6 years left. // Remove the **30,000** gain and 5,000 a year of extra depreciation // Year 1 income is lower by **$25,000** // After Year 2, the machine is still 20,000 too high on the subsidiary's books
* **Land** has no depreciation. The gain waits until it is sold to an outsider.
## Bonds
One group company buys another's bonds from an **outsider**: for the group, the debt is **retired**.
F Gain or loss = carrying amount of the bonds - price paid
$ Carrying amount $510,000, bought for $522,000. // Loss **$12,000** in the group's income now
* A direct loan between group companies gives no gain. It just cancels.
## Services
Charges for rent or management cancel in revenue and expense. Income does not change.
! Remove the **profit** in closing stock, not the whole transfer price.

T viechange | Variable interest entities and changes in ownership | bar-4 | variable interest¦raises its ownership¦ownership¦control¦primary beneficiary¦common control¦step¦noncontrolling¦VIE | 2 | Control without votes, and buying or selling part of a subsidiary.
## Is it a variable interest entity?
Yes if **any** is true: too little equity to pay its own way; the owners lack power; or the owners do not bear the losses or gains.
## Who consolidates it?
The **primary beneficiary** has **both**:
1. **Power** over the activities that matter most.
2. The duty to absorb large **losses**, or the right to large **benefits**.
$ Luma owns 5% of a leasing company, runs all of its business and guarantees its debt. Banks supplied nearly all the money. // Luma has the power and the losses: it **consolidates**, at 5%
* Look at it again each period, not just once.
* **Private companies** may skip this for entities under **common control**.
* A variable interest: shares, loans, guarantees, some fee and purchase contracts.
## Buying or selling a part
| Change | Treatment |
| 60% to 75%: control **kept** | **Equity** transaction. No gain, goodwill unchanged |
| 75% to 55%: control kept | Equity transaction |
| 60% to 30%: control **lost** | Remove the subsidiary. Remeasure what is left at **fair value**. Gain or loss in **income** |
| 30% to 60%: control **gained** | Remeasure the 30%. Gain or loss in income. Then record the purchase |
$ Noncontrolling interest of 40% is carried at $400,000. The parent buys half of it for $260,000. // Noncontrolling interest falls 200,000. The other **$60,000** cuts the parent's paid-in capital
$ A parent sells 80% of its wholly owned unit for $900,000 and keeps 20%, worth $225,000. Carrying amount of the unit $1,000,000. // Gain = 900 + 225 - 1,000 = **$125,000**
## Common control
Moving a business between two companies with the same owner is **not** a purchase. Use **carrying amounts**.
* **Combined** statements join sister companies that have no parent in the report. Remove deals between them.
! For a variable interest entity, forget the ownership percentage. Look for **power and exposure**.

T translate | Foreign units: translate or remeasure | bar-5 | functional¦translat¦remeasur¦foreign subsidiary¦peso¦in Mexico¦hyperinfl | 2 | Find the functional currency first. It picks the method and where the gain goes.
## Which currency is functional?
| Sign | Local | Parent's |
| Sales market and prices | Local | Set by the world or the parent's market |
| Costs | Local | Mostly from the parent |
| Loans | Local, paid from local cash | From the parent |
| Deals with the parent | Few | Many |
* Prices up about **100% in 3 years**: use the **parent's** currency.
## Two methods
| | **Translate** (local is functional) | **Remeasure** (dollar is functional) |
| Cash, receivables, debts | Current rate | Current rate |
| Inventory, equipment, intangibles | Current rate | **Historical** rate |
| Common stock | Historical | Historical |
| Sales, most expenses | Average | Average |
| Cost of goods sold, depreciation | Average | **Historical** |
| Difference | **OCI** | **Net income** |
~ **"Translate to OCI, remeasure to me"**: remeasurement hits my net income.
## Translate, with a proof
$ Opening net assets 500,000 pesos at $0.060. Income 80,000 at an average of $0.058. Dividends 30,000 paid at $0.057. Closing rate $0.055. // Expected = 30,000 + 4,640 - 1,710 = 32,930 // Actual = 550,000 x 0.055 = 30,250 // Translation **loss $2,680** in OCI
* A foreign currency that **falls** gives a loss if you hold net **assets** there.
## Remeasure
$ Net **monetary** assets of 200,000 pesos all year. The rate goes from $0.060 to $0.055. // Loss = 200,000 x 0.005 = **$1,000** in net income
* If it owes more than it holds in cash and receivables, a falling currency gives a **gain**.
## Three currencies
Books in francs, functional currency euro, parent reports in dollars: **remeasure** francs to euros, then **translate** euros to dollars.
* On **selling** the unit, move the built-up translation amount from OCI to income.
! Retained earnings are never translated at one rate. Roll them: opening + income - dividends.

T fxtrans | Deals in a foreign currency | bar-5 | euros¦pounds¦yen¦foreign currency¦rate was¦spot¦euro rate¦goods for | 2 | You bought or sold in foreign money. Record, update, settle.
## Three dates
1. **Deal date**: record at the spot rate.
2. **Balance sheet date**: update the receivable or payable to the current rate. Gain or loss in **net income**.
3. **Settlement**: another gain or loss for the last change.
* The sale, or the inventory bought, **stays** at the first rate.
| You have | Foreign currency **rises** | Falls |
| **Receivable** | **Gain** | Loss |
| **Payable** | **Loss** | Gain |
## A full example
$ November 10: buy goods for 400,000 kroner at $0.095. December 31: $0.098. January 20: pay at $0.094.
J November 10 // Dr Inventory 38,000 // Cr Accounts payable 38,000
J December 31 // Dr Foreign exchange loss 1,200 // Cr Accounts payable 1,200
J January 20 // Dr Accounts payable 39,200 // Cr Cash 37,600 // Cr Foreign exchange gain 1,600
$ Over both years: gain 1,600 - loss 1,200 = **$400** gain, which is 38,000 - 37,600
## Exceptions: these go to OCI
| Item | Why |
| Hedge of a **net investment** in a foreign unit | It protects something in OCI |
| Long-term loan to a foreign unit with **no plan** to repay | It acts like an investment |
## Add a forward contract
$ The buyer above also agrees on November 10 to buy 400,000 kroner on January 20 at $0.096. On December 31 the forward rate for that date is $0.0985. // Forward gain = 400,000 x 0.0025 = **$1,000**, in net income (no discounting) // It offsets most of the 1,200 loss, with no hedge papers needed
! The rate on the **deal date** fixes the sale or the cost. Later moves never change them.

T derivs | Derivatives: what they are | bar-5 bar-3 | derivative¦forward¦option¦embedded¦notional¦no hedge designation¦net settle¦strike | 2 | Three features, fair value always, and features hidden in other contracts.
## Three features
| Feature | Plain words |
| **Underlying + notional** | A price or rate, times an amount |
| **Little or no** first payment | Less than you would pay for the thing itself |
| **Net settlement** | Can be closed in cash, without delivery |
$ A swap: the underlying is an interest rate, the notional amount is $5,000,000. The 5,000,000 never changes hands
## Kinds
| Kind | Deal |
| **Forward** | Private promise to buy or sell later |
| **Future** | The same, standard, traded, settled daily |
| **Option** | A right, for a premium |
| **Swap** | Trade one stream of payments for another |
## Not treated as derivatives
* **Normal purchases and sales**: goods you will really use, with papers to say so.
* Most insurance, and contracts in the company's **own shares** that belong in equity.
* **New for 2027**: ASU 2025-07 also leaves out many contracts tied to one party's **own operations or activities**, such as a payment due if a drug is approved. It applies to years that begin after December 15, 2026.
## Accounting with no hedge
**Fair value** on the balance sheet, changes in **net income**.
$ Buy a call for $3,000: 1,000 shares at $40. At year-end the market is $44 and the option is worth $5,200. // Gain **$2,200**. Of the 5,200: intrinsic value 4,000, time value 1,200
## Embedded derivatives
A feature inside another contract. Split it out if **all three** hold:
1. Not **clearly and closely related** to the host contract.
2. The whole is not already at fair value through income.
3. Alone, it would be a derivative.
| Contract | Split? |
| Loan whose interest follows the **price of gold** | **Yes** |
| Loan whose interest follows a market interest rate | No |
| Bond the holder can turn into the issuer's own traded shares | No, usually |
## Disclose
Why it uses them, amounts, where they sit in the statements, gains and losses, and credit risk.
! A derivative is **never** carried at cost, hedge or no hedge.

T hedges | Hedge accounting | bar-5 | hedge¦swap¦forecast¦OCI | 2 | Fair value, cash flow, net investment: where each gain goes, and when.
## The rules to get in
* Written papers **at the start**: what, how, which risk, how you test it.
* Expected to be **highly effective** (about 80% to 125% offset).
* The risk could affect **income**.
## Three types
| Type | Protects | Derivative goes to | Hedged item |
| **Fair value** | Something you have, or a firm commitment | **Net income** | Also adjusted through income |
| **Cash flow** | A likely future deal, or variable payments | **OCI**, then income with the item | Not adjusted |
| **Net investment** | A foreign unit | **OCI**, translation | Translation |
~ **F**ixed exposure = **F**air value hedge. Variable exposure = cash flow hedge.
## Which swap is which?
| Loan | Swap | Hedge |
| **Variable** | Pay **fixed**, receive variable | **Cash flow** |
| **Fixed** | Pay **variable**, receive fixed | **Fair value** |
## A swap on a variable loan
Loan $2,000,000. Swap: pay 5%, receive the variable rate. Year 1 variable rate 5.8%. At year-end the swap is worth $27,000.
J Interest on the loan // Dr Interest expense 116,000 // Cr Cash 116,000
J Swap payment received // Dr Cash 16,000 // Cr Interest expense 16,000
J Change in value // Dr Swap asset 27,000 // Cr Other comprehensive income 27,000
$ Interest expense = 116,000 - 16,000 = **$100,000**, the fixed 5%
## A swap on a fixed loan
$ The swap falls to a $19,000 liability. The loan's fair value also falls $19,000 for the change in rates. // Loss 19,000 and gain 19,000: **no net effect** on income. Loan carried 19,000 lower
## Forecast purchase
$ A futures gain of $8,000 sits in OCI. The metal is bought and used in goods. // When the **goods are sold**, 8,000 moves to **cost of goods sold**
## Ending a hedge
| What happened | OCI balance |
| Hedge stopped, deal still likely | Wait for the deal |
| Deal is **probable not** to happen | To income **now** |
* **New for 2027**: ASU 2025-09 makes it easier to group forecast deals with a similar risk, and to hedge parts of a price. For public companies it applies to years that begin after December 15, 2026.
! No papers on day one means no hedge accounting. You cannot write them later and date them back.

T lessor | Leases on the owner's books | bar-6 | lessor¦leases equipment¦sales-type¦direct financing¦lease revenue¦operating lease¦classif¦implicit¦net investment¦free, then | 2 | Classify it, then: sold, financed or rented?
## Classify
1. Is **any one** of these true? Title passes; option to buy that is sure to be used; term is most of the life (about 75%); present value is nearly all of fair value (about 90%); asset made only for this user. Then: **sales-type**.
2. If not: does the present value, **with a third party's residual guarantee**, reach nearly all of fair value, and is collection probable? Then: **direct financing**.
3. Otherwise: **operating**.
* A lease with variable payments that would give a **loss** on day one is treated as operating.
## What each looks like
| | Sales-type | Direct financing | Operating |
| Asset | Off the books | Off the books | **Stays** |
| Profit on day one | **Yes** | No: spread over the term | No |
| Later | Interest income | Interest income | Level rent, depreciation |
| Direct costs | Expense if there is profit | Spread | Spread |
## Sales-type, step by step
$ Cost $210,000, fair value $260,000. Six payments of $48,500 start today. Rate 6%, annuity-due factor 5.21236. Expected residual $10,233, not guaranteed, factor 0.70496. // Payments today 252,799. Residual today 7,214 // Net investment = **$260,013**, about fair value // Sales = 252,799. Cost = 210,000 - 7,214 = 202,786. Profit = **$50,013**
F Net investment = present value of payments + present value of the residual
$ Interest in Year 1 = (260,013 - 48,500) x 6% = **$12,691**
* **Guaranteed** residual: counts in sales. **Not guaranteed**: in the net investment, but cut from both sales and cost.
## Set the rent
F Rent = (fair value - present value of residual) / annuity factor
$ Fair value $90,000, residual worth $12,000 today, factor 3.7171 (4 years, due at the start, 5%). // 78,000 / 3.7171 = **$20,984**
## Operating
$ 3 years: rent $10,000, $12,000, $14,000 a year. // Income each year = 36,000 / 3 = **$12,000**, with depreciation as usual
* The rent gap is a receivable (or a liability if cash comes first).
! The lessor uses the rate **built into** the lease. It counts a **third-party** guarantee. The lessee does not.

T saleback | Sale and leaseback | bar-6 | leaseback¦leased back¦seller-lessee¦sale-lease¦leases it back¦buy it back in 5¦leases the building back | 2 | Sell the building, keep using it. Was it really sold?
## Is it a sale?
**All** must hold:
* A contract, and **control** passes under the revenue rules.
* The leaseback is **not** a finance lease (for the seller) or a sales-type lease (for the buyer).
* No option to **buy it back**, unless at fair value on that day **and** similar assets are easy to find.
## Two answers
| | It **is** a sale | It is **not** |
| Asset | Remove it | **Keep** it, keep depreciating |
| Cash | Sale price | A **loan** |
| Gain | All now, at fair value | None |
| Later | Operating lease cost | Interest and principal |
$ Carrying amount $1,400,000, sold for its fair value of $2,000,000, rented back for 6 years. The present value of rents is $700,000. // Gain **$600,000**. Lease liability and right-of-use asset **$700,000**
J It is a sale // Dr Cash 2,000,000 // Cr Building, net 1,400,000 // Cr Gain on sale 600,000
J It is not a sale // Dr Cash 2,000,000 // Cr Financing liability 2,000,000
## Price not at fair value
| Price | The difference is |
| **Above** fair value | An extra **loan** from the buyer |
| **Below** fair value | **Prepaid rent** |
$ Fair value $800,000, price $850,000, carrying amount $600,000. // Gain = 800 - 600 = **$200,000**. The other 50,000 is a loan
$ Fair value $800,000, price $770,000. // Gain is still **$200,000**. Prepaid rent 30,000 is added to the right-of-use asset
## The buyer's side
If it is a sale: record the building bought, and an operating lease as lessor. If not: record a **loan receivable**, no building.
! There is no deferred gain. It is either a full gain at fair value now, or nothing.

T secrep | SEC filings, S-X, S-K and XBRL | bar-9 bar-1 | SEC¦S-X¦S-K¦XBRL¦filing¦10-K¦EBITDA | 2 | Which form, which rule book, how soon, and what the tags do.
## The forms
| Form | What | When due |
| **10-K** | Full yearly report, **audited** | 60, 75 or 90 days |
| **10-Q** | First three quarters, **reviewed** | 40, 40 or 45 days |
| **8-K** | Big news | **4 business days** |
| **Proxy** (DEF 14A) | For a shareholder vote | Before the meeting |
| **S-1** | New shares, first time | Before selling |
| **3, 4, 5** | Trades by insiders | Form 4: 2 business days |
| **13D, 13G** | Someone passes **5%** of the shares | Days |
* Your size sets the due date:
| Size by public float | Status | 10-K | 10-Q |
| $700 million or more | Large accelerated | 60 | 40 |
| $75 million to under $700 million, revenue $100 million or more | Accelerated | 75 | 40 |
| Others | Non-accelerated | 90 | 45 |
* In May 2026 the SEC **proposed** letting companies report twice a year on a new Form 10-S. We found no final rule, so learn the quarterly rules.
* Also in May 2026 the SEC **proposed** only two size groups, with the large line at $2 billion rather than $700 million. We found no final rule on that either.
## Two rule books
| **S-X**: the statements | **S-K**: the rest |
| Form and content, notes, schedules | Business, risk factors, lawsuits |
| How old statements may be | Management's discussion |
| Statements of a company you bought | Executive pay, directors |
| Auditor independence | Exhibits, controls report |
* Yearly report: **2** balance sheets and **3** years of income, cash flow and equity. Smaller reporting companies: 2 of each.
* **Management's discussion**: liquidity, capital resources, results, critical estimates, known trends.
## XBRL
Each number gets a **tag**: what, when, unit. Computers can read and compare it.
* **Taxonomy** = dictionary. **Extension** = your own tag, only if none fits. **Inline** = one file for people and machines.
* Common errors: wrong sign, wrong scale (thousands), a custom tag where a standard one exists.
## New note: expenses split up
**ASU 2024-03**: public companies show, in a note, the inventory purchases, employee pay, depreciation and amortization inside each expense line. Yearly periods that begin after December 15, 2026.
! The 10-Q is **reviewed**, not audited. The 8-K has no auditor's report on it.

T segments | Segment reporting | bar-9 | segment¦outside revenue¦threshold¦decision maker¦\b75%\b | 2 | Find the segments that count with three 10% tests, then check 75%.
## Operating segment
A part of the business that earns and spends, has its own numbers, and is reviewed by the **chief operating decision maker** (a role, often the chief executive).
* Similar ones may be **combined**: like products, process, customers, delivery and rules.
* Head office is usually **not** a segment.
## Three tests: pass **any one**
| Test | At least 10% of |
| **Revenue** | All segments' revenue, **inside sales included** |
| **Profit or loss** | The larger of: total of all profits, or total of all losses |
| **Assets** | All segments' assets |
* One company, five segments:
| Unit | Out | In | Total | Profit | Assets |
| Pumps | 400 | 100 | 500 | 90 | 600 |
| Valves | 250 | 0 | 250 | (70) | 300 |
| Tools | 60 | 20 | 80 | 12 | 70 |
| Service | 50 | 0 | 50 | (8) | 110 |
| Parts | 40 | 0 | 40 | 5 | 20 |
$ Revenue line = 10% of 920 = 92: Pumps, Valves // Profits 107, losses 78: line = 10.7: Pumps, Valves, **Tools** // Assets line = 10% of 1,100 = 110: Pumps, Valves, **Service** // Report four. Parts goes into "all other"
## Then the 75% test
F Outside revenue of reported segments must be at least 75% of the company's outside revenue
$ (400 + 250 + 60 + 50) / 800 = **95%**: enough. If below 75%, add more segments, even small ones
* Over about **10** segments may be too much detail.
## What to show
Profit measure, assets, revenue inside and outside, interest, depreciation, **significant expenses** given to the decision maker, other items, the decision maker's **title**, and how the measure is used. Reconcile totals to the company.
* **Interim** reports show nearly all of it too.
* A company with **one** segment must follow all of this.
## For the whole company
Revenue by product and by country, long-lived assets by country, and any customer with **10%** or more of revenue (the fact, not the name).
! The **10% revenue** test counts inside sales. The **75%** test does not.

T benplans | Statements of a benefit plan | bar-9 | plan¦pension¦401¦participant¦contribution | 2 | The plan is its own reporter. Three questions: what it has, how it changed, what it promised.
## Two kinds
| | Defined **benefit** | Defined **contribution** |
| Who bears the risk | Employer | Worker |
| Statement of **net assets** available for benefits | Yes | Yes |
| Statement of **changes** in net assets | Yes | Yes |
| **Accumulated plan benefits**, and changes | **Yes** | No |
## What goes where
| Item | Net assets statement |
| Investments | **Fair value** |
| Fully benefit-responsive insurance contracts | **Contract value** |
| Loans to participants | **Notes receivable**: unpaid balance + interest |
| Contributions due | Receivable |
| Owed for investments bought, or for fees | Liability |
| Benefits **asked for but unpaid** | **Not** a liability; disclose |
## Changes in net assets
$ Opening $8,200,000. Employer $650,000, workers $900,000, interest and dividends $240,000, rise in fair value $510,000. Paid to retirees $1,150,000, fees $60,000. // In 2,300,000. Out 1,210,000. Closing = 8,200,000 + 1,090,000 = **$9,290,000**
* Gains and losses, sold or not, are shown together as **net change in fair value**. Interest and dividends are on their own lines.
## Accumulated plan benefits
Present value of benefits earned to date, on **today's** pay. Use an assumed rate of return and expected deaths and leavers.
| Raises it | Lowers it |
| Benefits earned, interest, better plan terms | Benefits paid, a **higher** discount rate |
$ Net assets $9,290,000, accumulated benefits $10,100,000. // Short by **$810,000**
## Notes
Plan terms, vesting, funding, tax status, how fair value was found, risks, related party deals, what happens if the plan ends, and differences from Form 5500.
! This is the **plan's** report. The employer's pension cost and net liability are a different subject, tested in FAR.
`);
