/* FAR in full depth, part 3: investments, debt, equity, contingencies, revenue, leases and income taxes. */
COURSE.add('FAR',String.raw`
#+ far-9
## Which box does the investment go in?
| Investment | Measured at | Change in value goes to | Interest and dividends |
| **Trading** debt | Fair value | Net income | Net income |
| **Available-for-sale** debt | Fair value | **OCI**, except credit losses | Net income |
| **Held-to-maturity** debt | Amortized cost | Not recorded | Net income |
| **Equity securities**, under 20% | Fair value | Net income | Net income |
| **Equity, no market price** | Cost, less impairment, moved to any price seen in a similar trade | Net income | Net income |
| **Influence**, 20% to 50% | Equity method | Share of income | Dividends reduce the investment |
| **Control**, over 50% | Consolidate | | |
* **Held-to-maturity** needs both the **intent and the ability** to hold. Selling one early for a poor reason puts the whole group in doubt.
* **Fair value option**: a company may choose fair value through net income for most financial assets, one by one. The choice is made at the start and can't be undone.
* Stocks can never be held-to-maturity or available-for-sale.
| Move from | To | What happens to the gain or loss |
| Anything | Trading | Net income, now |
| Trading | Anything | Already in net income. Leave it |
| Held-to-maturity | Available-for-sale | OCI, now |
| Available-for-sale | Held-to-maturity | Stays in AOCI, and is amortized over the bond's life |
S ASC 320 (from FAS 115) | https://storage.fasb.org/fas115.pdf // ASU 2016-01 | https://storage.fasb.org/ASU%202016-01.pdf
## Entries for one bond held to maturity
$ A $100,000, 5%, five-year bond is bought to earn 6%. Interest is paid each year-end. // Price = 100,000 x 0.74726 + 5,000 x 4.21236 = 74,726 + 21,062 = **$95,788**
J Buy it // Dr Held-to-maturity securities 95,788 // Cr Cash 95,788
J Year 1 interest // Dr Cash 5,000 // Dr Held-to-maturity securities 747 // Cr Interest income 5,747 // 95,788 x 6% = 5,747.
* Carrying amount at the end of Year 1 = 95,788 + 747 = **$96,535**. Year 2 interest = 96,535 x 6% = 5,792
* Its fair value goes only in the notes.
J Expected credit losses on the group // Dr Credit loss expense 1,200 // Cr Allowance for credit losses 1,200 // This uses the same expected loss model as receivables, from day one.
## Available-for-sale: value and credit losses
**When fair value is below amortized cost**, ask in this order:
1. Will you sell it, or more likely than not have to, before it recovers? Write it down to fair value through **net income**.
2. If not, how much of the drop is due to **credit**? That part goes to net income through an **allowance**, but no more than the whole drop.
3. The rest goes to **OCI**.
$ Amortized cost is $50,000 and fair value is $46,000. The present value of the cash expected is $48,500. // Credit loss = 50,000 - 48,500 = **$1,500** in net income // The rest = 4,000 - 1,500 = **$2,500** in OCI
J Record both // Dr Credit loss expense 1,500 // Dr Unrealized loss, OCI 2,500 // Cr Allowance for credit losses 1,500 // Cr Available-for-sale securities 2,500 // 50,000 - 2,500 - 1,500 = 46,000 on the balance sheet.
* If credit improves, **reverse** the allowance through net income, down to zero.
J Sell a different bond: amortized cost $30,000, last fair value $33,000, sold for $34,000 // Dr Cash 34,000 // Dr Unrealized gain, AOCI 3,000 // Cr Available-for-sale securities 33,000 // Cr Gain on sale 4,000 // The gain is the price less amortized cost.
S ASC 326-30 (ASU 2016-13) | https://storage.fasb.org/ASU%202016-13.pdf
## Stock at fair value
J Buy 1,000 shares at $40 with a $300 fee // Dr Equity securities 40,000 // Dr Commission expense 300 // Cr Cash 40,300 // When changes go to net income, the fee is expensed.
J Year-end price is $46 // Dr Equity securities 6,000 // Cr Unrealized gain, net income 6,000
J Sell next year at $43 // Dr Cash 43,000 // Dr Loss, net income 3,000 // Cr Equity securities 46,000 // The loss is from the last fair value, not from cost.
* **Stock dividends and splits** received: no income. The same cost is spread over more shares.
* **No market price**: look for signs of impairment each period. If fair value is below the carrying amount, write down to it at once. There is no "other than temporary" test.
## The equity method, start to finish
$ On January 1 a company pays $300,000 for 30% of an investee whose net assets have a book value of $800,000. The extra price is for a patent (the investor's share is $40,000, with 8 years left) and goodwill. In the year, the investee earns $150,000 and pays $50,000 of dividends. // Share of book value = 800,000 x 30% = 240,000. Extra = 300,000 - 240,000 = 60,000: patent 40,000 and goodwill 20,000
J Buy it // Dr Equity method investment 300,000 // Cr Cash 300,000
J Share of income // Dr Equity method investment 45,000 // Cr Equity in earnings 45,000
J Dividends // Dr Cash 15,000 // Cr Equity method investment 15,000 // Never income.
J Amortize the patent // Dr Equity in earnings 5,000 // Cr Equity method investment 5,000 // Goodwill is not amortized.
* Income = 45,000 - 5,000 = **$40,000**. Investment = 300,000 + 45,000 - 15,000 - 5,000 = **$325,000**
| Influence is likely | Influence is doubtful, even at 20% or more |
| A seat on the board | The investee fights the investor in court or with regulators |
| A say in policy decisions | A small group owns most of the stock and ignores the investor |
| Large trades between the two | The investor can't get the data it needs, or can't get a board seat |
| Shared managers or technology | The investor signed away its rights |
* **Losses** take the investment down to **zero** and then stop, unless the investor has promised support. Later income counts only after the missed losses are made up.
* **Profit on goods still in stock** between the two is deferred, by the investor's share.
* **Moving up to influence**: add the new cost to the current carrying amount and use the equity method from now on. Do not go back.
* **Moving down**: stop the equity method, and use fair value from now on.
* **Impairment**: write down if the loss in value is **other than temporary**. No later recovery.
## Fair value: the parts that get tested
Fair value is an **exit price**: what you would get to sell the asset in a normal trade between market participants, on the measurement date.
* Use the **principal market**, the one with the most volume. If there is none, use the **most advantageous** one.
* **Transaction costs** never change fair value, but they do help you choose the most advantageous market. **Transport costs** reduce fair value if location is a feature of the asset.
| Level | What it is | Examples |
| **1** | Quoted price for the **same** item in an active market | A listed share |
| **2** | Other prices or data that can be seen | A similar bond, a quoted price in a slow market, interest rate curves |
| **3** | The company's own estimates | Shares of a private company, a cash flow forecast |
* The level is set by the **lowest** level input that matters. **Approaches**: market, income and cost.
* **Nonfinancial assets** are valued at their **highest and best use**, even if the owner uses them another way.
$ There is no principal market. Market A pays $52, with $3 of transport and $2 of selling costs. Market B pays $50, with $1 of transport and $3 of selling costs. // Net: A = 52 - 3 - 2 = 47. B = 50 - 1 - 3 = 46. A is most advantageous // Fair value = 52 - 3 = **$49**
S ASC 820 (from FAS 157) | https://storage.fasb.org/fas157.pdf
? An available-for-sale bond has an amortized cost of $200,000 and a fair value of $188,000. The present value of expected cash is $193,000. The company will hold it. What goes to net income?
+ $7,000 loss
- $12,000 loss :: This is the whole drop. The part not due to credit goes to OCI.
- $5,000 loss :: This is the part that goes to OCI.
- $0 :: Credit losses go to net income.
= 200,000 - 193,000 = 7,000. The other 5,000 is in OCI.
? An available-for-sale bond has an amortized cost of $200,000 and a fair value of $188,000. The present value of expected cash is $193,000. The company plans to sell it next month. What goes to net income?
+ $12,000 loss
- $7,000 loss :: Splitting out the credit part applies only if the bond will be held.
- $5,000 loss :: This is the part not due to credit.
- $0 until the sale :: The plan to sell means a write-down now.
= Intent to sell means writing down to fair value: 200,000 - 188,000 = 12,000.
? A $50,000, 4%, ten-year bond is bought for $46,139 to earn 5%, and is held to maturity. What is first-year interest income?
+ $2,307
- $2,000 :: This is the cash received.
- $2,500 :: This is 5% of face.
- $1,846 :: This is 4% of the price.
= Interest income is the carrying amount times the market rate. 46,139 x 5% = 2,307.
? 500 shares bought for $20,000 were worth $26,000 last year-end and are sold for $24,000. What is in this year's income?
+ $2,000 loss
- $4,000 gain :: This is the total over both years. 6,000 of gain was in last year's income.
- $6,000 gain :: This is last year's gain.
- $0 :: Changes go to net income.
= 24,000 - 26,000 = -2,000.
? A 25% investment under the equity method starts at $400,000. The investee earns $120,000 and pays $40,000 of dividends. Extra amortization is $6,000. What is the ending balance?
+ $414,000
- $420,000 :: This leaves out the amortization.
- $424,000 :: This leaves out the dividends.
- $434,000 :: This adds the dividends.
= 400,000 + 30,000 - 10,000 - 6,000 = 414,000.
? An investor owns 22% of a company. One family owns 70% and has refused the investor a board seat and financial data. How is the investment reported?
+ At fair value through net income
- Under the equity method, as it is above 20% :: 20% is only a starting assumption.
- Consolidated :: The investor has no control.
- At fair value through OCI :: This is not allowed for stock.
= The facts show that there is no significant influence.
? A held-to-maturity bond with an amortized cost of $98,000 and a fair value of $101,000 is moved to available-for-sale. Where does the $3,000 go?
+ OCI
- Net income :: This is right only for a move to trading.
- Nowhere, until it is sold :: Available-for-sale debt is at fair value.
- Retained earnings :: It is not a correction of an error.
= At the date of the move, the unrealized amount goes to OCI.
? An investment under the equity method has a balance of $30,000. The investor's share of this year's loss is $42,000, and it has made no promise of support. What loss is recorded?
+ $30,000
- $42,000 :: The balance can't go below zero without a promise of support.
- $12,000 :: This is the part that is not recorded.
- $0 :: Losses are recorded until the balance is zero.
= Stop at zero, and keep track of the 12,000.
? A company values a building using rents of similar buildings nearby and its own forecast of empty space. The forecast matters a lot. Which level is it?
+ Level 3
- Level 1 :: There is no quoted price for this building.
- Level 2 :: The rents are level 2, but the forecast is not.
- Level 2 and level 3, split :: The whole measurement goes in one level.
= The lowest level input that matters sets the level.
? Principal market: price $80, transport $4, selling cost $5. Another market: price $84, transport $2, selling cost $3. What is fair value?
+ $76
- $71 :: Selling costs do not reduce fair value.
- $82 :: The principal market is used even if another one pays more.
- $80 :: Transport to the market is taken off.
= Use the principal market, and take off transport but not selling costs. 80 - 4 = 76.
% Where does the credit part of an available-for-sale loss go? :: To net income, through an allowance.
% Which transfer puts the gain in net income at once? :: Any move into trading.
% Dividends under the equity method :: They reduce the investment. They are not income.
% Do transaction costs change fair value? :: No. Transport costs can.
#+ far-10
## Bonds, line by line
$ A $500,000, 8%, three-year bond pays interest each December 31. The market rate is 10%. // Price = 500,000 x 0.75131 + 40,000 x 2.48685 = 375,655 + 99,474 = **$475,129**
| Year | Interest expense, 10% | Cash, 8% | Discount used | Carrying amount |
| Start | | | | $475,129 |
| 1 | 47,513 | 40,000 | 7,513 | 482,642 |
| 2 | 48,264 | 40,000 | 8,264 | 490,906 |
| 3 | 49,094 | 40,000 | 9,094 | 500,000 |
J Issue // Dr Cash 475,129 // Dr Discount on bonds payable 24,871 // Cr Bonds payable 500,000
J Year 1 interest // Dr Interest expense 47,513 // Cr Cash 40,000 // Cr Discount on bonds payable 7,513
$ A $200,000, 10%, two-year bond when the market rate is 8%. // Price = 200,000 x 0.85734 + 20,000 x 1.78326 = 171,468 + 35,665 = **$207,133** // Year 1 expense = 207,133 x 8% = 16,571 // Premium used = 20,000 - 16,571 = 3,429 // Carrying amount = 207,133 - 3,429 = **$203,704**
J Year 1 interest on the premium bond // Dr Interest expense 16,571 // Dr Premium on bonds payable 3,429 // Cr Cash 20,000
| | Discount | Premium |
| When? | Market rate is **above** the bond's rate | Market rate is **below** the bond's rate |
| Carrying amount over time | Rises to face | Falls to face |
| Interest expense each year | Rises | Falls |
| Expense compared with cash | More | Less |
~ **Cash uses face and the bond's rate. Expense uses carrying amount and the market rate.** Two amounts, two rates, never mixed.
* **Debt issuance costs** come off the carrying amount, like a discount, and raise the effective rate.
* **Paid twice a year**: halve both rates and double the periods.
* **Straight-line** is allowed only if the answer is close to the effective interest method.
S ASU 2015-03, issuance costs | https://storage.fasb.org/ASU%202015-03.pdf
## Paying debt off early, or changing it
J Buy back $300,000 of bonds for $306,000. Unamortized discount is $7,000 and issuance costs are $2,000 // Dr Bonds payable 300,000 // Dr Loss on extinguishment 15,000 // Cr Discount on bonds payable 7,000 // Cr Debt issuance costs 2,000 // Cr Cash 306,000 // The loss is an ordinary item in income from continuing operations.
**Is a change of terms a new loan?** With the **same lender** and a borrower who is not in trouble, use the **10% test**. Compare the present value of the new cash flows, at the **old** effective rate and with fees to the lender, to the present value of what is left on the old loan.
| Difference | Treat as | Fees paid to the lender | Fees paid to others |
| **10% or more** | Extinguishment: old loan off, new loan on at fair value | In the gain or loss | Added to the new loan's costs |
| **Under 10%** | Modification: no gain or loss, and a new effective rate | Added to the old loan's costs | Expense |
$ The old loan is carried at $1,000,000. The new payments have a present value of $880,000 at the old rate. The fee to the lender is $30,000. // 880,000 + 30,000 = 910,000. Difference = 90,000, or **9%**: a modification
S ASC 470-50 and ASC 470-60 // ASU 2022-02 | https://storage.fasb.org/ASU%202022-02.pdf
## Troubled debt restructuring for the borrower
It needs **both**: the borrower is in **financial difficulty**, and the lender grants a **concession** it would not normally give.
$ A company owes $200,000 and $10,000 of interest. The lender takes land in full payment. The land cost $120,000 and is worth $160,000.
J Give up the land // Dr Notes payable 200,000 // Dr Interest payable 10,000 // Cr Land 120,000 // Cr Gain on disposal of land 40,000 // Cr Gain on restructuring 50,000 // Bring the land to fair value first: 160,000 - 120,000. Then 210,000 - 160,000.
**If only the terms change**, add up **all** future payments, with **no** discounting:
* **Total is more than the debt**: no gain. Find a new lower interest rate.
* **Total is less than the debt**: write the debt down to the total and record a **gain**. All payments then reduce the debt, so there is no more interest expense.
$ The same company will instead pay $180,000 in total. // Gain = 210,000 - 180,000 = **$30,000**, and no interest from now on
! **Lenders** no longer use this label. Since ASU 2022-02, they apply the normal rules for changed loans and expected credit losses.
## Payroll, vacation and bonuses
J Wages of $100,000. Withheld: income tax 15,000 and employee's FICA 7,650 // Dr Wages expense 100,000 // Cr Income tax withheld payable 15,000 // Cr FICA payable 7,650 // Cr Cash 77,350
J The employer's own share // Dr Payroll tax expense 7,650 // Cr FICA payable 7,650 // Only this part is an extra cost.
**Vacation pay** is accrued if all four are true: the work is **done**; the right **vests or carries over**; payment is **probable**; and the amount can be **estimated**. **Sick pay** must be accrued only if it **vests**. If it only carries over, accruing it is a choice.
$ 20 employees each have 4 unused days that carry over. Pay is $250 a day now and will be $260 when they take them. Two days in each hundred are never used. // 20 x 4 x 260 x 98% = **$20,384**. If the question gives only the current rate, use it
**A bonus based on profit after the bonus** needs algebra.
$ The bonus is 10% of income after the bonus but before tax. Income before the bonus is $220,000. // B = 10% x (220,000 - B), so 1.10 B = 22,000 // B = 22,000 / 1.10 = **$20,000**
S ASC 710 (from FAS 43) | https://storage.fasb.org/fas43.pdf
## Costs of closing something down
| Cost | Record it when |
| One-time severance, **no** further work needed | The plan is announced to staff |
| One-time severance, if staff must **stay** past the legal notice period | Spread over the time they work |
| Severance under an ongoing plan or contract | Probable and can be estimated |
| Ending a contract early | You give notice, or stop using what it covers |
| Moving staff and equipment | As it happens |
* **The plan** must be approved, name the number and type of staff and the date, set the benefits, and be told to staff.
* A decision by the board alone creates **no** liability.
$ On November 1 a company tells 50 employees that the plant will close in 5 months. Each gets $6,000 if they stay to the end. // Total = 50 x 6,000 = 300,000. Each month = 300,000 / 5 = 60,000 // At December 31: 2 months = **$120,000**
S ASC 420 (from FAS 146) | https://storage.fasb.org/fas146.pdf
## Unrecorded liabilities and tie-out
$ The ledger shows payables of $184,000, and vendor statements add to $197,500. You find: a $9,000 delivery on December 29, invoiced January 4; a $6,500 payment mailed December 31 that the vendor does not show yet; and a $2,000 credit for returned goods not in the ledger. // Ledger = 184,000 + 9,000 - 2,000 = **$191,000** // Vendors = 197,500 - 6,500 = **$191,000**. They agree
* **Self-insurance**: accrue claims made and claims that have **happened but are not yet reported**. A reserve for future bad luck is not allowed.
* **Dividends payable** begin on the **declaration** date.
* **Gift cards and deposits** are contract liabilities, not payables.
* **Look after year-end**: big payments in January often belong to December.
## Testing a loan covenant
$ A loan needs a current ratio of at least 1.5, debt to equity of at most 2.0, and interest cover of at least 3.0. Current assets are $620,000 and current liabilities $400,000. Total liabilities are $1,300,000 and equity $700,000. Income before interest and tax is $240,000 and interest is $75,000. // Current = 620,000 / 400,000 = **1.55**, passes // Debt to equity = 1,300,000 / 700,000 = **1.86**, passes // Cover = 240,000 / 75,000 = **3.2**, passes // Now a $60,000 unrecorded bill for repairs turns up. Current = 620,000 / 460,000 = 1.35. Cover = 180,000 / 75,000 = 2.4. **Both fail**
* **Read the definitions in the loan contract.** It may leave out goodwill or add back depreciation.
* A broken covenant makes the debt **current**, unless the lender waives it for more than a year, or it is probable that it will be fixed in a grace period.
? A $400,000, 6%, 10-year bond pays interest twice a year. It sells for $371,577 to yield 7%. What is interest expense for the first six months?
+ $13,005
- $12,000 :: This is the cash paid.
- $14,000 :: This uses face, not the carrying amount.
- $26,010 :: This is a full year.
= 371,577 x 3.5% = 13,005.
? A $400,000, 6%, 10-year bond pays interest twice a year. It sells for $371,577 to yield 7%. What is the carrying amount after the first payment?
+ $372,582
- $370,572 :: A discount bond's carrying amount rises.
- $371,577 :: Some of the discount has been used.
- $384,582 :: This adds the whole interest expense and leaves out the payment.
= 371,577 + 13,005 - 12,000 = 372,582.
? Bonds of $800,000 have an unamortized premium of $24,000 and issuance costs of $10,000. They are called at 103. What is the result?
+ $10,000 loss
- $24,000 loss :: This leaves out the premium and costs.
- $0 :: This leaves out the issuance costs.
- $10,000 gain :: The price is above the carrying amount.
= Carrying amount = 800,000 + 24,000 - 10,000 = 814,000. Price = 824,000. Loss = 10,000.
? The present value of a changed loan's payments, with fees to the lender, differs by 12% from the old loan. The lender is the same and the borrower is healthy. What is done?
+ Remove the old debt and record the new debt at fair value
- Keep the old debt and find a new effective rate :: This is for a difference under 10%.
- Record a troubled debt restructuring :: The borrower is not in trouble.
- Only disclose the change :: A change this large is recorded.
= 10% or more is an extinguishment.
? A borrower in trouble owes $500,000 with interest. The lender agrees to take a total of $540,000 over four years. The present value is $430,000. What gain does the borrower record?
+ $0
- $70,000 :: Payments are not discounted in this test.
- $40,000 :: This is future interest expense, not a gain.
- $110,000 :: This compares the two payment totals.
= 540,000 in total is more than 500,000, so there is no gain. A lower interest rate is used.
? Equipment with a carrying amount of $60,000 and a fair value of $75,000 settles a $100,000 debt in a troubled restructuring. What are the gains?
+ $15,000 on equipment and $25,000 on restructuring
- $40,000 on restructuring :: Bring the equipment to fair value first.
- $25,000 on equipment and $15,000 on restructuring :: These are the wrong way round.
- $0 on equipment and $25,000 on restructuring :: This leaves out the gain on the equipment.
= 75,000 - 60,000 = 15,000. 100,000 - 75,000 = 25,000.
? Employees earned 300 vacation days that carry over and 200 sick days that carry over but do not vest. Pay is $200 a day. What must be accrued?
+ $60,000
- $100,000 :: Accruing sick pay that does not vest is a choice.
- $40,000 :: This is the sick pay.
- $0 :: The vacation meets all four tests.
= Only the vacation pay must be accrued. 300 x 200 = 60,000.
? A bonus is 8% of income after the bonus. Income before the bonus is $540,000. What is the bonus?
+ $40,000
- $43,200 :: This is 8% of income before the bonus.
- $46,957 :: This divides by 0.92.
- $39,744 :: This takes 8% off the first answer.
= 0.08 x 540,000 / 1.08 = 40,000.
? On December 20 a board decides to close a plant. Staff are told on January 10. What severance is accrued at December 31?
+ None
- The full amount :: Staff had not been told.
- One-third :: No part of the liability exists yet.
- The present value of the full amount :: It is measured this way only once the liability exists.
= A one-time benefit is recorded only after the plan has been communicated.
? The ledger shows payables of $75,000. It leaves out a $4,000 invoice for goods received December 30. It includes $3,000 for goods on the way, FOB destination. What is the right balance?
+ $76,000
- $79,000 :: Goods on the way under FOB destination are not yours yet.
- $72,000 :: This leaves out the goods received.
- $75,000 :: Both items need to be fixed.
= 75,000 + 4,000 - 3,000 = 76,000.
? A covenant limits debt to equity to 1.5. Liabilities are $840,000 and equity is $600,000. How much can the company borrow in cash before it breaks the covenant?
+ $60,000
- $900,000 :: This is the most total debt that is allowed.
- $360,000 :: This applies 1.5 to liabilities: 1,260,000 less 900,000.
- $240,000 :: This is liabilities less equity.
= 600,000 x 1.5 = 900,000. 900,000 - 840,000 = 60,000.
% Bond interest: which rate goes with which amount? :: Cash = face x stated rate. Expense = carrying amount x market rate.
% 10% test: which rate do you discount with? :: The old loan's effective rate.
% Restructuring by change of terms: do you discount? :: No. Compare total future payments with the carrying amount.
% When is one-time severance recorded, if no more work is needed? :: When the plan is told to staff.
#+ far-11
## Contingencies: the whole decision table
| How likely is the loss? | Can be estimated | Can't be estimated |
| **Probable** | **Record it**, and disclose the nature | Disclose |
| **Reasonably possible** | Disclose the nature and the range | Disclose, and say that no estimate can be made |
| **Remote** | Usually nothing | Usually nothing |
* **A range with a best estimate**: record the best estimate. **With no best estimate**: record the **lowest** amount, and disclose the possible extra.
* **Guarantees** of someone else's debt are disclosed even if a loss is remote. A guarantee is also recorded at fair value when it is given.
* **Gains** are not recorded until they are realized. Disclose them with care. Insurance money up to the amount of a recorded loss is different: record it when it is **probable**.
* **Claims nobody has made yet**: disclose if it is probable that a claim will be made and a bad result is reasonably possible.
* **Commitments**, such as a fixed-price purchase contract, are disclosed. A loss on a firm purchase contract is **recorded**.
* **General reserves** for possible bad luck are not allowed.
J A suit will probably cost $200,000 to $500,000, and no amount in the range is better // Dr Loss from lawsuit 200,000 // Cr Estimated liability 200,000 // Disclose the possible extra 300,000.
$ A flood damages a building carried at $600,000 beyond repair. Insurance will probably pay $750,000. // Loss = 600,000 // Record a receivable up to the loss = 600,000 // Wait for the last **$150,000**, which is a gain
S ASC 450 (from FAS 5) | https://storage.fasb.org/fas5.pdf
## Reading a lawyer's letter
| The letter says | Year-end action |
| "We expect to lose, and to pay about $90,000" | Record 90,000 |
| "An unfavorable result is possible. The claim is for $1 million" | Disclose. The amount claimed is not the estimate |
| "The case has no merit" | Usually nothing |
| "We expect to **win** $400,000 from the other side" | Record nothing. It is a gain |
| "The case was settled on February 3 for $120,000" | Record 120,000 if the event came before year-end |
| "The accident happened on January 15" | Disclose if material. It is next year's loss |
## Warranties with entries
$ A company sells 1,000 machines at $800 with a two-year warranty. Repairs should cost 2% of sales in the first year and 4% in the second. It spends $11,000 this year. // Total expected cost = 800,000 x 6% = 48,000
J Year of sale // Dr Warranty expense 48,000 // Cr Warranty liability 48,000 // All of it now, to match the sale.
J Repairs made // Dr Warranty liability 11,000 // Cr Cash and parts 11,000 // No more expense.
* Ending liability = 48,000 - 11,000 = **$37,000**
| | Promise that it works | Extra service |
| Name | **Assurance** warranty | **Service** warranty |
| Sold apart? | No | Yes, or covers more than defects |
| Treatment | Accrue the cost | Separate performance obligation: defer the **revenue** |
## Issuing stock, with entries
J Issue 5,000 shares of $2 par common for $30 each, with $4,000 of costs // Dr Cash 146,000 // Cr Common stock 10,000 // Cr Additional paid-in capital 136,000 // Issue costs reduce paid-in capital.
J Issue 1,000 shares of $2 par for land. The stock trades at $35 // Dr Land 35,000 // Cr Common stock 2,000 // Cr Additional paid-in capital 33,000 // Use the fair value that is clearer.
$ Preferred and common are sold together for $120,000. The preferred is worth $50,000 and the common is worth $100,000. // Common = 120,000 x 100 / 150 = **$80,000** // Preferred = **$40,000** // If only one value is known, give that one its value and the other gets the rest
* **Stock subscriptions**: the amount owed by buyers is subtracted from equity, not shown as an asset, unless it is collected before the statements are issued.
* **Donated stock**: no income. It only changes the number of shares held.
## Treasury stock, both methods
$ Stock with a $1 par was first issued at $15. The company buys back 1,000 shares at $20, sells 400 at $26, and then 400 at $13.
| Event | Cost method | Par value method |
| Buy 1,000 at $20 | Treasury stock 20,000 | Treasury stock 1,000; paid-in capital 14,000; retained earnings 5,000 |
| Sell 400 at $26 | Paid-in capital from treasury +2,400 | Like a new issue: paid-in capital +10,000 |
| Sell 400 at $13 | Paid-in capital from treasury -2,400, then retained earnings -400 | Like a new issue: paid-in capital +4,800 |
J Cost method: sell 400 at $13 // Dr Cash 5,200 // Dr Paid-in capital, treasury stock 2,400 // Dr Retained earnings 400 // Cr Treasury stock 8,000
! Treasury stock never makes a gain or a loss in income. **Total equity** is the same under both methods.
* Treasury shares get no dividends and no votes, and are not outstanding for earnings per share.
## Dividends, with entries
| Date | Entry? |
| **Declaration** | Yes: retained earnings goes down and a liability goes up |
| **Record** | No. It fixes who gets paid |
| **Payment** | Yes: the liability is paid |
J Property dividend: give shares of another company that cost $40,000 and are worth $55,000. First, bring them to fair value // Dr Investment 15,000 // Cr Gain on investment 15,000
J Then declare // Dr Retained earnings 55,000 // Cr Property dividend payable 55,000
J 10% stock dividend on 50,000 shares of $1 par, trading at $18 // Dr Retained earnings 90,000 // Cr Common stock 5,000 // Cr Additional paid-in capital 85,000 // Small, under 20% to 25%: use **fair value**.
J 40% stock dividend on the same shares // Dr Retained earnings 20,000 // Cr Common stock 20,000 // Large: use **par**.
| | Total equity | Retained earnings | Par value a share | Shares |
| Cash dividend | Down | Down | Same | Same |
| Stock dividend | Same | Down | Same | Up |
| Stock split | Same | Same | **Down** | Up |
* **Liquidating dividend**: more than retained earnings. The extra comes out of paid-in capital, as it returns the owners' money.
$ Preferred: 2,000 shares, 5%, $100 par, cumulative, with two years unpaid **before** this one. $80,000 is declared. // Preferred gets 2,000 x 5 x 3 years = 30,000 // Common gets **$50,000** // Dividends in arrears are **disclosed**, never a liability until declared
## Owners of partnerships and S corporations
J A partner puts in land with a cost of $30,000, worth $50,000, with a $10,000 mortgage // Dr Land 50,000 // Cr Mortgage payable 10,000 // Cr Partner's capital 40,000 // The books use fair value. The tax return would use the partner's old basis.
$ Partners A and B get salaries of $40,000 and $20,000, then 10% interest on opening capital of $100,000 and $50,000, and split the rest 60:40. Income is $95,000. // Salaries 60,000 and interest 15,000 leave 20,000 // A = 40,000 + 10,000 + 12,000 = **$62,000**. B = 20,000 + 5,000 + 8,000 = **$33,000**
* If the salaries and interest are more than income, the shortage is **split** in the same ratio.
* **Draws** reduce capital. They are not an expense.
* There is no income tax expense, as the owners pay the tax.
? A loss is probable. It will be between $40,000 and $100,000, and $60,000 is the best estimate. What is recorded?
+ $60,000
- $40,000 :: The low end is used only if no amount is better.
- $70,000 :: The middle of the range is not used.
- $100,000 :: The high end is only disclosed.
= Record the best estimate, and disclose the other possible 40,000.
? A company guarantees a $300,000 bank loan of a supplier. The chance of default is remote. What is required?
+ Disclosure of the guarantee, and a liability for its fair value
- Nothing, as the loss is remote :: Guarantees are an exception.
- A $300,000 liability :: This is the most that could be lost, not the fair value.
- Disclosure only if default becomes probable :: Guarantees are always disclosed.
= A guarantee is a duty to stand ready, which has a value on day one.
? A company expects to win a patent suit and to get $2,000,000. Its lawyers call this probable. What is recorded?
+ Nothing
- A $2,000,000 receivable :: Gains wait until they are realized.
- The lowest amount in the likely range :: This rule is for losses.
- Deferred revenue of $2,000,000 :: No cash has come in.
= Gain contingencies are not recorded. They may be disclosed with care.
? Sales are $600,000. Warranty costs should be 1% in the year of sale and 3% the next year. $7,000 was spent this year, and the liability began at $5,000. What is the ending liability?
+ $22,000
- $17,000 :: This leaves out the opening balance.
- $4,000 :: This accrues only the first-year cost.
- $29,000 :: This leaves out the money spent.
= 5,000 + 600,000 x 4% - 7,000 = 22,000.
? A company buys 500 of its $5 par shares for $40 each and sells them later for $46. Under the cost method, what happens on the sale?
+ Paid-in capital goes up by $3,000
- A gain of $3,000 goes to income :: Trades in its own stock never touch income.
- Retained earnings goes up by $3,000 :: Retained earnings is never increased by such trades.
- Paid-in capital goes up by $20,500 :: This is the par value method.
= 500 x (46 - 40) = 3,000.
? There are 80,000 shares of $2 par common, trading at $25. A 5% stock dividend is declared. By how much does retained earnings fall?
+ $100,000
- $8,000 :: Par is used for large stock dividends.
- $92,000 :: This is the part that goes to paid-in capital.
- $0 :: This is true of a split.
= 80,000 x 5% x 25 = 100,000.
? What does a 2-for-1 stock split change?
+ Par value a share is cut in half
- Total par value doubles :: The number of shares doubles while par is halved.
- Retained earnings falls :: No entry is needed.
- Total equity rises :: Nothing came in.
= Only the number of shares and the par value of each change.
? Cumulative preferred: 1,000 shares, 6%, $100 par. No dividend was paid last year. $20,000 is declared this year. What do common owners get?
+ $8,000
- $14,000 :: This leaves out the missed year.
- $20,000 :: Preferred owners come first.
- $0 :: There is enough to pay both.
= 1,000 x 6 x 2 = 12,000. 20,000 - 12,000 = 8,000.
? A company distributes land with a carrying amount of $70,000 and a fair value of $90,000 to its owners. What is the total effect on retained earnings, after closing?
+ $70,000 decrease
- $90,000 decrease :: The 20,000 gain also goes into retained earnings.
- $20,000 increase :: This is only the gain.
- $110,000 decrease :: This subtracts the gain.
= Dividend -90,000, gain +20,000.
? Partners share income 70:30 after salaries of $30,000 for each. Income is $50,000. What is the first partner's share?
+ $23,000
- $35,000 :: This leaves out the salaries.
- $37,000 :: This adds a share of the shortage instead of subtracting it.
- $30,000 :: This leaves out the shortage.
= Shortage = 60,000 - 50,000 = 10,000. 30,000 - 7,000 = 23,000.
? Stock with a $10 par is issued for equipment with a list price of $70,000. 2,000 shares are issued, trading at $32. What is recorded for the equipment?
+ $64,000
- $70,000 :: A list price is not fair value.
- $20,000 :: This is par.
- $44,000 :: This is only the paid-in capital.
= Use the clearer fair value, which is the market price of the stock. 2,000 x 32 = 64,000.
% Probable loss, range with no best estimate :: Record the low end. Disclose the rest.
% Small and large stock dividends :: Small: fair value. Large: par value.
% Dividends in arrears :: Disclose. Not a liability until declared.
% Subscriptions receivable :: Subtract from equity.
#+ far-12
## The five steps in one contract
$ On May 1 a company signs a contract that can't be cancelled, to sell a machine and three years of support for $156,000. Alone, the machine sells for $140,000 and the support for $35,000. The customer also gets a $6,000 bonus back if the machine misses its speed target, which is unlikely. The machine is delivered on July 1, and support starts that day. The customer pays on August 1.
1. **Contract**: approved, with clear rights, terms and substance, and the customer will probably pay.
2. **Performance obligations**: two. The customer could buy the support elsewhere, and neither one changes the other.
3. **Price**: 156,000. The possible $6,000 is variable, but it will probably not be paid, so do not take it off.
4. **Allocate**: machine = 156,000 x 140 / 175 = **$124,800**. Support = 156,000 x 35 / 175 = **$31,200**
5. **Recognize**: the machine on July 1. The support over 36 months = 31,200 / 36 = $866.67 a month. This year = 31,200 x 6/36 = **$5,200**
J July 1: deliver // Dr Accounts receivable 156,000 // Cr Revenue, machine 124,800 // Cr Contract liability 31,200 // The right to be paid depends only on time, so it is a receivable.
J August 1: collect // Dr Cash 156,000 // Cr Accounts receivable 156,000
J December 31: six months of support // Dr Contract liability 5,200 // Cr Revenue, support 5,200
* The contract liability at year-end = 31,200 - 5,200 = **$26,000**
S ASC 606 (ASU 2014-09) | https://storage.fasb.org/ASU%202014-09_Section%20A.pdf
## Distinct or not?
Two tests, and **both** must be met: the customer can use it alone or with things it can easily get; **and** the promise is separate from the others in this contract.
| Promise | Obligations |
| Bricks, wiring and labor to build a wall | **One**: they are inputs to a finished wall |
| Printer and ink that other stores also sell | **Two** |
| Software, plus heavy changes that rewrite it | **One** |
| Software that works alone, plus standard updates | **Two** |
| Cleaning an office each night for a year | **One**: a series of the same service |
| Setting up a customer's account | **None**: it gives the customer nothing by itself |
## Price: the parts that move it
| Item | What to do |
| Bonus or penalty with **two** outcomes | Most likely amount |
| **Many** possible outcomes, or many similar contracts | Expected value |
| Any estimate | Include only what will **probably not be reversed** in a big way |
| Payment **more than a year** apart from delivery | Take out the interest |
| Paid in goods or stock | Use fair value |
| Coupons, slotting fees and other money paid **to** the customer | Reduce the price, unless you get something distinct at fair value |
| Sales tax collected | May be left out |
$ A bonus depends on the finish date: $50,000 (30% chance), $30,000 (50%) or $0 (20%). // Expected value = 50,000 x 30% + 30,000 x 50% = **$30,000**
J Sell goods for $121,000 due in two years. The rate is 10% // Dr Notes receivable 100,000 // Cr Sales 100,000 // 121,000 / 1.21 = 100,000. Then record interest of 10,000 and 11,000.
**A discount on a bundle** is normally spread over everything. Give it to **some** items only if you regularly sell each item alone, regularly sell that smaller bundle at about that discount, and the discounts are nearly the same.
## Over time or at a point in time?
**Over time** if any **one** is true: the customer **uses it up** as you work; you improve something the customer **controls**; or it has **no other use** to you **and** you have a right to be **paid for work so far**, with a profit.
**At a point in time**, look for these signs of control: a right to payment, title, possession, the risks and rewards, and acceptance.
| Measure of progress | Examples | Weakness |
| **Output** | Units delivered, milestones, appraisals | May miss work in progress |
| **Input** | Cost, hours, machine time | Must leave out waste, and big uninstalled materials |
* If you can't measure progress but expect to recover your costs, record revenue **equal to cost** until you can.
## Contract changes, with numbers
**The change is not distinct: catch up now.**
$ A building contract is for $2,000,000 with an expected cost of $1,500,000. After costs of $900,000, revenue is $1,200,000. The customer then changes the design. The price goes up $300,000 and the expected cost goes up $300,000. // Progress = 900,000 / 1,800,000 = 50% // Revenue to date = 2,300,000 x 50% = 1,150,000 // Catch-up = 1,150,000 - 1,200,000 = **-$50,000**
**The change is distinct and priced fairly: a new contract.** Leave the old one alone.
**The change is distinct but not priced fairly: spread forward.**
$ A gardening contract is $120,000 a year for two years. After one year, the fair price is $110,000. They agree on $100,000 for the second year and $85,000 a year for three more. // The new years are priced below the fair price, so join them with the year that was left // 100,000 + 255,000 = 355,000 over 4 years = **$88,750** a year
## Entries for a long construction job
$ A contractor has a $3,000,000 contract. In Year 1 it spends $800,000 and expects a total cost of $2,500,000. It bills $900,000 and collects $750,000. // Progress = 800,000 / 2,500,000 = 32% // Revenue = 3,000,000 x 32% = **$960,000**
J Costs // Dr Construction costs 800,000 // Cr Cash and payables 800,000
J Revenue // Dr Contract asset 960,000 // Cr Revenue 960,000
J Billing // Dr Accounts receivable 900,000 // Cr Contract asset 900,000
J Collection // Dr Cash 750,000 // Cr Accounts receivable 750,000
* **Balance sheet**: receivable 150,000 and contract asset 60,000. If billings had been higher than revenue, there would be a contract **liability**.
~ **Contract asset**: I did the work, but something other than time stands between me and my right to be paid. **Receivable**: only time does.
## Special cases, one line each
| Case | Rule |
| **Right of return** | Revenue only for what will be kept. Record a refund liability and an asset for goods coming back |
| **Consignment** | No revenue until the dealer sells to a customer |
| **Bill and hold** | Revenue only if there is a good reason, the goods are set apart and ready, and you can't use them for others |
| **Gift cards you expect never to be used** | Recognize in step with the cards that are used |
| **Agent** | Revenue is only the fee |
| **Free or cheap extras later** | A separate obligation if it is a **material right** |
| **Upfront fee** | Spread over the service, unless it pays for something distinct |
| **License to use** (software, films, songs) | At a point in time |
| **License to access** (brands, team names) | Over time |
| **Sales-based royalty** | When the sale happens |
| **Buyback right or duty** | Not a sale. Lease or loan |
$ A store sells $100,000 of gift cards and expects 10% never to be used. Customers use $54,000 this year. // Unused part = 10,000 x 54,000 / 90,000 = 6,000 // Revenue = 54,000 + 6,000 = **$60,000**
J Contract costs: a $30,000 commission on a five-year customer relationship // Dr Asset, cost to obtain contract 30,000 // Cr Cash 30,000
J Each year // Dr Amortization expense 6,000 // Cr Asset, cost to obtain contract 6,000
* **Impairment** of contract costs: write down if the asset is more than the money still to come less the costs still to come. It can't be reversed.
? A phone and a 20-month plan are sold for $900. Alone, the phone is $600 and the plan is $30 a month. What is recognized when the phone is handed over?
+ $450
- $600 :: The discount must be shared.
- $300 :: This takes the plan off at its full price.
- $900 :: The plan is delivered over 20 months.
= Plan = 600. Phone = 900 x 600 / 1,200 = 450.
? A consultant can earn a $100,000 bonus. There is a 65% chance of getting it. That is not enough to say that a big reversal of revenue is unlikely. What is included in the price?
+ $0
- $65,000 :: With two outcomes, use the most likely amount. The limit then applies.
- $100,000 :: It is the most likely amount, but a reversal is too likely.
- $35,000 :: This is the chance of failing.
= Variable price is included only if a significant reversal is probably not going to happen.
? A contractor has a $6,000,000 contract. Cost to date is $2,700,000, and $1,800,000 more is expected. $2,000,000 of revenue was recorded last year. What is this year's revenue?
+ $1,600,000
- $3,600,000 :: This is revenue to date.
- $700,000 :: This is cost to date less last year's revenue.
- $900,000 :: This is this contract's profit to date.
= 2,700,000 / 4,500,000 = 60%. 3,600,000 - 2,000,000 = 1,600,000.
? A contract for $1,000,000 now has an expected total cost of $1,080,000 and is 50% complete. Profit of $30,000 was recorded last year. What is this year's result?
+ $110,000 loss
- $80,000 loss :: The old profit must be reversed too.
- $40,000 loss :: The whole expected loss is recorded, not only half.
- $50,000 loss :: This takes the old profit off the loss.
= 80,000 + 30,000 = 110,000.
? A contractor has done $400,000 of work under a contract, billed $340,000 and collected $300,000. What is on the balance sheet?
+ Receivable $40,000 and contract asset $60,000
- Receivable $100,000 :: The unbilled part still depends on billing milestones.
- Contract asset $100,000 :: The billed part is a receivable.
- Receivable $40,000 and contract liability $60,000 :: Work is ahead of billing, so it is an asset.
= 340,000 - 300,000 = 40,000. 400,000 - 340,000 = 60,000.
? Goods are sold for $50,000 to a customer who pays with a note due in three years, with no interest. The present value is $43,192. What is recorded as sales?
+ $43,192
- $50,000 :: Part of it is interest.
- $6,808 :: This is the interest.
- $16,667 :: The goods have been delivered, so there is no spreading.
= Take out the interest when payment is more than a year away.
? A maker pays a supermarket $20,000 for shelf space and gets nothing else for it. Sales to the store are $300,000. What is revenue?
+ $280,000
- $300,000, with $20,000 of selling expense :: This is right only if a distinct service is received.
- $320,000 :: The payment goes to the customer.
- $300,000, with $20,000 as an asset :: No later benefit is shown.
= Payments to a customer reduce the price.
? A maker ships goods costing $30,000 to a dealer on consignment. The dealer sells 60% of them for $28,000 and keeps a 10% fee. What revenue does the maker record?
+ $28,000
- $25,200 :: The fee is a selling expense.
- $0 :: Goods sold to final customers count.
- $30,000 :: This is cost.
= Control passes when the dealer sells. The fee of 2,800 is an expense.
? Gift cards of $200,000 are sold. 5% are expected never to be used. $76,000 are used this year. What is revenue?
+ $80,000
- $76,000 :: This leaves out the unused part.
- $86,000 :: This takes the whole 10,000 at once.
- $200,000 :: Cards are a liability until they are used.
= 76,000 + 10,000 x 76,000 / 190,000 = 80,000.
? Which one is revenue recognized over time?
+ A made-to-order part that can't be sold to others, with a right to be paid for work so far
- A standard part made to stock :: It has another use, so control passes at delivery.
- A made-to-order part, with no pay if the customer cancels :: There is no right to payment for work so far.
- A software license that needs no updates :: This is a right to use, at a point in time.
= No other use, plus an enforceable right to payment, means over time.
? A $24,000 commission wins a 2-year contract. The customer will probably renew for 2 more years, and a renewal pays a commission of the same size. How is the $24,000 amortized?
+ Over 2 years
- Over 4 years :: Use a longer time only if the renewal commission is not of a similar size.
- Expensed at once :: The contract is longer than one year.
- At the end of the contract :: Amortize as the service is given.
= The renewal has its own equal commission, so this one covers only the first 2 years.
% Two tests for "distinct" :: The customer can use it alone or with other things it can get, and the promise is separate in this contract.
% Contract asset or receivable? :: Receivable if only time stands in the way of payment. Otherwise contract asset.
% Contract change that is not distinct :: Catch up now.
% Money paid to a customer :: Reduces revenue, unless something distinct is received.
#+ far-13
## Classify it, with numbers
$ Equipment is leased for 6 years. Its useful life is 8 years and its fair value is $100,000. Payments are $19,000 each year-end. The rate is 7% and the factor is 4.76654. It can be used by others, there is no purchase option, and title does not pass. // Term: 6 / 8 = **75%**, the major part, so it is a **finance lease** // Present value: 19,000 x 4.76654 = 90,564, or 90.6% of fair value. This test is met too
* Any **one** test is enough. The 75% and 90% lines are a common reading of the rule, not part of the rule itself.
* The **term test** is not used if the lease starts near the end of the asset's life, in about its last quarter.
* **Land** has no end of life, so a land lease can meet only the other tests.
* The test is done **once**, at the start. Do it again only if the contract changes, or if the term or a purchase decision changes.
S ASC 842 (ASU 2016-02) | https://storage.fasb.org/ASU%202016-02_Section%20A.pdf
## A finance lease, start to finish
$ Four payments of $25,000 are due each December 31. The rate is 7% and the factor is 3.38721. // Liability and asset = 25,000 x 3.38721 = **$84,680**
| Year | Interest, 7% | Payment | Liability paid | Liability left | Asset amortization | Total expense |
| Start | | | | $84,680 | | |
| 1 | 5,928 | 25,000 | 19,072 | 65,608 | 21,170 | **27,098** |
| 2 | 4,593 | 25,000 | 20,407 | 45,201 | 21,170 | **25,763** |
| 3 | 3,164 | 25,000 | 21,836 | 23,365 | 21,170 | **24,334** |
| 4 | 1,635 | 25,000 | 23,365 | 0 | 21,170 | **22,805** |
J Day one // Dr Right-of-use asset 84,680 // Cr Lease liability 84,680
J Year 1 payment // Dr Interest expense 5,928 // Dr Lease liability 19,072 // Cr Cash 25,000
J Year 1 amortization // Dr Amortization expense 21,170 // Cr Right-of-use asset 21,170
* **Current part** at the end of Year 1 = the principal paid in Year 2 = **$20,407**. It is not the whole payment of 25,000.
## The same lease as an operating lease
| Year | Lease cost | Interest inside it | Asset falls by | Asset left | Liability left |
| Start | | | | $84,680 | $84,680 |
| 1 | 25,000 | 5,928 | 19,072 | 65,608 | 65,608 |
| 2 | 25,000 | 4,593 | 20,407 | 45,201 | 45,201 |
| 3 | 25,000 | 3,164 | 21,836 | 23,365 | 23,365 |
| 4 | 25,000 | 1,635 | 23,365 | 0 | 0 |
J Year 1, in one entry // Dr Lease cost 25,000 // Dr Lease liability 19,072 // Cr Cash 25,000 // Cr Right-of-use asset 19,072
* The liability is the **same** for both kinds. The asset and the expense pattern differ.
* **Both cost $100,000** over four years. The finance lease only charges more of it early.
* **Cash flow**: the finance lease shows 19,072 in financing and 5,928 in operating. The operating lease shows 25,000 in operating.
## An operating lease with rising rent
$ Rent is $10,000, $11,000 and $12,000, at each year-end. The rate is 6%. // Liability = 9,434 + 9,790 + 10,075 = **$29,299** // Lease cost = 33,000 / 3 = 11,000 a year // Year 1: interest 29,299 x 6% = 1,758. The liability falls by 10,000 - 1,758 = 8,242. The asset falls by 11,000 - 1,758 = 9,242
J Year 1 // Dr Lease cost 11,000 // Dr Lease liability 8,242 // Cr Cash 10,000 // Cr Right-of-use asset 9,242
~ Asset falls by **cost less interest**. Liability falls by **cash less interest**.
## Services inside a lease
* A contract that also covers cleaning or upkeep has a **lease part** and a **service part**. Split the price by their standalone prices.
* A lessee may choose, for a class of asset, to **keep them together** as one lease. This makes the liability larger.
* **Property tax and insurance** for the lessor's benefit are not separate parts.
$ Rent is $60,000 a year with upkeep included. Alone, the lease would be $54,000 and the upkeep $18,000. // Lease part = 60,000 x 54 / 72 = **$45,000** // Upkeep = $15,000, expensed as it is used
## Changes after the start
| Change | What the lessee does |
| New lease term, or a new decision on a purchase option | Remeasure with a **new** rate |
| New amount probable under a residual guarantee | Remeasure with the **old** rate |
| The index goes up | Extra rent is a variable cost. Do not remeasure for this alone |
| More space, at a fair price | A **separate** new lease |
| Lease made longer or shorter by a new agreement | Remeasure with a new rate, and classify again |
| Asset impaired | Use the long-lived asset rules. An operating lease then has a front-loaded cost |
J The liability goes up $12,000 when a renewal becomes reasonably certain // Dr Right-of-use asset 12,000 // Cr Lease liability 12,000
**Notes** show lease costs by type, cash paid, the average term and rate left, and a table of payments for each of the next five years and after, tied to the liability.
? A 5-year lease has payments of $30,000 at the start of each year. The rate is 6%. The factor for 4 year-end payments is 3.46511. What is the lease liability right after the first payment?
+ $103,953
- $133,953 :: This includes the payment just made.
- $120,000 :: This is not discounted.
- $126,371 :: This treats all five payments as due at year-end.
= 30,000 x 3.46511 = 103,953.
? A 5-year lease has payments of $30,000 at the start of each year, and initial direct costs of $2,000. The rate is 6%. The factor for 4 year-end payments is 3.46511. What is the right-of-use asset at the start?
+ $135,953
- $103,953 :: This leaves out the first payment and the costs.
- $133,953 :: This leaves out the costs.
- $131,953 :: This subtracts the costs.
= 103,953 + 30,000 + 2,000 = 135,953.
? A finance lease liability is $200,000 at 5%. The first payment of $46,195 is at the end of Year 1. What are the financing and operating cash flows?
+ Financing $36,195 and operating $10,000
- Financing $46,195 :: The interest part is operating.
- Operating $46,195 :: This is right for an operating lease.
- Financing $10,000 and operating $36,195 :: These are the wrong way round.
= Interest = 200,000 x 5% = 10,000. 46,195 - 10,000 = 36,195.
? An operating lease has a liability of $80,000 at 5%. The yearly payment is $18,000 and the yearly lease cost is $19,000. By how much does the right-of-use asset fall in Year 1?
+ $15,000
- $14,000 :: This is the fall in the liability.
- $19,000 :: This leaves out the interest.
- $4,000 :: This is the interest.
= Interest = 4,000. 19,000 - 4,000 = 15,000.
? Which lease must a lessee classify as a finance lease?
+ A specialized machine that the lessor could not use for anyone else afterwards
- A 5-year lease of a truck with a 10-year life :: 50% is not the major part.
- A lease with a purchase option that will probably not be used :: It must be reasonably certain.
- A lease of a building with payments at 70% of fair value :: This is not substantially all.
= No alternative use to the lessor is one of the five tests.
? A 3-year lease has a 2-year renewal that the lessee is reasonably certain to use, and the lessee has put costly improvements in the building with a 10-year life. Over how long are the improvements amortized?
+ 5 years
- 3 years :: The renewal is reasonably certain.
- 10 years :: The lessee will leave before then.
- 2 years :: This is only the renewal.
= The shorter of useful life and lease term, with the renewal.
? A company signs a 12-month lease with an option to renew for 12 months that it is reasonably certain to use. Can it use the short-term election?
+ No, as the lease term is 24 months
- Yes, as the contract is for 12 months :: Renewals that are reasonably certain count.
- Yes, if the payments are small :: The test is about time, not amount.
- No, as the election is only for lessors :: It is for lessees.
= The term with likely renewals must be 12 months or less.
? Rent is $40,000 a year plus $6,000 a year for upkeep, which is also the standalone price. The lessee does not combine them. What goes in the liability?
+ The present value of $40,000 a year
- The present value of $46,000 a year :: This is right only if the lessee combines them.
- The present value of $6,000 a year :: This is the service.
- $46,000 :: Lease payments are discounted.
= The service part is an expense as it is received.
? A lessee's rent rises with the consumer price index. In Year 2 the index raises rent by $900. What does the lessee do?
+ Record $900 as a variable lease cost
- Remeasure the liability with the new index :: A change in an index alone does not trigger this.
- Add $900 to the right-of-use asset :: The extra is a cost of the year.
- Ignore it until the lease ends :: The rent is owed now.
= The liability keeps the index from the start, unless it is remeasured for another reason.
? Which one is the same for a finance lease and an operating lease with the same payments and rate?
+ The lease liability after each payment
- Expense in the first year :: A finance lease costs more early.
- The right-of-use asset after one year, with rising rent :: It falls in different ways.
- Cash flow from operations :: A finance lease shows principal in financing.
= Both use the same present value and the same interest method.
% Operating lease: how much does the asset fall? :: Lease cost less interest on the liability.
% Finance lease in the cash flow statement :: Principal in financing, interest in operating.
% Does a change in the index alone change the liability? :: No. It is a variable cost.
#+ far-14
## The whole provision, step by step
$ Book income before tax is $400,000. It includes $10,000 of municipal interest and $6,000 of fines. Tax depreciation is $50,000 more than book. Warranty cost accrued is $20,000 more than was paid. $14,000 of rent was received early and is taxed now. The rate is 25%.
| Step | Amount | Kind |
| Book income before tax | $400,000 | |
| Municipal interest | (10,000) | Permanent |
| Fines | 6,000 | Permanent |
| Extra tax depreciation | (50,000) | Temporary: deferred tax **liability** |
| Warranty not yet paid | 20,000 | Temporary: deferred tax **asset** |
| Rent received early | 14,000 | Temporary: deferred tax **asset** |
| **Taxable income** | **380,000** | |
1. **Current tax** = 380,000 x 25% = **$95,000**
2. **Deferred tax liability** = 50,000 x 25% = 12,500. **Deferred tax asset** = 34,000 x 25% = 8,500
3. **Deferred tax expense** = 12,500 - 8,500 = **$4,000**
4. **Total expense** = 95,000 + 4,000 = **$99,000**
5. **Check** = (400,000 - 10,000 + 6,000) x 25% = 99,000
J Record it // Dr Income tax expense, current 95,000 // Dr Income tax expense, deferred 4,000 // Dr Deferred tax asset 8,500 // Cr Income taxes payable 95,000 // Cr Deferred tax liability 12,500
* **Effective rate** = 99,000 / 400,000 = **24.75%**. Only permanent items move it away from 25%.
~ **Pay more tax now, less later: asset.** **Pay less now, more later: liability.**
S ASC 740 (from FAS 109) | https://storage.fasb.org/fas109.pdf // ASU 2019-12 | https://storage.fasb.org/ASU%202019-12.pdf
## Permanent or temporary?
| Permanent: never deferred | Temporary: always deferred |
| Municipal bond interest | Depreciation methods |
| Fines and penalties | Warranty and credit loss accruals |
| Premiums and proceeds on key-person life insurance, company as beneficiary | Rent, fees and gift cards received early |
| Entertainment, and half of most business meals | Installment sales |
| Part of dividends received from US companies | Equity method income not yet paid out |
| | Loss carryforwards |
| | Right-of-use asset and lease liability |
## Deferred taxes are about balances
Work from the **balance sheet**. Find the difference between the book amount and the tax basis, and multiply it by the **enacted** rate for the year it will turn around.
| | Book amount above tax basis | Book amount below tax basis |
| **Asset** | Deferred tax **liability** | Deferred tax **asset** |
| **Liability** | Deferred tax **asset** | Deferred tax **liability** |
$ Equipment has a book amount of $300,000 and a tax basis of $220,000. The warranty liability is $40,000, with a tax basis of zero. The rate is 25%. // Liability = 80,000 x 25% = 20,000. Asset = 40,000 x 25% = 10,000 // Net deferred tax liability = **$10,000**, noncurrent // If the net amount was $4,000 last year, deferred expense = 6,000
$ The rate is 25% this year. A law passed in December makes it 28% from next year. $100,000 of taxable differences turn around next year or later. // Deferred tax liability = 100,000 x 28% = **$28,000** // The change goes to **continuing operations** in the period the law is passed
! Use rates that are **enacted**. A bill that is likely to pass does not count.
## Losses and the allowance, with entries
Federal losses carry forward with no end date, and may offset only **80%** of taxable income in a later year. They can't be carried back.
$ Year 1 has a tax loss of $500,000. Year 2 has taxable income of $400,000 before the loss. The rate is 21%.
J Year 1: record the benefit // Dr Deferred tax asset 105,000 // Cr Income tax benefit 105,000 // 500,000 x 21% = 105,000.
J Year 1: it is more likely than not that 40% of it will never be used // Dr Income tax expense 42,000 // Cr Valuation allowance 42,000 // 105,000 x 40% = 42,000.
$ Year 2: the loss used is limited to 400,000 x 80% = 320,000 // Taxable income = 80,000. Tax = **$16,800** // Loss left = 500,000 - 320,000 = **$180,000**
| Supports the asset | Argues against it |
| Taxable differences that will turn around | Losses in recent years |
| Signed contracts and a strong backlog | Losses expected soon |
| Assets worth more than their tax basis | Carryforwards that expired unused before |
| A sensible tax plan the company would use | Unsettled events that could hurt profits |
* **More likely than not** means more than 50%. Hard facts, like recent losses, count for more than forecasts.
* A change in the allowance goes to **continuing operations**.
## Uncertain tax positions
1. **Recognize?** Is it more than 50% likely to hold up, on its **technical merits**, if an examiner with all the facts looks at it? If not, record no benefit.
2. **Measure.** Take the **largest amount that is more than 50% likely** to be kept, adding up from the top.
$ A company claims a $100,000 tax benefit. It passes step 1.
| Benefit kept | Chance | Chances added up |
| $100,000 | 10% | 10% |
| 80,000 | 25% | 35% |
| 60,000 | 25% | **60%** |
| 30,000 | 40% | 100% |
* The benefit is **$60,000**, the first one to pass 50%. The other $40,000 is a **liability**.
J Record the difference // Dr Income tax expense 40,000 // Cr Liability for unrecognized tax benefits 40,000
* **Later**, record the benefit when the odds pass 50%, the matter is settled, or the time limit for an examination ends.
* **Interest** is accrued. The company chooses whether to show interest and penalties as tax expense or not, and says which.
! Assume that the examiner **will** look and will know everything. "They will probably never check" is never a reason.
## Where tax shows up
* Tax is split among **continuing operations, discontinued operations, OCI** and items taken **straight to equity**.
* **Deferred tax** is one net **noncurrent** amount for each tax-paying entity and each tax authority. Do not net federal with state.
* **Public companies** show a table that explains the gap between the federal rate and their own, in amounts and percentages, with set categories, and taxes paid by place.
S ASU 2023-09 | https://storage.fasb.org/ASU%202023-09.pdf
? Book income before tax is $250,000. It includes $15,000 of municipal interest and $5,000 of fines. Tax depreciation is $30,000 more than book. The rate is 20%. What is current tax?
+ $42,000
- $48,000 :: This is total tax expense.
- $50,000 :: This taxes book income.
- $44,000 :: This leaves out both permanent items.
= (250,000 - 15,000 + 5,000 - 30,000) x 20% = 42,000.
? Book income before tax is $250,000. It includes $15,000 of municipal interest and $5,000 of fines. Tax depreciation is $30,000 more than book. The rate is 20% for all years. What is total tax expense?
+ $48,000
- $42,000 :: This is current tax only.
- $50,000 :: This leaves out the permanent items.
- $52,000 :: This has the wrong signs on the permanent items.
= 42,000 + 30,000 x 20% = 48,000. Check: 240,000 x 20% = 48,000.
? Which one creates a deferred tax asset?
+ Subscription money received and taxed now, but earned next year
- Installment sale profit taxed as cash comes in :: Tax comes later, so this is a liability.
- Municipal bond interest :: This is permanent.
- Prepaid insurance deducted when paid :: The deduction came early, so this is a liability.
= Tax is paid now and the income comes later, so future tax is lower.
? A liability for warranties is $60,000 on the books and has a tax basis of zero. The enacted rate is 25% now and 22% when the claims will be paid. What is recorded?
+ A deferred tax asset of $13,200
- A deferred tax asset of $15,000 :: Use the rate for the year it turns around.
- A deferred tax liability of $13,200 :: The deduction comes later, so it is an asset.
- Nothing until the claims are paid :: The difference exists now.
= 60,000 x 22% = 13,200.
? A company has a $300,000 loss carryforward and $250,000 of taxable income before using it. The rate is 21%. How much federal tax is owed?
+ $10,500
- $0 :: The loss can offset only 80% of income.
- $52,500 :: This does not use the loss.
- $42,000 :: This taxes the part that was offset.
= 250,000 x 80% = 200,000 used. 50,000 x 21% = 10,500.
? A deferred tax asset is $90,000. It is more likely than not that one-third will not be used. The allowance was $12,000 at the start of the year. What is this year's effect?
+ $18,000 more tax expense
- $30,000 more tax expense :: Some allowance was already there.
- $18,000 less tax expense :: A larger allowance raises expense.
- No effect :: The allowance must change.
= 90,000 / 3 = 30,000. 30,000 - 12,000 = 18,000.
? A tax position has a 45% chance of holding up on its merits. The company thinks there is only a 5% chance of an examination. What benefit is recorded?
+ None
- The full benefit :: The chance of being examined is ignored.
- 45% of the benefit :: Below 50%, nothing is recorded.
- 95% of the benefit :: This uses the chance of not being examined.
= It fails the first step.
? A $50,000 benefit passes the first step. The chances are: keep $50,000, 30%; keep $40,000, 15%; keep $25,000, 20%; keep $0, 35%. What benefit is recorded?
+ $25,000
- $50,000 :: Its chance is only 30%.
- $40,000 :: The chances add up to only 45%.
- $26,000 :: This is the expected value, which is not used.
= 30% + 15% + 20% = 65%, the first to pass 50%.
? In November, a law raises the rate from 21% to 26%. A company has a deferred tax liability of $42,000 at 21%. What is recorded?
+ $10,000 more tax expense in continuing operations
- $10,000 loss in OCI :: Rate changes always go through continuing operations.
- Nothing until the new rate starts :: Enactment is what matters.
- $2,100 more tax expense :: This is 5% of the tax, not of the difference.
= 42,000 / 21% = 200,000. 200,000 x 5% = 10,000.
? How is a net deferred tax liability shown?
+ Noncurrent
- Current :: No deferred tax is current any more.
- Split by the asset it comes from :: This was the old rule.
- Outside the balance sheet, in the notes :: It is recorded.
= All deferred taxes are noncurrent, netted within one tax authority.
? Net deferred tax liability went from $30,000 to $38,000, and none of the change came from OCI. Taxes payable for the year are $75,000. What is income tax expense?
+ $83,000
- $67,000 :: A rising liability adds to expense.
- $113,000 :: This adds the whole ending balance.
- $75,000 :: This leaves out deferred tax.
= 75,000 + 8,000 = 83,000.
% Quick check on total tax expense :: (Book income, after permanent items) x the rate, when rates do not change.
% How much income can a federal loss carryforward offset? :: 80% of taxable income in a year.
% Uncertain position: how much benefit? :: The largest amount that is more than 50% likely, adding from the top.
`);
