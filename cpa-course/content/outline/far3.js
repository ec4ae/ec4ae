/* FAR study outline, Area III: select transactions. */
COURSE.outline('FAR',String.raw`
T changes | Accounting changes and errors | far-2 | change in (accounting )?(principle|estimate|entity)¦accounting change¦retrospective¦prospective¦prior period¦restat¦\berror¦understat¦overstat | 3 | Go back and redo the past, or just carry on from today? One label decides everything.
## Label it first
Q Did we have new information, choose a new rule, or make a mistake?
| What happened | Label | What to do |
| A machine will last longer than we thought | **Estimate** | From now on only |
| Bad debts run higher than planned | **Estimate** | From now on only |
| Straight-line to double-declining | **Estimate**, caused by a change in principle | From now on, and explain why it is better |
| Average cost to FIFO | **Principle** | Redo earlier years |
| A new FASB rule | **Principle** | Follow the steps in the new rule |
| A new mix of companies in the group | **Entity** | Redo all years shown |
| Wrong math, facts missed, or a method GAAP doesn't allow | **Error** | Restate |
* **Cash basis to accrual** is fixing an error, because cash basis was never GAAP.
* **Can't tell** if it is principle or estimate? Treat it as an estimate.
## Change in estimate
* No restating, no change to beginning retained earnings. This year's income feels it.
$ On January 1, Year 4, a $64,000 machine with no scrap value and an 8-year life is judged to last **10 years in total**. // Three years used = 24,000, so 40,000 is left // Years left = 10 - 3 = 7 // New expense = 40,000 / 7 = **$5,714**
## Change in principle
* You need a good reason: the new method must be **better**, or a new rule requires it.
1. Redo the statements of every year shown.
2. Put the effect of years before that in the **beginning retained earnings** of the first year shown, net of tax.
3. Leave out indirect effects, such as a bonus that would have been different.
$ On January 1, Year 3, a company moves from average cost to FIFO. Inventory at that date is $140,000 at average cost and $158,000 at FIFO. Tax is 25%. // Difference = 18,000. After tax = 18,000 x 75% = **$13,500**
J Beginning of Year 3 // Dr Inventory 18,000 // Cr Deferred tax liability 4,500 // Cr Retained earnings 13,500
* Use the **latest** difference only. Older differences already went through sales.
* **To LIFO?** Usually nobody can rebuild the old layers. Start from today's inventory as the first layer.
## Errors
* Fix the balance sheet, record the tax, and put the rest in **beginning retained earnings**.
$ In Year 3 a company finds that a $40,000 machine, 8-year life, bought at the start of Year 1 was all expensed. Tax is 25%. // Should have expensed two years = 10,000. Too much expense = 30,000 // After tax = 30,000 x 75% = **$22,500**
J At the start of Year 3 // Dr Machine 40,000 // Cr Accumulated depreciation 10,000 // Cr Income tax payable 7,500 // Cr Retained earnings 22,500
* Year 3's own depreciation of $5,000 is then recorded as usual.
* If earlier years are shown side by side, **change those years** too, and label them "restated".
## Errors that fix themselves
| Fixes itself after two years | Doesn't |
| Ending inventory | Asset expensed by mistake (only when its life is over) |
| Accrued wages missed | Land recorded at the wrong cost |
| Prepaid costs expensed | A sale that never happened |
| Unearned revenue missed | |
$ December wages of $9,000 were missed in Year 1 and paid in Year 2. // Year 1 income is too high by 9,000, and Year 2 too low by 9,000 // Found in **Year 2** before closing: debit retained earnings 9,000, credit wage expense 9,000, before tax // Found in **Year 3**: no entry. Only fix the years shown
## Is it big enough to restate?
* **Big for the old years**: restate and reissue them.
* **Small for the old years, but big if fixed all at once now**: correct the old years the next time you show them.
* **Small both ways**: fix it now.
* Look at the **kind** as well as the size. A small error that turns a loss into a profit matters.
! A new depreciation **method** sounds like a principle, but it is treated as an estimate. No restating.
T contingencies | Contingencies and events after year-end | far-11 far-2 | contingen¦probable¦reasonably possible¦remote¦subsequent¦lawsuit¦guarantee¦commitment¦gain contingency¦date the (financial )?statements | 3 | Record it, mention it, or leave it out? And what if the news comes after December 31?
## Losses that may happen
| How likely? | Can you estimate it? | Record | Note |
| **Probable** | Yes | **Yes** | Yes, if needed so readers aren't misled |
| **Probable** | No | No | Yes |
| **Reasonably possible** | Either | No | **Yes**, with the amount or range |
| **Remote** | Either | No | No, except guarantees |
* **A range and no best guess**: record the **low** end and disclose the rest.
* **A best guess inside the range**: record that.
$ Lawyers say a loss is probable, between $200,000 and $700,000. // No best guess: record **$200,000** and disclose up to $500,000 more // $350,000 most likely: record **$350,000**
J Record it // Dr Loss from lawsuit 350,000 // Cr Estimated liability 350,000
## Not sued yet
* **A claim nobody has made**: is it probable that somebody will? If so, judge it like any other. If not, say nothing.
* **General worries**, such as "business may slow down": never record.
## Gains that may happen
* Don't record until the money is **realized or can't be taken away**, usually when settled with no appeal left. Disclose with care.
* **Insurance to cover a loss already recorded**: may be recorded when probable, but only up to the loss.
$ A $90,000 fire loss is covered for an expected $75,000. The company also sues a contractor for $200,000 and will probably win. // Record a **$75,000** receivable // Record **nothing** for the lawsuit
## Guarantees
* If you promise to pay someone else's debt, record a **liability at fair value on day one**, even if you will probably never pay.
* Disclose the **most** you might pay, even if the chance is remote.
## Commitments
* Signed promises for the future, such as an order for steel: **disclose** the large ones, don't record.
* **Exception**: a firm order at a price above today's market. Record the loss now.
## After year-end: two kinds of news
Q Was the **cause** already there on December 31?
| | Cause was there | Cause is new |
| Name | Recognized | Nonrecognized |
| What to do | **Change the numbers** | **Note only**, if it matters |
| Lawsuit | Settled in February over an accident in October | Accident in January |
| Customer | Goes bankrupt in January after a long decline | Its plant burns down in January |
| Inventory | Sold in January for less than cost because it was already out of date | Lost in a January flood |
| Money | | Sells stock or bonds, buys a company, currency falls |
* **The note** says what happened, and gives an estimate or says that none can be made.
* **Stock splits** after year-end change EPS for all years shown.
## When does the window close?
| Company | Look until |
| Files with the **SEC** | The statements are **issued** |
| **Others** | The statements are **available to be issued**: finished, approved and ready to send |
* Others must **state the date** they looked until. SEC filers don't.
$ Year-end is December 31. A suit over a November injury was accrued at $60,000. It settles for $85,000 on February 20. Statements are issued March 5. // Record **$85,000** in the December 31 statements // If it settled on March 20, the statements stay at $60,000
! "The lawsuit was filed in January" tells you nothing. Ask when the **event** behind it happened.
T revenue | Revenue from customers | far-12 | . | 3 | The five steps, the parts that trip people up, and long jobs.
## The five steps
| Step | Ask |
| **1. Contract** | Do both sides agree, are rights and payment clear, and will we probably be paid? |
| **2. Promises** | What separate things did we promise? |
| **3. Price** | How much do we expect to keep? |
| **4. Split** | How much belongs to each promise? |
| **5. Recognize** | When does the customer get control of each? |
* Billing and cash don't decide revenue. **Control** does.
## Step 2: separate or together?
* A promise stands alone if **both** are true:
** the customer can use it by itself, or with things easily found, **and**
** it isn't tied up with the other promises in this contract.
* Bricks, wood and labor for one house: **one** promise. A printer and a year of ink: **two**.
* **Warranty**: a promise that it works is a cost to accrue. Extra cover, or cover sold apart, is its own promise.
* **Option to buy more later**: a promise only if the discount is better than others get.
## Step 3: the price
* **Price that may change** (bonus, returns, rebates): use the **expected value** when there are many outcomes, and the **most likely amount** when there are two.
* **Limit**: include it only if it is probable that you **won't have to take back** a large amount later.
$ A builder gets $900,000 plus $50,000 if done by June. It is 85% likely to make it, and such bonuses rarely get reversed. // Two outcomes, so use the most likely: price = **$950,000**
* **Paid more than a year early or late**: take out the interest part.
* **Paid in goods or shares**: fair value on the day the contract starts.
* **Money you pay the customer** reduces the price, unless you buy something real from them.
* **Sales tax** collected for the state may be left out.
## Step 4: splitting
$ A gym sells a $300 watch, a $600 yearly membership and a $100 class pack for $850 in all. // Alone they total $1,000 // Watch = 850 x 30% = **$255**. Membership = 850 x 60% = **$510**. Classes = 850 x 10% = **$85**
J The day of the sale // Dr Cash 850 // Cr Revenue 255 // Cr Contract liability 595 // Then 510 / 12 = $42.50 of membership revenue a month.
* **No separate price?** Estimate it: what the market would pay, cost plus a margin, or, in rare cases, what is left over.
## Step 5: at once or over time?
* **Over time** if any **one** is true:
1. The customer uses the benefit as you work, such as cleaning.
2. The customer controls the thing while you make it, such as a room on their house.
3. You could not use it for anyone else, **and** you have a right to be paid for work so far.
* **If not, at one point**: look for title, possession, a duty to pay, the risks, and acceptance.
## Long jobs
F Share done = cost so far / total expected cost
F Revenue this year = price x share done - revenue in earlier years
| $2,000,000 price | Year 1 | Year 2 | Year 3 |
| Cost so far | 480,000 | 1,200,000 | 1,650,000 |
| Expected cost to finish | 1,120,000 | 400,000 | 0 |
| Share done | 30% | 75% | 100% |
| Revenue so far | 600,000 | 1,500,000 | 2,000,000 |
| **Revenue this year** | **600,000** | **900,000** | **500,000** |
| Cost this year | 480,000 | 720,000 | 450,000 |
| **Gross profit this year** | **120,000** | **180,000** | **50,000** |
| Billed so far | 550,000 | 1,560,000 | 2,000,000 |
| Contract **asset** or **liability** | 50,000 asset | 60,000 liability | 0 |
* **New estimates** change this year only. Never go back.
* **The whole job will lose money?** Record **all** of the loss now.
$ In Year 2 total cost on a $1,000,000 job rises to $1,080,000. Year 1 showed a $40,000 profit. // Whole-job loss = 80,000 // Year 2 loss = 80,000 + 40,000 = **$120,000**
* **Bought but not installed** materials, such as an elevator, are left out of the share done. Take revenue for them equal to their cost.
## Costs of getting and doing the work
| Cost | Treatment |
| Commission paid only because you won | **Asset**, spread over the time of benefit. You may expense it if that is a year or less |
| Salary, ads, a bid you would have paid for anyway | Expense |
| Setting up to do the work, that will be recovered | Asset |
## Balance sheet names
| You did the work and... | Name |
| only need time to pass to be paid | **Receivable** |
| must still do something else to be paid | **Contract asset** |
| you were paid before doing it | **Contract liability** |
## Are you the seller or the go-between?
| **Principal** | **Agent** |
| Controls it before the customer does | Arranges for someone else to supply it |
| Fixes it if wrong, holds the stock, sets the price | Gets a fee |
| Revenue = the **whole price** | Revenue = the **fee only** |
$ A website sells a $400 hotel night, keeps $60 and sends $340 to the hotel, which provides the room. // Revenue = **$60**
## Changing the contract
| The change | Treat it as |
| Adds separate goods at their normal price | A **new contract** |
| Adds separate goods at another price | The end of the old one: spread what is left over what is left |
| Changes one promise that is half done | Catch up **now** |
## Special cases
* **License**: use of something as it is (a song, finished software) is **at a point in time**. Access to something the seller keeps changing (a brand, a team logo) is **over time**.
* **Royalties** based on sales: when the customer's sales happen.
* **Bill-and-hold**: revenue before shipping only if there is a real reason, the goods are set apart, ready, and can't be given to someone else.
* **Buy-back at a set price**: at or above the first price, it is a **loan**. Below it, a **lease**.
* **Consignment**: revenue when the store sells.
! For a long job, the share done uses **this year's** estimate of total cost. An old total from the first year is the usual wrong answer.
T taxes | Income taxes | far-14 | . | 3 | From book income to the tax bill, and what to carry forward for later years.
## The three pieces
F Current tax = taxable income x this year's rate
F Deferred tax = change in deferred tax liabilities - change in deferred tax assets
F Total tax expense = current + deferred
## Will the difference ever go away?
| **Permanent**: never reverses, no deferred tax | **Temporary**: reverses later |
| Municipal bond interest | Depreciation |
| Life insurance the company collects, and its premiums | Bad debts and warranties |
| Fines and penalties | Rent or fees received early |
| Half of business meals | Lawsuit accruals |
| Entertainment | Prepaid costs |
| Part of dividends received | Equity method income |
| | Losses carried forward |
* **Permanent** items are why the effective rate differs from 21%.
F Effective rate = total tax expense / income before tax
## Asset or liability?
Q Will the tax return show more income later, or less?
| Situation | Later | You have a |
| Tax deduction came **first** (fast depreciation) | More taxable income | **Liability** |
| Book income came first (equity method) | More taxable income | **Liability** |
| Book expense came first (warranty) | Less taxable income | **Asset** |
| Taxed first (rent in advance) | Less taxable income | **Asset** |
| Loss carried forward | Less taxable income | **Asset** |
~ Paid less tax so far? You owe it later: liability. Paid more so far? You get it back: asset.
## A whole provision
| Step | Amount |
| Income before tax in the books | 500,000 |
| Municipal interest (permanent) | (20,000) |
| Fine (permanent) | 5,000 |
| Extra tax depreciation (temporary) | (60,000) |
| Warranty cost not yet paid (temporary) | 25,000 |
| **Taxable income** | **450,000** |
| Current tax at 21% | 94,500 |
| Deferred tax liability: 60,000 x 21% | 12,600 |
| Deferred tax asset: 25,000 x 21% | (5,250) |
| **Total tax expense** | **101,850** |
J First year, nothing carried in // Dr Income tax expense 101,850 // Dr Deferred tax asset 5,250 // Cr Deferred tax liability 12,600 // Cr Income tax payable 94,500
* **Check**: (500,000 - 20,000 + 5,000) x 21% = **$101,850**. This works when one rate applies to all years.
* **Payments made during the year** reduce the payable, never the expense.
## Which rate?
* The rate **already made law** for the year the difference will reverse. A proposal doesn't count.
* **A new law**: redo the whole balance on the day it is signed. The change goes to tax expense in continuing operations.
$ A $200,000 liability-type difference is carried at 21%. Congress moves the rate to 25%. // Change = 200,000 x 4% = **$8,000** more expense, now
* **Work with balances**, not with one year's movement: ending difference x rate, less what you started with.
## Losses
* **Losses since 2018**: carry forward for ever, no carrying back, and use against at most **80%** of taxable income.
$ A loss of $300,000 is carried in. This year's taxable income before it is $250,000. // Use 250,000 x 80% = 200,000. Taxed = 50,000 x 21% = **$10,500** // Left over = 100,000, an asset of **$21,000**
## Will the asset be used?
* **Valuation allowance**: if it is **more likely than not** (over 50%) that some won't be used, reduce it to the part that will.
| Good signs | Bad signs |
| Liabilities that reverse in the same years | Losses in recent years |
| Orders in hand, strong past profit | Losses expected soon |
| Tax plans the company would really use | Old losses that expired unused |
J $40,000 asset, 30% won't be used // Dr Income tax expense 12,000 // Cr Valuation allowance 12,000
## Tax positions that may fail
1. **Is it more likely than not to win** on its merits, if the tax office knows everything? If not, record no benefit.
2. **If so**, record the **largest amount that is more than 50% likely** to be kept.
| Could keep | Chance | Added up from the top |
| 100,000 | 30% | 30% |
| 80,000 | 25% | **55%** |
| 50,000 | 45% | 100% |
* Record **$80,000**. The other $20,000 is a liability.
## Showing it
* **All** deferred taxes are **noncurrent**. Net them within one tax office's area, not across.
* **Tax is spread** to where its cause is: continuing operations, discontinued operations, OCI and corrections of old years.
* **Notes**: the parts of expense, the reasons the rate isn't 21%, large differences, losses carried forward, and tax paid by place.
! Never put a permanent difference into deferred tax. Adjust taxable income for it, and then forget it.
T leases | Leases for the lessee | far-13 | lease¦lessee¦right-of-use¦residual¦lessor | 3 | Almost every lease goes on the balance sheet. The class decides how the cost looks.
## Is it a lease?
* **Yes** if there is a **specific asset**, and **you** decide how it is used and get nearly all its benefit.
* **No** if the owner can swap it whenever that suits them, or runs it for you.
## Finance or operating?
* It is a **finance** lease if **any one** is true:
1. You **own** it at the end.
2. You have an **option to buy** that you are reasonably sure to use.
3. The term covers **most** of its remaining life (75% is a common line).
4. Payments, plus residual value you guarantee, are worth **nearly all** of its fair value (90% is a common line).
5. It is so **special** that the owner can't use it afterwards.
~ Own it, option, life, value, special. One is enough.
* The 3rd test doesn't apply if the lease **starts** near the end of the asset's life.
## What goes in the liability
| In | Out |
| Fixed payments | Payments based on use or sales |
| Payments tied to an index, at **today's** level | Later changes in the index |
| Option price you are reasonably sure to pay | Options you may never use |
| Residual guarantee: what you **expect** to owe | The part you don't expect to owe |
| Penalty for ending early, if you expect to | Services, such as cleaning, unless you choose to combine them |
* **Rate**: the one built into the lease if you can find it. If not, **your own borrowing rate**. Private companies may choose a risk-free rate.
F Right-of-use asset = liability + paid before the start + direct costs - incentives received
* **Direct costs** are those you'd never have paid without the lease, such as a commission. Not legal advice paid either way.
## One lease, both ways
$ A 3-year van lease costs $20,000 at each year-end. The rate is 6%. // Liability = 20,000 x 2.67301 = **$53,460**
| Year | Payment | Interest at 6% | Principal | Liability |
| 0 | | | | 53,460 |
| 1 | 20,000 | 3,208 | 16,792 | 36,668 |
| 2 | 20,000 | 2,200 | 17,800 | 18,868 |
| 3 | 20,000 | 1,132 | 18,868 | 0 |
JJ Finance: Year 1 payment // Dr Interest expense 3,208 // Dr Lease liability 16,792 // Cr Cash 20,000
JJ Finance: Year 1 asset // Dr Amortization expense 17,820 // Cr Right-of-use asset 17,820
JJ Operating: Year 1 payment // Dr Lease expense 20,000 // Cr Cash 20,000
JJ Operating: Year 1 balances // Dr Lease liability 16,792 // Cr Right-of-use asset 16,792
| Total cost | Year 1 | Year 2 | Year 3 | All |
| Finance | 21,028 | 20,020 | 18,952 | 60,000 |
| Operating | 20,000 | 20,000 | 20,000 | 60,000 |
* **The liability is the same** in both. Only the asset and the pattern of cost differ.
* **Paid at the start of each year?** The first payment is all principal, and the liability right after it is lower.
## How long to amortize
* **Finance, tests 1 or 2 met**: the asset's **useful life**.
* **All others**: the shorter of the lease term and useful life.
## Where it shows
| | Finance | Operating |
| Income statement | Interest **and** amortization | One lease cost |
| Cash flow: principal | Financing | Operating |
| Cash flow: interest | Operating | Operating |
| Balance sheet | Kept apart from operating leases | Kept apart from finance leases |
## Current part of the liability
* Next year's payment less next year's interest. After Year 1 above: 20,000 - 2,200 = **$17,800**.
## Rent that isn't level
* **Operating**: add up all payments, and divide by all the months, **free months included**.
$ A 5-year office lease has 6 months free, then $4,000 a month. // Total = 54 x 4,000 = 216,000 // Each month = 216,000 / 60 = **$3,600**
* Start when you may **use** the space, not when you first pay.
## Residual guarantee
$ You promise the van will be worth $12,000 and expect it to be worth $9,000. // Liability includes the present value of **$3,000** // The 90% test uses the present value of the full **$12,000**
## Short leases
* **12 months or less**, with no purchase option you expect to use: you may leave it off the balance sheet and expense the rent evenly.
## Work you do on the space
* **Leasehold improvements**: amortize over the **shorter** of their life and the lease term, with renewals only if you are reasonably sure to use them.
## Changes later
* **New term, new view on an option, or a new expected guarantee amount**: redo the liability and adjust the asset. A new term or option also needs a **new rate**.
* **Lease impaired**: test the asset like equipment. Afterwards an operating lease's asset is amortized evenly.
## The owner's side
* How the **lessor** records leases is tested in **BAR**.
! An operating lease **is** on the balance sheet. "No asset or liability" is right only for a short lease.
`);
