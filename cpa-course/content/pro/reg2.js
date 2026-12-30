/* More REG questions, Areas IV and V. Tax year 2026. Every wrong answer has its reason. */
COURSE.add('REG',String.raw`
#+ reg-7
? A spouse died in March 2026. The other spouse hasn't remarried by December 31. What is the filing status for 2026?
+ Married filing jointly
- Surviving spouse :: This is for the two years after the year of death.
- Single :: The year of death still counts as married.
- Head of household :: The survivor counts as married for 2026.
= A joint filing status is allowed for the year of death.
? A single woman pays over half the cost of her mother's apartment and claims the mother as a dependent. They live apart. What filing status fits?
+ Head of household
- Single :: A better status is open to her.
- Surviving spouse :: No spouse died.
- None, because they live apart :: A parent is the one person who may live elsewhere.
= Paying over half of a dependent parent's home gives head of household status.
? A 20-year-old full-time student earns $9,000, lives at home in the holidays and pays 30% of the student's own support. Can the parents claim the student as a dependent?
+ Yes, as a qualifying child
- No, because income is over $5,300 :: That test is for a qualifying relative.
- No, because the student is over 19 :: A full-time student qualifies until 24.
- Only as a qualifying relative :: Income is too high for that.
= A qualifying child has an age test and a self-support test, not an income test.
? For 2026, how much taxable income may a qualifying relative have?
+ Less than $5,300
- Less than $16,100 :: This is the single standard deduction.
- Less than $1,350 :: This is the smallest standard deduction of a dependent.
- Any amount :: Only a qualifying child has no income test.
= The gross income limit for a qualifying relative as a dependent is $5,300 in 2026.
? Three children together pay all of their father's support: 45%, 47% and 8%. Who may claim him, if the others sign?
+ Either the 45% or the 47% child
- Only the 47% child :: Anyone above 10% can be chosen.
- Any of the three :: The 8% child is not over 10%.
- Nobody, since none pays over half :: A shared support agreement solves this.
= Under a multiple support agreement, a person who paid over 10% may claim the dependent.
? A bank forgives $18,000 of a borrower's credit card debt. Just before, the borrower owed $50,000 and owned $45,000. How much is income?
+ $13,000
- $18,000 :: Part is left out because of insolvency.
- $5,000 :: This is the part left out.
- $0 :: The borrower was insolvent by less than the debt forgiven.
= Insolvent by 5,000, so 18,000 - 5,000 = 13,000 of cancelled debt is income.
? A worker sues after being fired and wins $20,000 for lost wages and $30,000 of punitive damages. How much is gross income?
+ $50,000
- $0 :: Only payments for physical injury are left out.
- $20,000 :: Punitive damages are taxed.
- $30,000 :: Lost wages are taxed outside of a physical injury case.
= Both replace taxed income or punish, and neither is for a physical injury, so both are gross income.
? A person pays for a $700 phone with digital coins bought for $450. What is reported?
+ A $250 capital gain
- Nothing, since it was a purchase :: Spending digital assets is a sale of property.
- $700 of ordinary income :: Only the growth is taxed.
- A $250 gift :: Nothing was given away.
= Digital assets are property. Spending them gives a gain: 700 - 450 = 250.
? A divorce agreement from 2022 orders $1,000 a month of alimony and $600 a month of child support. How much does the receiver include in income for a year?
+ $0
- $12,000 :: Alimony is taxed only for agreements up to 2018.
- $7,200 :: Child support is never taxed.
- $19,200 :: Neither kind is taxed here.
= For agreements from 2019 on, alimony isn't income and isn't deducted.
? A person wins $8,000 at a casino in 2026 and has $8,000 of proven losses. The person itemizes. How much of the losses can be deducted?
+ $7,200
- $8,000 :: Losses are cut to 90% from 2026.
- $0 :: Losses are allowed for those who itemize.
- $3,000 :: This is the yearly limit for net capital losses.
= From 2026, gambling losses count at 90%: 7,200. The other $800 is taxed.
? An employer gives each worker a $50 grocery gift card for the holidays. How is it treated?
+ As taxable wages
- As a tax-free small benefit :: Cash and gift cards never qualify as small benefits.
- As a tax-free gift :: Employers don't give tax-free gifts to workers.
- As tax-free up to $25 :: That is the limit for deducting business gifts.
= Cash and cards that work like cash are always a taxable fringe benefit.
? In 2026 an employer pays $5,000 for the care of a worker's child under a written plan. The worker's joint return shows wages of $90,000. How much is in the worker's income?
+ $0
- $5,000 :: A dependent care plan is a tax-free fringe benefit.
- $2,000 :: This treats $3,000 as the limit.
- $1,250 :: This uses the limit for separate returns.
= The tax-free limit for employer dependent care benefits is $7,500 from 2026.
? A worker gets nonqualified options to buy 200 shares at $15 and uses them when the shares are worth $40. What happens at exercise?
+ $5,000 of wages
- Nothing until sale :: That is the regular tax rule for incentive options.
- $5,000 of long-term capital gain :: The gain at exercise is pay.
- $8,000 of wages :: The price paid must come off.
= 200 x (40 - 15) = 5,000 of wages when a nonqualified stock option is used.
? A 52-year-old puts money in a traditional IRA for 2026. What is the most allowed?
+ $8,600
- $7,500 :: This leaves out the catch-up for people of 50 or more.
- $8,500 :: This uses the old catch-up of $1,000.
- $24,500 :: This is the limit for a 401(k).
= IRA limit 7,500 + 1,100 catch-up = 8,600.
? A 45-year-old takes $10,000 from a traditional IRA for a holiday. All past payments in were deducted. The tax rate is 24%. What is the total federal cost?
+ $3,400
- $2,400 :: This leaves out the 10% extra tax.
- $1,000 :: This is only the extra tax.
- $0 :: That would be a qualified Roth payment.
= Income tax 2,400 + 10% early payout tax 1,000 = 3,400 on the IRA.
? What is the tax effect when a worker gets restricted stock and makes an 83(b) election within 30 days?
+ The value today is wages now, and later growth is capital gain
- Nothing is taxed until the shares are sold :: The election speeds up the tax.
- The value at vesting is wages :: That is the result with no election.
- The tax is spread over the vesting years :: There is no such spreading.
= An 83(b) election taxes restricted stock at grant.
? A sole owner has a net profit of $40,000. How much self-employment tax is due, before any other wages, rounded to the dollar?
+ $5,652
- $6,120 :: This skips the 92.35% step.
- $2,826 :: This is the half that is deducted.
- $3,060 :: This uses 7.65%, only the worker's half.
= 40,000 x 92.35% x 15.3% = 5,652 of self-employment tax.
? A person makes candles for fun and sells some for $1,500. The materials for those cost $600, and the booth cost $400. It is a hobby. How much is taxed?
+ $900
- $500 :: The booth cost can't be deducted.
- $1,500 :: The cost of the goods sold still comes off sales.
- $0 :: Hobby income is taxed.
= Hobby income is taxed after the cost of goods sold. Other hobby costs aren't deductible.
? A family rents out its main home for 12 days during a sports event and gets $6,000. How is this reported?
+ It isn't reported at all
- $6,000 of rental income on Schedule E :: Under 15 days of rent is left out.
- $6,000 of business income on Schedule C :: No business is run here.
- Income less a share of the home's costs :: Neither the rent nor rental costs count.
= Rent for under 15 days a year is tax-free, and no rental costs are deducted.
? Which cost goes on Schedule C of a self-employed designer?
+ Business insurance for the studio
- The designer's own health insurance :: This is an adjustment before AGI.
- Half of self-employment tax :: This is an adjustment before AGI.
- Money taken home by the designer :: An owner's draw isn't a cost.
= Schedule C holds ordinary and necessary business costs, not the owner's personal deductions.
? A worker with a $40 regular hourly rate is paid $60 an hour for 150 hours of overtime required by federal law. The worker is single with income of $95,000. What is the 2026 overtime deduction?
+ $3,000
- $9,000 :: Only the extra part above the regular rate counts.
- $6,000 :: This is the regular rate, which doesn't count.
- $12,500 :: This is the most allowed, not the amount earned.
= Extra $20 x 150 hours = 3,000 overtime deduction.
? A single server has $30,000 of qualified tips and income of $110,000. What is the 2026 tips deduction?
+ $25,000
- $30,000 :: The deduction stops at $25,000.
- $12,500 :: This is the single limit for overtime.
- $0 :: Income is below the $150,000 line.
= Qualified tips are deducted up to $25,000, with no cut below $150,000 of income.
#+ reg-8
? A married couple files separate returns for 2026. One spouse has $6,000 of overtime premium. What is the overtime deduction?
+ $0
- $6,000 :: Married people must file a joint return to take it.
- $3,000 :: It isn't cut in half. It is lost.
- $12,500 :: This is the most for a single person.
= The overtime, tips and senior deductions need a joint return if the taxpayer is married.
? A single worker with $20,000 of qualified tips in 2026 also itemizes. How are the tips treated for Social Security and Medicare tax?
+ They are still taxed in full
- They are free of both, because of the tips deduction :: The deduction lowers income tax only.
- They are free above $25,000 :: There is no such rule for payroll tax.
- They are taxed only if the worker doesn't itemize :: Itemizing has no effect on payroll tax.
= The tips deduction cuts income tax. Payroll tax is still due.
? A married couple has taxable income of $900,000. Their factory earns qualified business income of $500,000, pays $150,000 of wages and has property that cost $400,000. What is the QBI deduction?
+ $75,000
- $100,000 :: This is 20% with no wage limit.
- $47,500 :: This is the smaller of the two wage tests. The larger is used.
- $0 :: Making goods isn't a specified service.
= Limit: the larger of 50% x 150,000 = 75,000 or 37,500 + 10,000 = 47,500. That is below 20% x 500,000.
? In 2026 a person earns $1,600 of qualified business income from a small shop run by that person. Taxable income is $40,000. What is the QBI deduction?
+ $400
- $320 :: This is 20%, but a $400 minimum applies from 2026.
- $1,600 :: The deduction isn't the whole profit.
- $0 :: The person takes an active part and has at least $1,000 of such income.
= From 2026 the QBI deduction is at least $400 with $1,000 or more of active business income.
? Where is the qualified business income deduction taken?
+ After AGI, whether or not the person itemizes
- On Schedule C, as a cost :: It doesn't lower business profit.
- Before AGI, as an adjustment :: It comes after AGI.
- Only on Schedule A :: Itemizing isn't needed.
= The QBI deduction lowers taxable income, not AGI or self-employment tax.
? A single consultant has taxable income of $150,000 and qualified business income of $80,000. Consulting is a specified service. What is the QBI deduction?
+ $16,000
- $0 :: The service rule matters only above $201,750.
- $30,000 :: This is 20% of taxable income, the larger amount.
- $400 :: This is only a minimum.
= Below the threshold every business gets the full rate: 20% x 80,000 = 16,000 of QBI deduction.
? A single person expects to owe $700 of income tax after withholding. Is there an estimated tax penalty?
+ No, because less than $1,000 is owed
- Yes, because withholding was short :: Small amounts carry no penalty.
- Yes, unless last year's tax was zero :: The $1,000 rule is enough alone.
- Only if AGI is above $150,000 :: That line decides between 100% and 110%.
= No underpayment penalty applies if the tax owed is under $1,000.
? A single person has wages of $230,000 in 2026. How much additional Medicare tax is due?
+ $270
- $2,070 :: This taxes all wages at 0.9%.
- $1,140 :: This uses 3.8%, the rate on net investment income.
- $0 :: Wages are above $200,000.
= 0.9% x (230,000 - 200,000) = 270 of additional Medicare tax.
? How do the 2025 through 2028 deductions for tips and overtime affect AGI?
+ They don't change it. They come off after AGI
- They lower it, like student loan interest :: They aren't adjustments before AGI.
- They raise it :: A deduction never raises income.
- They lower it only for people who don't itemize :: They come after AGI for everyone.
= The deductions for tips and overtime are taken after AGI, with the standard or itemized deduction.
? A single person of 68 has AGI of $95,000 in 2026. What is the senior deduction?
+ $4,800
- $6,000 :: It shrinks when income passes $75,000.
- $1,200 :: This is the part lost.
- $4,000 :: This cuts $100 for each $1,000, the rate for tips and overtime.
= 6,000 - 6% x (95,000 - 75,000) = 4,800 for the senior deduction.
? A single person with AGI of $108,000 pays $3,000 of interest on a 2025 loan for a new car put together in the US. What is the car loan deduction?
+ $1,400
- $3,000 :: Income is above $100,000, so it shrinks.
- $2,200 :: This cuts $100 for each $1,000. The car loan rate is $200.
- $0 :: It isn't fully gone.
= Over by 8,000: 8 x 200 = 1,600. 3,000 - 1,600 = 1,400 car loan interest.
? Which car loan qualifies for the 2025 through 2028 interest deduction?
+ A 2025 loan for a new pickup built in Michigan and used by the family
- A 2025 loan for a new car built in Germany :: Final assembly must be in the US.
- A 2025 loan for a used car built in Ohio :: The vehicle must be new to its first owner.
- A 2025 lease of a new car built in Ohio :: Leases don't count.
= The car loan must be from after 2024, for a new vehicle, for personal use, with final assembly in the US.
? A single person who doesn't itemize gives $1,400 cash to a public charity in 2026. How much can be deducted?
+ $1,000
- $0 :: From 2026 people who don't itemize get a limited deduction.
- $1,400 :: The limit is $1,000 for a single return.
- $300 :: This was a rule for 2020 and 2021.
= Non-itemizers deduct cash gifts up to $1,000, or $2,000 on a joint return, from 2026.
? A joint couple has a 2026 AGI of $330,000, and one spouse has $20,000 of qualified overtime premium. What is the overtime deduction?
+ $17,000
- $20,000 :: Income is above the $300,000 joint line.
- $12,500 :: This is the limit for a single return.
- $14,000 :: This cuts $200 for each $1,000, the car loan rate.
= Under the 25,000 joint limit: 20,000 - 30 x 100 = 17,000 of overtime.
? A couple has AGI of $100,000 and paid $11,000 of medical bills in 2026. Insurance paid back $1,500. How much is an itemized deduction?
+ $2,000
- $9,500 :: Only the part above 7.5% of AGI counts.
- $3,500 :: This forgets the insurance money.
- $0 :: The bills are above the floor.
= 11,000 - 1,500 - 7,500 = 2,000 of medical costs.
? In 2026 a couple with AGI of $300,000 pays $29,000 of state income tax and $16,000 of property tax. How much can they itemize?
+ $40,400
- $45,000 :: The cap applies.
- $10,000 :: This was the cap before 2025, and is the floor for very high incomes.
- $40,000 :: This was the 2025 cap.
= The state and local tax cap is $40,400 for 2026, and AGI is below $505,000.
? A person who itemizes has AGI of $120,000 and gives $5,000 cash to a public charity in 2026. How much is deducted?
+ $4,400
- $5,000 :: Gifts count only above 0.5% of AGI from 2026.
- $600 :: This is the part that doesn't count.
- $1,000 :: This is the limit for people who don't itemize.
= 5,000 - 0.5% x 120,000 = 4,400 of charity.
? A couple borrows $80,000 on a home equity loan and buys a boat. Is the interest an itemized deduction?
+ No, because the money didn't buy, build or improve the home
- Yes, up to $100,000 of loan :: That rule ended.
- Yes, because the home backs the loan :: How the money is used is what matters.
- Only half of it :: There is no such split.
= Mortgage interest counts only for loans used to buy, build or improve a main or second home.
? A single engineer has business income of $100,000 and taxable income of $120,000 before the QBI deduction, with no capital gains. What is the deduction?
+ $20,000
- $24,000 :: This is 20% of taxable income, which is the larger amount.
- $0 :: Engineering isn't a specified service, and income is below the threshold anyway.
- $100,000 :: The rate is 20%.
= QBI deduction: the smaller of 20% x 100,000 or 20% x 120,000 = 20,000.
? A lawyer is single, and taxable income is $400,000 in 2026, all from a law practice. What is the qualified business income deduction?
+ $0
- $80,000 :: Law is a specified service, and income is above the range.
- $400 :: This minimum doesn't apply here, because the income doesn't count as qualified business income.
- $40,000 :: There is no half rate.
= Above $276,750 for a single return, a specified service business gets no QBI deduction.
? Which income counts as qualified business income?
+ Profit of a bakery run as a sole business
- Wages from an S corporation the taxpayer owns :: Wages are left out.
- Guaranteed payments from a partnership :: These are left out.
- Dividends from a public company :: Investment income is left out.
= QBI is net profit from a US trade or business that passes to the owner.
? A partner's share of a loss is $50,000. Basis is $42,000 and the amount at risk is $30,000. The partner works full-time in the business. How much is deducted?
+ $30,000
- $42,000 :: The at-risk limit comes next and is lower.
- $50,000 :: Basis and at-risk limits both apply.
- $0 :: The loss isn't passive for someone who works there full-time.
= The loss limit is the lowest gate: at risk, 30,000. The rest is suspended.
? A married couple has AGI of $130,000 and a $16,000 loss from a rental they actively manage. How much can they deduct against wages?
+ $10,000
- $16,000 :: The $25,000 allowance shrinks above $100,000 of AGI.
- $25,000 :: The loss is smaller, and the allowance shrinks.
- $0 :: The allowance is gone only at $150,000.
= 25,000 - 50% x 30,000 = 10,000 of passive rental loss.
? A person has a passive loss of $9,000, dividends of $5,000 and passive income of $3,000. How much of the loss can be used?
+ $3,000
- $8,000 :: Dividends are portfolio income, not passive.
- $9,000 :: Passive losses only cover passive income.
- $0 :: The passive income can be covered.
= Passive losses offset passive income only. The other 6,000 is suspended.
? A single owner has a $400,000 loss from an active business in 2026 and wages of $500,000. How much of the business loss can be used this year?
+ $256,000
- $400,000 :: The excess business loss limit applies.
- $512,000 :: This is the joint amount.
- $0 :: Only the part above the limit waits.
= The excess business loss limit is $256,000 for a single person in 2026. The rest becomes a net operating loss.
? A net operating loss of $70,000 comes into a year with $75,000 of taxable income. How much is used?
+ $60,000
- $70,000 :: Only 80% of taxable income can be covered.
- $75,000 :: The loss is smaller, and the 80% limit applies.
- $56,000 :: This takes 80% of the loss, not of income.
= 80% x 75,000 = 60,000 of net operating loss. 10,000 goes on.
? A couple has three children of 4, 12 and 17, and AGI of $180,000. What are the 2026 child and other dependent credits in total?
+ $4,900
- $6,600 :: The 17-year-old is too old for the $2,200 credit.
- $4,400 :: The 17-year-old still gives $500.
- $1,500 :: This gives each child only $500.
= Child tax credit 2 x 2,200 = 4,400, plus 500 for the oldest.
? A student in the second year of college pays $3,200 of tuition and $400 for books. The parents' AGI is $110,000 on a joint return. What is the American opportunity credit?
+ $2,400
- $2,500 :: This is the most, at $4,000 of cost.
- $720 :: This is 20%, the lifetime learning rate.
- $2,300 :: This leaves out the books.
= 2,000 + 25% x (3,600 - 2,000) = 2,400 for the AOTC.
? Which credit can be paid out in part even when the tax is zero?
+ The American opportunity credit
- The lifetime learning credit :: It isn't refundable.
- The child and dependent care credit :: It isn't refundable.
- The foreign tax credit :: The extra is carried to other years.
= 40% of the American opportunity credit is refundable.
? In 2026 a joint couple with AGI of $100,000 pays $5,000 for the care of one child of 5 so both can work. What is the dependent care credit?
+ $1,050
- $1,750 :: Costs for one child stop at $3,000.
- $600 :: This uses 20%, the lowest rate.
- $1,500 :: This uses 50%, the rate for the lowest incomes.
= 3,000 x 35% = 1,050 for dependent care.
? A person has $13,000 of dividends and interest and $20,000 of wages. Can the person get the earned income credit for 2026?
+ No, because investment income is above $12,200
- Yes, because wages are low :: Investment income is a separate test.
- Yes, but at half :: There is no half credit for this.
- No, because the person has wages :: Wages are needed for this credit.
= The earned income credit is lost if investment income is above $12,200 in 2026.
? A single person has ordinary taxable income of $45,000 and a long-term gain of $10,000 in 2026. The 0% rate ends at $49,450. What is the tax on the gain, rounded to the dollar?
+ $833
- $1,500 :: Part of the gain is taxed at 0%.
- $0 :: The gain passes the 0% line.
- $1,221 :: This uses 22% on the part above the line.
= 45,000 + 10,000 - 49,450 = 5,550 x 15% = 833, on top of the regular tax bracket.
? A couple has AGI of $310,000, of which $40,000 is net investment income. What is the net investment income tax?
+ $1,520
- $2,280 :: This uses the 60,000 above the line, which is the larger amount.
- $11,780 :: This taxes all of AGI.
- $0 :: AGI is above $250,000.
= 3.8% x the smaller of 40,000 or 60,000 = 1,520 of net investment tax.
? Last year's AGI was $120,000 and last year's tax was $18,000. This year's tax will be $30,000. What is the least to pay during the year to avoid the estimated tax penalty?
+ $18,000
- $19,800 :: 110% applies only if last year's AGI was above $150,000.
- $27,000 :: This is 90% of this year's tax, the larger choice.
- $30,000 :: Paying it all isn't needed.
= Estimated tax safe harbor: the smaller of 90% x 30,000 or 100% x 18,000 = 18,000.
? Which item is added back in working out the alternative minimum tax?
+ State income tax that was itemized
- Mortgage interest on a loan to buy the home :: This is allowed for AMT.
- Gifts to charity :: These are allowed for AMT.
- Alimony received :: This isn't an AMT adjustment.
= State and local taxes are added back for the alternative minimum tax.
? A child of 12 has $5,000 of interest and no other income in 2026. How much is taxed at the parents' rate?
+ $2,300
- $5,000 :: The first $2,700 isn't taxed at the parents' rate.
- $3,650 :: Only $1,350 was taken off, in place of $2,700.
- $0 :: The amount is above $2,700.
= Kiddie tax: 5,000 - 2,700 = 2,300.
? What is the ordinary tax bracket math for a single person with taxable income of $30,000 in 2026? The 10% bracket ends at $12,400 and the next rate is 12%.
+ $3,352
- $3,600 :: This taxes everything at 12%.
- $3,000 :: This taxes everything at 10%.
- $2,112 :: This leaves out the 10% layer.
= 1,240 + 12% x 17,600 = 3,352 of tax by bracket.
#+ reg-9
? A corporation has taxable income of $300,000 before its $350,000 net operating loss carryforward from 2024. What is its federal tax this year?
+ $12,600
- $0 :: The loss can cover only 80% of taxable income.
- $63,000 :: This ignores the net operating loss.
- $50,400 :: This taxes the part that is covered.
= 300,000 - 240,000 = 60,000 x 21% = 12,600. The other 110,000 of loss goes on.
? A software firm with no property or people in State Z makes $2 million of yearly sales to customers there. State Z sets an economic nexus line of $500,000 for income tax. Does P.L. 86-272 protect the firm?
+ No, because software services aren't tangible goods
- Yes, because it has no office there :: The law covers only orders for tangible goods.
- Yes, because it is an online seller :: There is no such exception.
- No, because the law ended in 2018 :: Wayfair didn't end it.
= P.L. 86-272 covers only asking for orders of tangible goods, so nexus exists here.
? Book income is $200,000 after federal tax expense of $50,000. The books include $10,000 of municipal interest. What is taxable income with no other differences?
+ $240,000
- $260,000 :: Municipal interest comes off, not on.
- $190,000 :: Federal tax expense must be added back.
- $250,000 :: Municipal interest must come off.
= Schedule M-1: 200,000 + 50,000 - 10,000 = 240,000.
? Which book-tax difference is permanent?
+ A fine paid to the city
- A warranty estimate :: It is deducted when paid, later.
- Faster tax depreciation :: It turns around later.
- Rent received in advance :: It is taxed now and in the books later.
= A fine is never deducted for tax, so this difference on Schedule M-1 never turns around.
? A corporation has total assets of $14 million. Which schedule explains its book and tax income gap?
+ Schedule M-3
- Schedule M-1 :: This is for smaller companies.
- Schedule M-2 :: This explains retained earnings.
- Schedule K-1 :: This goes to partners and S corporation owners.
= Corporations with $10 million or more of assets file Schedule M-3.
? Opening retained earnings are $300,000, net income per books is $90,000 and cash dividends are $25,000. What does Schedule M-2 end with?
+ $365,000
- $390,000 :: Dividends must come off.
- $415,000 :: Dividends come off, not on.
- $275,000 :: Net income must be added.
= Schedule M-2: 300,000 + 90,000 - 25,000 = 365,000.
? Books show meals with clients of $8,000 and a show ticket for clients of $2,000. What is added back on Schedule M-1?
+ $6,000
- $4,000 :: This leaves out the entertainment.
- $5,000 :: Entertainment gets no deduction at all.
- $10,000 :: Half of the meals can be deducted.
= Half of meals (4,000) plus all entertainment (2,000) = 6,000 of permanent difference.
? A corporation has $40,000 of current and accumulated earnings and profits and pays its only owner $70,000. The stock basis is $18,000. How much capital gain does the owner have?
+ $12,000
- $30,000 :: Basis is used before there is a gain.
- $52,000 :: The dividend part isn't a gain.
- $0 :: The payout is more than earnings and profits plus basis.
= Distribution 70,000 - 40,000 dividend - 18,000 basis = 12,000.
? A corporation gives an owner land with a basis of $90,000 and a value of $60,000 as a payout, not in closing down. What loss does the corporation deduct?
+ $0
- $30,000 :: Loss on a payout of property isn't allowed.
- $60,000 :: Value isn't a loss.
- $15,000 :: There is no half rule.
= On a distribution a corporation reports gains but not losses. Selling the land first would have allowed the loss.
? A corporation's regular tax is $85,000 and it has $80,000 of general business credits. How much can it use this year?
+ $70,000
- $80,000 :: The credit has a limit.
- $60,000 :: This takes 25% from 100,000, not from the tax above 25,000.
- $63,750 :: This takes 25% of all the tax.
= General business credit limit: 85,000 - 25% x (85,000 - 25,000) = 70,000.
? A corporation keeps $900,000 more than its business needs so that owners avoid tax on dividends. Which tax can the IRS charge?
+ The accumulated earnings tax at 20%
- The built-in gains tax at 21% :: That is for S corporations that were C corporations.
- The net investment income tax at 3.8% :: That is for individuals, estates and trusts.
- The self-employment tax :: That is for individuals.
= Keeping earnings without a business need brings the accumulated earnings tax. Paying dividends avoids it.
? When does a personal holding company tax apply?
+ When a few people own over half the stock and most income is passive
- When a company has over 100 owners :: Few owners are what matters.
- When a bank keeps large reserves :: Banks are left out.
- When an S corporation has rent :: S corporations are left out.
= Five or fewer own over 50% in the last half of the year, and 60% of adjusted income is personal holding income.
? A corporation sells a loss of $30,000 on stock and has no capital gains this year. It had a $12,000 capital gain two years ago. What can it do?
+ Carry the loss back and use $12,000, then carry $18,000 forward
- Deduct $3,000 this year :: That is for individuals.
- Deduct $30,000 this year :: Corporate capital losses only cover capital gains.
- Lose it :: It goes back 3 years and forward 5.
= A corporation's capital losses go back 3 years, then forward 5.
? A furniture company outside State X sends people into State X only to ask for orders. Orders are approved and shipped from outside. Can State X charge net income tax?
+ No, Public Law 86-272 protects it
- Yes, because sales people visited :: Asking for orders is protected.
- Yes, because goods were delivered there :: Delivery by carrier is protected.
- Only if it has over 100 customers :: The number of customers doesn't matter here.
= P.L. 86-272 blocks state income tax nexus for asking for orders of goods.
? Which act in a state goes beyond the protection of Public Law 86-272?
+ Installing the machines that were sold
- Leaving free samples :: This is part of asking for orders.
- Giving out brochures :: This is part of asking for orders.
- Sending a sales person by car :: This is allowed.
= Repairs and installation aren't asking for orders, so they create state income tax nexus.
? A firm has business income of $800,000. In State Y it has 30% of sales, 10% of property and 20% of pay. The state uses three equal factors. How much is apportioned to State Y?
+ $160,000
- $240,000 :: This uses sales only.
- $480,000 :: This adds the factors without dividing by three.
- $80,000 :: This uses property only.
= Apportionment: (30 + 10 + 20) / 3 = 20% x 800,000 = 160,000.
? What did the Wayfair decision allow states to do?
+ Make sellers with no physical presence collect sales tax
- Tax the income of every online seller in full :: Income must still be apportioned.
- Tax sales of the federal government :: The case was about remote sellers.
- End Public Law 86-272 :: That law is still in force for income tax.
= Economic nexus from sales alone is enough for a state sales tax duty.
? A company headquartered in State A earns $40,000 of rent from idle land in State B. The rent isn't part of its business. Which state taxes it?
+ State B, where the land is
- State A, where the head office is :: Rent on land goes to where the land is.
- Both, by sales factor :: Nonbusiness income is allocated, not apportioned.
- Neither :: It is still income.
= Nonbusiness rent is allocated to the state of the property.
#+ reg-10
? An S corporation owner has a stock basis of $12,000. The year's items are income of $9,000 and a payout of $25,000. How much is capital gain?
+ $4,000
- $13,000 :: Income is added before payouts are taken off.
- $25,000 :: Basis comes first.
- $0 :: The payout is more than basis.
= Stock basis 12,000 + 9,000 = 21,000. 25,000 - 21,000 = 4,000 gain.
? An S corporation borrows $90,000 from a bank. A one-third owner guarantees the loan. How does the owner's basis change?
+ It doesn't
- Up by $30,000 :: Partners get basis from debts. S corporation owners don't.
- Up by $90,000 :: A guarantee gives nothing until the owner pays.
- Down by $30,000 :: The loan has no effect.
= Only a direct loan from the shareholder gives debt basis.
? An S owner has a stock basis of $5,000 and lent the company $10,000. The share of loss is $18,000. How much can be deducted under the basis rule?
+ $15,000
- $5,000 :: Debt basis counts too.
- $18,000 :: Basis limits the loss.
- $10,000 :: Stock basis is used first and counts.
= 5,000 stock + 10,000 debt basis = 15,000. The other 3,000 of loss waits.
? In which order does an S corporation shareholder adjust stock basis?
+ Income, then payouts, then losses
- Losses, then income, then payouts :: This would make payouts taxable more often.
- Payouts, then income, then losses :: Income always comes first.
- Any order the owner likes :: The order is fixed.
= Income raises basis first, distributions come next, and losses last.
#+ reg-11
? A public charity had gross receipts of $38,000 last year. What does it send to the IRS?
+ Form 990-N, the online postcard
- Form 990 :: The full form is for larger groups.
- Form 990-PF :: This is for private foundations.
- Nothing :: Only churches and a few others are free of filing.
= Exempt groups with receipts of $50,000 or less may file Form 990-N.
? A college runs a public car wash daily. It earns $21,000 after costs. How much tax is due on this unrelated business income?
+ $4,200
- $4,410 :: The first $1,000 is free.
- $0, because the money pays for scholarships :: How the money is spent doesn't matter.
- $7,400 :: This uses 37%, the top rate for individuals.
= (21,000 - 1,000) x 21% = 4,200 for the exempt organization.
? A partner gets a one-fourth interest in capital worth $40,000 for legal work done to form the partnership. What is the tax result for the partner?
+ $40,000 of ordinary income
- No income, since partnership contributions are tax-free :: That rule is for property, not services.
- $40,000 of long-term capital gain :: Pay for work is ordinary.
- $10,000 of ordinary income :: The interest itself is worth $40,000.
= A capital interest for services is pay at its value, and that becomes the partner's basis.
? A partner puts in equipment with a basis of $25,000 and a value of $60,000 for a 10% interest. How much gain is taxed?
+ $0
- $35,000 :: Property goes into a partnership tax-free.
- $3,500 :: The percent doesn't matter.
- $35,000, because the 80% test isn't met :: The 80% test is for corporations.
= Section 721 has no control test. The partner's basis is 25,000.
? How are guaranteed payments to a partner for services treated?
+ Ordinary income that counts for self-employment tax
- Wages shown on a W-2 :: Partners aren't employees of their partnership.
- A tax-free return of capital :: They are pay.
- Capital gain :: They are ordinary.
= The partnership deducts a guaranteed payment, and the partner has self-employment income.
? A partner's outside basis is $16,000. The partner gets $10,000 cash and land with a basis to the partnership of $9,000, worth $14,000. The partner stays in. What is the partner's basis in the land?
+ $6,000
- $9,000 :: Only 6,000 of outside basis is left after the cash.
- $14,000 :: Value isn't used.
- $0 :: Some basis is left.
= Cash first: 16,000 - 10,000 = 6,000, which limits the basis of the property distributed.
? A one-third partner's basis is $30,000. The partnership borrows $60,000 that all partners share equally. What is the partner's basis now?
+ $50,000
- $30,000 :: Partnership debt raises basis.
- $90,000 :: Only one-third of the debt belongs to this partner.
- $10,000 :: More debt raises basis, not lowers it.
= Share of liabilities: 60,000 / 3 = 20,000, added to outside basis.
? A partner sells an interest with a basis of $50,000 for $45,000 cash. The buyer takes over the partner's $20,000 share of debts. What is the gain or loss?
+ $15,000 gain
- $5,000 loss :: The debt relief counts as money received.
- $35,000 gain :: Basis is 50,000, not 30,000.
- $20,000 gain :: Cash and debt together are 65,000.
= Sale of an interest: 45,000 + 20,000 - 50,000 = 15,000.
? A single person owns 100% of an LLC and files no election. How is its profit reported?
+ On the owner's Schedule C
- On Form 1065 :: That needs two or more owners.
- On Form 1120 :: That needs an election to be a corporation.
- It isn't taxed :: The owner is taxed.
= A single-member LLC is disregarded unless it elects otherwise.
? Three people form an LLC and want it taxed as an S corporation. What must be filed with the IRS?
+ Form 2553
- Form 1065 :: This is the partnership's yearly return.
- Form 1023 :: This is for a charity's exemption.
- Nothing, since LLCs are S corporations by default :: The default is a partnership.
= An eligible LLC that files a valid S election on Form 2553 is treated as a corporation without Form 8832.
? Founders expect large early losses paid for by a bank loan to the business. Which form lets the bank loan raise their basis?
+ An LLC taxed as a partnership
- An S corporation :: Company debt gives its owners no basis.
- A C corporation :: Losses stay in the company.
- An LLC taxed as a C corporation :: Losses stay in the company.
= Only partnership tax rules put entity debt into the owners' basis.
? Which income of a charity is unrelated business income?
+ Profit from a parking lot open to the public every day
- Interest on its savings :: Investment income is left out.
- Sales in a shop staffed by volunteers :: Work done by unpaid people is left out.
- Sales of donated clothes :: Selling donated goods is left out.
= A regular business not related to the exempt purpose gives unrelated business income.
? An exempt organization hasn't filed its yearly return or notice for three years in a row. What happens?
+ It loses its exemption automatically
- It pays a $1,000 fee and carries on :: The loss of exemption is automatic.
- Nothing, if receipts were small :: Small groups must still send the Form 990-N postcard.
- It becomes a private foundation :: That is a different matter.
= Three missed years on Form 990 end the exemption. The group must apply again.
? A 501(c)(3) organization gives money to a candidate for mayor. What is the likely result?
+ It can lose its exemption
- Nothing, if the gift is small :: The ban on campaigning is complete.
- The candidate pays the tax :: The rule is on the organization.
- It must file as a partnership :: It would not become one.
= A 501(c)(3) charity may not take part in campaigns at all.
`);
