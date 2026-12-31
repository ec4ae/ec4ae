/* More TCP questions: pass-through entities, trusts, exempt groups, entity planning and property. */
COURSE.add('TCP',String.raw`#+ tcp-5
? An S shareholder opens the year with a stock basis of $22,000. Her share of items: ordinary income $14,000, tax-exempt interest $2,000, meals not deducted $3,000. She gets $10,000 cash. What is her closing stock basis?
+ $25,000
- $28,000 :: Meals that can't be deducted still lower basis
- $23,000 :: Tax-exempt interest raises basis
- $35,000 :: The payout lowers basis
= 22,000 + 14,000 + 2,000 - 10,000 - 3,000.
? An S shareholder has a stock basis of $24,000 and no loans. His shares are a $30,000 ordinary loss and a $10,000 charity gift by the company. How much ordinary loss passes the basis limit?
+ $18,000
- $24,000 :: The gift takes part of the basis too
- $30,000 :: Basis isn't large enough
- $14,000 :: Gifts don't come first; items share the basis by size
= 24,000 x 30,000 / 40,000. The gift gets the other 6,000.
? Which action raises the debt basis of an S corporation shareholder?
+ Lending the company $30,000 of her own money
- Guaranteeing the company's $30,000 bank loan :: A promise isn't a loan by her
- The company borrowing $30,000 from a bank :: Company debt gives S owners no basis
- Having her other company lend $30,000 :: The money must come from her directly
= Only direct loans from the shareholder give debt basis.
? An S shareholder's stock basis is zero. Her $50,000 loan to the company has been cut to a basis of $20,000 by past losses. This year her income share is $36,000, with no payout. What are the closing bases?
+ Loan $50,000 and stock $6,000
- Loan $20,000 and stock $36,000 :: Income rebuilds the loan first
- Loan $56,000 and stock $0 :: Loan basis can't pass the loan's face amount
- Loan $38,000 and stock $18,000 :: No even split applies
= The loan needs 30,000 to come back to full. The other 6,000 goes to stock.
? An S corporation repays $10,000 of a shareholder's $40,000 note, whose basis is $30,000. How much gain does the shareholder have?
+ $2,500
- $0 :: The loan's basis is below its face
- $10,000 :: Part of the payment returns basis
- $7,500 :: That's the tax-free part
= Tax-free: 10,000 x 30/40 = 7,500. The rest is income.
? Two calendar years ago an S corporation passed out losses that beat a shareholder's basis by $9,000. He sells all of his stock this year to a stranger with no new basis. What happens to the $9,000?
+ It is lost
- He deducts it on the sale :: Losses held for lack of basis end with the stock
- The buyer deducts it :: They belong to the seller only
- It becomes a capital loss :: The law doesn't change its kind
= Losses held by the basis limit are personal and need new basis. Add basis before you sell.
? An S corporation has two owners. On day 146 of a 365-day year Theo sells all of his 25% to a new owner. The company earns $200,000. What is Theo's share without a special election?
+ $20,000
- $50,000 :: He owned for only part of the year
- $30,000 :: That's the buyer's share
- $0 :: He owned shares for 146 days
= 200,000 x 146/365 x 25%. Income is spread evenly over the days.
? An S corporation's election ends on day 74 of a 365-day year, so 73 days are in the S year. Income for the year is $730,000. By daily shares, how much is taxed to the C corporation?
+ $584,000
- $146,000 :: That's the part taxed to the owners
- $730,000 :: The first 73 days are still S days
- $365,000 :: The year is split by days, not in half
= 292 days x 2,000 a day. The S days take the other 146,000.
? Owners holding what part of the shares must agree to end an S election by choice?
+ More than 50%
- 100% :: All must agree to begin, not to end
- Two-thirds :: No such test
- 80% :: That's the control test for corporations
= All shareholders must agree to the election. More than half can revoke it.
? A calendar-year S corporation wants to end its election from January 1, 2026. By when must it file?
+ March 15, 2026
- December 31, 2026 :: This would be effective for the next year, unless a later date is set
- January 1, 2026 :: There are two and a half months of grace
- April 15, 2026 :: That's too late for January 1
= A revocation by the 15th day of the third month works back to the first day of the year.
? A shareholder with 5% of an S corporation sells one share to a nonresident alien on August 9. What happens?
+ S status ends for all owners on August 9
- S status ends next January 1 :: This is the date for the passive income rule
- Only that share is taxed as a C share :: Status is for the whole company
- Nothing, since the share is tiny :: Any ineligible owner breaks the rule
= A broken rule ends the election on the day it happens. The IRS can forgive honest mistakes that are fixed fast.
? An S corporation pays $9,000 of health insurance for an employee who owns 10% of it. How is this treated?
+ It is added to her wages, and she may deduct it before AGI
- It is tax-free to her :: That is for owners of 2% or less
- It is a payout of profit :: It is pay for work
- It isn't deductible by the company :: The company deducts it as wages
= Owners of more than 2% are treated like partners for fringe benefits.
? An S corporation with AAA of $30,000, old E&P of $20,000 and a sole owner with a stock basis of $35,000 pays $60,000. How much is capital gain?
+ $5,000
- $25,000 :: The dividend from old E&P doesn't use basis
- $10,000 :: Work through all four layers
- $0 :: The payout is larger than AAA, E&P and basis allow
= 30,000 free, 20,000 dividend, 5,000 free (rest of basis), then 5,000 gain.
? Municipal bond interest of $4,000 is earned by an S corporation with old E&P. What changes?
+ Stock basis rises, but AAA doesn't
- AAA rises, but stock basis doesn't :: It's the other way round
- Both rise :: Tax-exempt income is kept in a separate account, not AAA
- Neither changes :: Basis must rise, or the income would be taxed later
= Tax-exempt income goes to the other adjustments account.
? A partner gives equipment with a basis of $18,000 and value of $50,000 for a one-third interest. The partnership has no debt. What are the partner's outside basis and the partnership's basis?
+ $18,000 and $18,000
- $50,000 and $50,000 :: No gain was taxed, so basis doesn't rise to value
- $18,000 and $50,000 :: The partnership takes the partner's basis
- $50,000 and $18,000 :: The partner's basis carries into the interest
= Tax-free going in means the old basis is kept on both sides.
? A person gets a 20% interest in the capital of a partnership for services. The interest is worth $45,000. What does she report?
+ $45,000 of ordinary income
- Nothing :: That's usual for an interest in future profit only
- $45,000 of capital gain :: It is pay for work
- $9,000 of ordinary income :: The value given is already for her 20%
= A capital interest has value today, so it is pay. The partnership deducts it or adds it to an asset.
? A partner gives land with a basis of $30,000 and a $90,000 mortgage for a 25% interest. The partnership takes over the loan, and the partner's share of it after is $22,500. What gain results?
+ $37,500
- $60,000 :: She keeps a share of the loan
- $0 :: Debt relief is above basis
- $67,500 :: Basis comes off first
= Net debt relief 67,500 - basis 30,000.
? Land given by a partner had a basis of $70,000 and a value of $50,000. Three years later the partnership sells it for $44,000. The partner has a 50% share. How is the $26,000 loss shared?
+ $23,000 to the giver and $3,000 to the other partner
- $13,000 each :: The loss built in before belongs to the giver
- $26,000 to the giver :: The later drop is shared
- $20,000 to the giver and $6,000 to the other :: The later drop is split by half
= Built-in loss 20,000 to the giver. The later 6,000 is split evenly.
? A partner gives property worth $200,000 with a basis of $80,000. One month later the partnership pays her $50,000 as part of the plan. How much gain does she have?
+ $30,000
- $0 :: A payout this soon is taken to be a sale
- $50,000 :: The sold part has basis too
- $120,000 :: Only a quarter was sold
= Sold 50/200 = 25%: 50,000 - 25% x 80,000.
? A new partner gives cash of $40,000 for a 10% interest. The partnership owes $150,000 of nonrecourse debt shared by profits. What is the opening outside basis?
+ $55,000
- $40,000 :: A share of debt counts as cash put in
- $190,000 :: Only 10% of the debt is hers
- $25,000 :: The debt adds, it doesn't come off
= 40,000 + 10% x 150,000. Her share of debt counts as cash put in.
? A partner gives property held for three years to a partnership. When does the partnership's holding period for it begin?
+ When the partner's holding period began
- On the day it was given :: Holding time carries over with the basis
- On the first day of the next year :: No such rule
- When it is first used :: That matters for depreciation
= Basis and holding time travel together in a tax-free contribution of capital or business property.
? An LLC taxed as a partnership borrows $80,000 from a bank. No member guarantees it. How is the debt shared for basis?
+ As nonrecourse debt, mostly by profit shares
- All to the managing member :: No one must pay it personally
- To no one, since it's an LLC :: Partners get basis even for nonrecourse debt
- As recourse debt by capital :: A lender can reach only the company
= With no guarantee, no member bears the risk, so it is nonrecourse to all.
? A partner's outside basis is $12,000. During the year she gets $9,000 cash, and her share of partnership losses is $8,000. Income is zero. How much loss can she use?
+ $3,000
- $8,000 :: The payout comes before the loss
- $4,000 :: Basis is 12,000 and the payout is 9,000
- $0 :: Some basis is left after the payout
= 12,000 - 9,000 = 3,000. The other 5,000 waits.
? A partnership pays off $100,000 of recourse debt. A general partner's share of it was $40,000, and her outside basis before was $31,000. What happens?
+ She has a $9,000 gain
- Nothing, since no cash came to her :: Less debt counts as cash paid to her
- Her basis rises by $40,000 :: It falls
- She has a $40,000 gain :: Basis covers most of it
= A drop in debt share is a cash payout: 40,000 - 31,000.
? A partner's outside basis is $50,000. In a current distribution she gets $20,000 cash and stock in trade with an inside basis of $18,000 and value of $25,000. What is her outside basis after?
+ $12,000
- $5,000 :: Inside basis counts, not value
- $30,000 :: The property lowers basis too
- $0 :: Zero would be right only when she leaves
= 50,000 - 20,000 - 18,000. Cash first, then the property's inside basis.
? In a liquidating distribution a partner with an outside basis of $64,000 gets $10,000 cash and land with an inside basis of $20,000, value $90,000. What is his basis in the land?
+ $54,000
- $20,000 :: When leaving, the property takes all that's left
- $90,000 :: Value isn't used
- $44,000 :: Take off only the cash
= 64,000 - 10,000. No gain or loss is recognized.
? A partner leaves and gets only cash of $35,000 and receivables with an inside basis of $5,000. Her outside basis is $52,000. What is the result?
+ A $12,000 capital loss
- No loss, since property came out :: Loss is allowed with only cash, receivables and inventory
- A $17,000 loss :: The receivables take their basis first
- Receivables with a basis of $17,000 :: Their basis can't rise above the inside basis
= 52,000 - 35,000 - 5,000. No other property is there to take the rest.
? Which partnership payout to a continuing partner creates gain?
+ Cash above the partner's outside basis
- Land worth more than outside basis :: Its basis is cut instead
- Equipment with a low inside basis :: No gain on property
- Cash equal to outside basis :: Basis falls to zero with no gain
= In a current distribution only money above basis makes gain.
? A partner sells her interest for $70,000 cash. The buyer takes over her $20,000 share of debt. Her outside basis is $65,000, including that debt. What is her total gain?
+ $25,000
- $5,000 :: Debt relief is part of the price
- $45,000 :: Basis already includes the debt
- $90,000 :: Basis comes off
= 70,000 + 20,000 - 65,000. Leaving debt behind is part of the price.
? A partner sells for a total gain of $10,000. Her share of gain in hot assets is $16,000. What does she report?
+ $16,000 ordinary income and a $6,000 capital loss
- $10,000 ordinary income :: The two parts are figured apart
- $10,000 capital gain :: Hot assets make ordinary income
- $16,000 ordinary income only :: The total must come to 10,000
= The capital part is what is left: 10,000 - 16,000 = a loss of 6,000.
? Which asset is a hot asset when an interest in a cash-method partnership is sold?
+ Receivables not yet taxed
- Land held for investment :: Its gain is capital
- Cash :: It holds no gain
- Goodwill the partnership created :: Its gain is capital
= Hot assets are those that would give ordinary income: receivables, inventory, and depreciation to be recaptured.
? Nora pays $200,000 for a 40% partnership interest. The partnership has no debt and an inside basis of $350,000, with a 754 election. What is her special basis adjustment?
+ $60,000
- $150,000 :: Compare with her 40% share only
- $200,000 :: That's what she paid
- $24,000 :: The adjustment isn't shared again
= 200,000 - 40% x 350,000. It belongs to Nora alone.
? Under a section 754 election, who shares the basis adjustment after a partnership payout made a retiring partner report gain?
+ The remaining partners, through the common assets
- The retiring partner :: He is gone
- Only the newest partner :: That is the rule after a sale of an interest
- No one :: The election covers payouts too
= After a payout, section 734(b) changes the partnership's own basis. After a sale, 743(b) helps only the buyer.
? A partner dies, and her heir takes over the interest. Partnership assets have gone up a lot. Why might the heir ask for a 754 election?
+ To raise the inside basis to match the new outside basis
- To avoid estate tax :: The election has no effect on that
- To end the partnership :: It doesn't
- To raise the outside basis :: That steps up at death without any election
= Without it, the heir would be taxed on gain that arose before the death.
? A partnership has a built-in loss of $400,000 in its assets when a 30% interest is sold. No 754 election is in force. What must happen?
+ The buyer's inside basis is adjusted down
- Nothing, with no election :: Above $250,000 of built-in loss the adjustment is forced
- The partnership ends :: It goes on
- The seller loses the loss :: The rule is about the buyer's share of inside basis
= The forced adjustment stops the same loss from being used twice.
? Two people own a partnership equally. One buys the other's whole interest. What happens to the partnership for tax?
+ It ends, because only one owner is left
- It goes on until year-end :: It ends on the day of the sale
- It becomes an S corporation :: This needs an election and a corporation
- It goes on, since the business does :: A partnership needs two owners
= With one owner left there is no partnership. The business is now a sole business of the buyer.
? A partnership earns $90,000 before a $24,000 guaranteed payment to Lia, who has a one-third share. What is Lia's total ordinary income?
+ $46,000
- $54,000 :: Her share must be taken after the payment is deducted
- $30,000 :: The guaranteed payment is added
- $24,000 :: Her profit share is added
= (90,000 - 24,000) / 3 = 22,000, plus 24,000.
? A partner owns 60% of a partnership and sells it a machine at a $20,000 gain. The partnership will depreciate it. How is the gain taxed?
+ As ordinary income
- As a section 1231 gain :: A sale to a controlled partnership changes this
- Not at all :: Only losses are blocked
- As a long-term capital gain :: Same reason: control above 50%
= Gain on property that isn't a capital asset to a partnership controlled over 50% is ordinary.
? A 55% partner sells land to the partnership at a $30,000 loss. What can the partner deduct?
+ Nothing
- $30,000 :: A loss with an entity owned over 50% isn't allowed
- $13,500 :: No part for the other owners is allowed
- $3,000 :: The loss never becomes a capital loss
= The rule for losses covers a partner and a partnership owned more than 50%. The partnership may use the lost amount against later gain.
? A partnership has partners with these years: A 40% March, B 35% December, C 25% December. Which year must it use?
+ December
- March, since A is the largest :: The test is over 50% with the same year
- The year with least deferral :: That comes only if the first two tests fail
- Any year it likes :: The choice is limited
= B and C together own 60% and share a December year.
? Which partnership can elect out of the central IRS audit system?
+ One with 20 partners, all of them people or corporations
- One with 40 people and one trust as partners :: A trust as partner blocks it
- One with 130 people as partners :: The most is 100
- One with another partnership as partner :: A partnership as partner blocks it
= The choice is made each year on a timely return. All partners must be people, corporations, or estates of partners who died.
? What does "substantial economic effect" test?
+ Whether a special split changes what partners really receive
- Whether the partnership has a business purpose :: That's a different doctrine
- Whether income is above expenses :: Profit isn't the point
- Whether partners own equal shares :: Shares may differ
= The split must follow through to the money, by way of capital accounts and final payouts.
? A calendar-year partner has a guaranteed payment from a partnership with a year ending June 30, 2026. It was deducted in that year, though $5,000 was paid in December 2025 and the rest in 2026. In which year is it all income?
+ 2026
- 2025 for the part paid in 2025 :: Income follows the partnership's year-end
- 2027 :: The year ended in 2026
- Half in each year :: No split
= A partner reports it in the tax year in which the partnership's year ends.
? A trust has taxable interest of $30,000, a $15,000 capital gain kept in principal, and $5,000 of deductible trustee fees. It has no tax-exempt income. What is distributable net income?
+ $25,000
- $40,000 :: Gains kept in principal are left out
- $30,000 :: The fees come off
- $24,700 :: The exemption isn't taken off
= 30,000 - 5,000. The gain stays in principal and is taxed to the trust.
? A complex trust has DNI of $50,000. It must pay $40,000 to Ann and chooses to pay $30,000 to Bob. How much is taxed to Bob?
+ $10,000
- $30,000 :: Required payments take DNI first
- $21,429 :: No sharing by size between the two layers
- $0 :: Some DNI is left after Ann
= First layer: Ann 40,000. What is left, 10,000, goes to the second layer.
? In 2026 a trust keeps $26,000 of taxable income. The tax on the first $16,000 is $3,851. What is the total income tax?
+ $7,551
- $9,620 :: 37% applies only to the part above $16,000
- $5,460 :: 21% is the corporate rate
- $3,851 :: The other 10,000 is taxed as well
= 3,851 + 37% x 10,000. Trusts reach the top rate at only $16,000.
? A complex trust pays a beneficiary $18,000 on February 20, 2027. How can it be treated?
+ As paid in 2026, if the trustee chooses
- Only as paid in 2027 :: The 65-day rule gives a choice
- As free of tax :: It carries out DNI
- As principal :: The kind follows DNI, not the date
= Payouts in the first 65 days may be counted in the year before. This moves income to the beneficiary's lower rate.
? A will leaves Tim a painting worth $25,000 from the estate, to be handed over in one step. The estate has DNI of $60,000. How much income does Tim report?
+ $0
- $25,000 :: A set gift doesn't carry out income
- $60,000 :: Never more than what he got
- $24,400 :: The estate's exemption isn't his
= A specific gift paid in three or fewer parts is free of income tax to the person who gets it.
? A donor puts stock in a trust and keeps the right to cancel it. The trust earns $12,000 and pays it all to the donor's niece. Who is taxed?
+ The donor
- The niece :: A trust the donor can cancel is ignored for income tax
- The trust :: It is ignored
- The trustee :: The trustee only manages
= In a grantor trust all income is the grantor's, whoever gets the money.
? Which trust is a simple trust this year?
+ One that must pay out all income and paid no principal or charity gifts
- One where the trustee may keep income :: This is complex
- One that paid $5,000 of principal :: This makes it complex for the year
- One that gave $1,000 to a charity :: This makes it complex
= All three tests must be met in the year.
? An organization gets its 501(c)(3) status by filing Form 1023 20 months after it was formed. From when is it exempt?
+ From the day it was formed
- From the filing date :: That's for forms filed after 27 months
- From the approval date :: Approval works back
- From the next January 1 :: No such rule
= Form 1023 filed within 27 months covers the time since it began.
? Which organization doesn't have to apply for exempt status as a charity?
+ A church
- A private school :: It must apply
- A charity with $200,000 of yearly gifts :: Only very small groups are free from applying
- A private foundation :: It must apply
= Churches, and groups with receipts normally of $5,000 or less that aren't private foundations, need no form.
? A charity had receipts of $41,000 this year, about the same as every year. What does it file?
+ Form 990-N
- Form 990 :: This is for larger groups
- Form 990-EZ :: It may file this, but it isn't required to
- Nothing :: Small groups must still send the e-card
= Receipts normally of $50,000 or less need only the short electronic notice.
? A calendar-year charity needs more time for its Form 990. What is the first due date?
+ May 15
- April 15 :: That's for people and C corporations
- March 15 :: That's for partnerships and S corporations
- June 30 :: No such date
= It is due on the 15th day of the 5th month after year-end. A 6-month extension is available.
? A 501(c)(3) charity spends 2% of its budget asking lawmakers to fund food banks. What is the effect?
+ Status is safe, since the lobbying isn't substantial
- Status is lost :: A small amount of lobbying is allowed
- Status is lost for one year :: No such penalty
- All gifts become taxable :: Nothing changes
= Lobbying is limited. Taking part in a campaign for a candidate is fully banned.
? Gifts to which group are deductible as charity by the giver?
+ A 501(c)(3) school
- A 501(c)(6) trade group :: Dues may be a business cost, not a gift to charity
- A 501(c)(7) social club :: Not a charity
- A candidate for mayor :: Political gifts are never deductible
= Being exempt isn't enough. Mostly 501(c)(3) groups can take deductible gifts.
? A private foundation earns $400,000 of net investment income. What tax does it owe on it?
+ $5,560
- $0 :: Private foundations pay a small tax
- $84,000 :: The 21% rate is for unrelated business income
- $8,000 :: The old 2% rate has gone
= 400,000 x 1.39%. It pays this even though it is exempt.
? A university sells ads in its monthly alumni magazine. Ad income is $50,000 and the direct costs are $30,000. It has no other side business. What is the tax?
+ $3,990
- $4,200 :: The $1,000 deduction comes off first
- $0 :: Selling ads isn't related to teaching
- $10,500 :: Costs come off
= (50,000 - 30,000 - 1,000) x 21%.
? Which activity gives unrelated business income to an animal shelter?
+ A pet hotel open to the public all year, run by paid staff
- A yearly charity run :: It isn't carried on regularly
- A shop that sells donated furniture :: Donated goods are left out
- A bake sale run by volunteers :: Work without pay is left out
= The hotel is a business, carried on regularly, and not needed for the mission.
? A museum gets $20,000 from a bank. Its hall shows a sign with the bank's name and logo only. How is this treated?
+ As a tax-free sponsor payment
- As advertising income :: A name with no selling message isn't an ad
- As rent :: No space is rented
- As a debt-financed amount :: Nothing was borrowed
= Thanking a sponsor is fine. Praise, prices or a push to buy would make it an ad.
? A charity owns an office building with an average loan of $300,000 and an average basis of $500,000. Net rent is $40,000, and the building isn't used for its mission. How much is unrelated income before the $1,000 deduction?
+ $24,000
- $0 :: Rent is free only if the property has no loan
- $40,000 :: Only the share paid with debt counts
- $16,000 :: That's the free part
= 40,000 x 300,000 / 500,000. Only the share bought with borrowed money is taxed.
? An exempt group has gross unrelated income of $1,400 and costs of $1,200. Must it file Form 990-T?
+ Yes, because gross income is $1,000 or more
- No, because net income is under $1,000 :: The test uses gross income
- No, because no tax is due :: The form is still due
- Only if it has paid staff :: Staff don't matter for filing
= Filing depends on gross unrelated income of $1,000 or more.
? An exempt group has a $30,000 profit from a parking lot and a $12,000 loss from a print shop, both unrelated businesses. What is taxed, before the $1,000 deduction?
+ $30,000
- $18,000 :: A loss from one business can't lower another
- $42,000 :: The loss isn't added
- $0 :: Both are taxable businesses
= Each unrelated business is figured alone. The print shop's loss waits for its own later profit.
? A hospital's gift shop sells flowers and snacks to patients and visitors. Is the profit unrelated income?
+ No, it serves patients, staff and visitors
- Yes, because it sells goods :: Selling alone doesn't settle it
- Yes, because it runs every day :: Regular activity is only one test
- No, because the profit is used for care :: How profit is used doesn't matter
= A business run mainly for the convenience of patients, members, students or staff is left out.
? Which three things make income unrelated business income?
+ A business, carried on regularly, not related to the mission
- A business, a profit, and paid staff :: Profit and staff aren't the tests
- Any income over $1,000 :: This is the filing line, not the definition
- A business whose profit isn't given to charity :: How the profit is used doesn't matter
= All three must be true. If one fails, the income isn't taxed.
? Which income of an exempt group is normally free of unrelated business tax?
+ Royalties for the use of its name
- Fees for managing another company's buildings :: This is a service business
- Rent that depends on the tenant's net profit :: This kind of rent is taxed
- Sales of hiking gear to the public online :: This is a regular business
= Interest, dividends, royalties and most rent on land and buildings are left out.
#+ tcp-6
? Three friends will buy a hotel mostly with bank loans and expect losses for four years. All will work there. Which form gives the most basis for losses?
+ An LLC taxed as a partnership
- An S corporation :: Bank loans give its owners no basis
- A C corporation :: Its losses stay inside
- An S corporation with guarantees :: A guarantee gives no basis either
= In a partnership, a share of the bank debt adds to each partner's basis.
? A consultant working alone earns $220,000. A fair wage for the work is $100,000. What is the main benefit of an S corporation over a sole business?
+ Profit above the wage has no self-employment tax
- Income tax is avoided on the profit :: It still flows to the owner
- The 20% business deduction becomes larger :: Wages lower business income
- Losses can offset more income :: The limits are the same or tighter
= About $120,000 escapes payroll-type tax, mainly the 2.9% Medicare part and some social security tax.
? A C corporation earns $300,000 and pays out all of its after-tax profit. The owner's dividend rate is 20%, ignoring the 3.8% tax. What is the total tax?
+ $110,400
- $63,000 :: That's the company's tax only
- $123,000 :: The dividend is paid from what's left after tax
- $60,000 :: The company pays tax first
= 300,000 x 21% = 63,000. Then 237,000 x 20% = 47,400.
? Founders want different shares of profit in good and bad years, and a way to take land out later. Which form fits best?
+ A partnership
- An S corporation :: All shares must have the same rights, and land out is taxed
- A C corporation :: Land out is taxed twice
- A sole business :: There's more than one owner
= Only a partnership offers both special splits and mostly tax-free payouts of property.
? A single-member LLC files no election. How is it taxed if the owner is a person?
+ On the owner's Schedule C
- As a C corporation :: That needs Form 8832
- As a partnership :: That needs two members
- As an S corporation :: That needs Form 2553
= With one owner and no election, the LLC is ignored for income tax.
? Investors plan to hold new small-company stock for over 5 years and hope for a large gain. Which form opens the door to a tax-free gain under section 1202?
+ A C corporation
- An S corporation :: Its own stock never qualifies
- A partnership :: Interests aren't stock
- An LLC with no election :: Interests aren't stock
= Small business stock must be bought new from a US C corporation.
? A C corporation has kept $200,000 of old earnings. This year it earns $160,000 after tax with no dividends, and can show a need for a total of $280,000. What is the accumulated earnings tax?
+ $16,000
- $32,000 :: Part of the earnings is needed in the business
- $56,000 :: Tax is on what is above the need, not on the need
- $0 :: More was kept than was needed
= Needed addition: 280,000 - 200,000 = 80,000. Extra: 160,000 - 80,000 = 80,000 x 20%.
? Four relatives own all of a company whose income is 90% dividends and interest. It pays no dividends. Which extra tax is most likely?
+ The personal holding company tax
- The built-in gains tax :: That's for S corporations that were C
- The alternative minimum tax :: The corporate one is for giants
- The unrelated business tax :: That's for exempt groups
= Five or fewer people own over 50%, and at least 60% of income is passive. The rate is 20% on what isn't paid out.
? Which payment to an owner-employee of a C corporation avoids tax at the company level?
+ A fair bonus for work done
- A cash dividend :: It isn't deductible
- Pay far above the market :: The extra is a hidden dividend
- A buyback of a few shares :: Not deductible
= Fair pay is deducted, so it's taxed once. A dividend is taxed twice.
? In a type B reorganization, what may the buyer use to get the target's shares?
+ Only its own voting stock, or its parent's
- Up to 60% cash :: That could work only in some type A deals
- Stock and up to 20% cash :: That's nearer to type C
- Notes :: Debt isn't voting stock
= Type B is stock for stock. After it, the buyer must hold 80% control.
? A target's owners get $900,000 of buyer stock and $100,000 of cash in a valid type A merger, with one owner holding all shares. Her basis is $300,000. What gain is taxed?
+ $100,000
- $700,000 :: Real gain is taxed only up to the boot
- $0 :: Cash is boot
- $1,000,000 :: Basis and tax-free stock come first
= Real gain 700,000. Taxed: the smaller of gain and boot, 100,000.
? A buyer pays $2,000,000 for a business's assets: $1,400,000 goes to listed assets and the rest to goodwill. What is the yearly tax deduction for the goodwill?
+ $40,000
- $600,000 :: Goodwill isn't written off at once
- $15,000 :: Divide the goodwill, don't multiply
- $0 :: Bought goodwill can be written off for tax
= 600,000 / 15 years. Goodwill is a section 197 intangible.
? Why does the seller of a C corporation usually want to sell stock and not assets?
+ The gain is taxed once
- The buyer gets a higher basis :: That is what a buyer wants, from assets
- The seller keeps the company's losses :: They go with the company
- The gain is ordinary :: It's a capital gain
= An asset sale is taxed in the company and again when the cash is paid out.
? A company changed from C to S three years ago. It sells a building with $70,000 of gain built in on the change day, for a total gain of $95,000. The net built-in gain left is $50,000, and taxable income is $200,000. What is the built-in gains tax?
+ $10,500
- $14,700 :: The net built-in gain left is a lower cap
- $19,950 :: Later growth isn't covered
- $0 :: The sale is within 5 years
= The smallest of 70,000, 50,000 and 200,000 is taxed at 21%.
? An S corporation has old E&P and expects 40% of its receipts to be interest and rent, three years in a row. What protects its status?
+ Paying out the old E&P as a dividend
- Paying a salary to the owner :: This doesn't change the receipts test
- Filing Form 2553 again :: The status would still end
- Adding more shareholders :: The number of owners doesn't matter here
= With no old E&P, there is no passive income test at all.
? A C corporation on LIFO elects S status. LIFO stock is $300,000, and it would be $380,000 under FIFO. What happens?
+ $80,000 is added to income in the last C year, with the tax paid over 4 years
- $80,000 is taxed to the owners :: The C corporation pays
- Nothing :: The gap would escape tax otherwise
- $80,000 is taxed at 20% :: The normal 21% rate applies
= This is the LIFO recapture tax.
? In December an S owner expects a loss share of $60,000 and has a stock basis of $45,000. The company has a $40,000 bank loan she guaranteed. What lets her use the full loss this year?
+ Borrow $15,000 herself and lend it to the company before year-end
- Do nothing, since the guarantee gives basis :: It doesn't
- Put in $15,000 in January :: Too late for this year
- Raise the guarantee to $60,000 :: A guarantee gives no basis
= Money she lends or puts in by year-end adds basis.
? An S corporation pays $50,000 to one of two equal shareholders and nothing to the other, against its own bylaws. What is the main concern?
+ Fixing it with a matching payout so rights stay equal
- An automatic end of S status that day :: Uneven timing isn't a second class if the papers give equal rights
- A 10% extra tax :: No such tax
- The payment becomes wages in all cases :: Only if it was for work
= The papers decide the classes of stock. Uneven payouts should be corrected quickly.
? A partnership with equipment worth far more than its basis is about to admit a buyer of a 30% interest. What does the buyer want?
+ A section 754 election, for more depreciation
- No election, to keep basis low :: A low basis hurts the buyer
- A section 338 election :: That's for stock
- A Form 8832 filing :: That changes the entity type
= The step-up in the buyer's share of inside basis brings extra write-offs.
? A buyer pays $90,000 for a 20% partnership interest. The share of inside basis is $150,000, and the built-in loss is small. What would a 754 election do?
+ Lower the buyer's basis by $60,000
- Raise the buyer's basis by $60,000 :: The price is below inside basis
- Nothing :: The election works both ways
- Lower every partner's basis :: Only the buyer is affected after a sale
= The election can hurt when values have dropped. Without it, and with a small built-in loss, no adjustment is needed.
? A partnership owes a leaving partner $200,000. His outside basis is $80,000 and there are no hot assets. Which payment puts off his gain?
+ Land worth $200,000
- Cash of $200,000 :: This gives a gain of $120,000
- Listed stock worth $200,000 :: Listed stock counts as cash
- Cash now and in one year :: This spreads the gain but still taxes it all
= Property takes his basis of 80,000, so gain waits until he sells it.
? A start-up LLC wants to reward a manager with no tax now. Which works, in a normal partnership?
+ A share of future profits only
- A 10% share of the capital :: This is pay at its value now
- A cash bonus :: This is pay
- Land from the LLC for her work :: This is pay at its value
= An interest that would get nothing if the company closed today is a profits interest, usually not taxed at grant.
? Partners Kim and Lou want all depreciation to go to Kim. What must the agreement do?
+ Lower Kim's capital account by it, and make final payouts follow the accounts
- Only state the split :: The split must have real economic effect
- Get IRS approval first :: Approval isn't needed
- Give Kim more than 50% of profit :: Her share of profit doesn't settle it
= If Kim gets the deduction she must also bear the money loss.
? Partner A put in land with a $60,000 built-in gain three years ago. The partnership now pays that land out to partner B. What is the result?
+ A is taxed on the $60,000
- B is taxed on the $60,000 :: The gain belongs to the one who brought it
- No one is taxed :: It's within 7 years
- The partnership pays the tax :: Partnerships don't pay income tax on gains
= Waiting until 7 years have passed avoids this.
? A partner's share of nonrecourse debt falls from $70,000 to $30,000 when a new partner joins. Her outside basis was $25,000 before the change. What is her gain?
+ $15,000
- $40,000 :: Basis covers part of it
- $0 :: The drop in debt counts as cash
- $45,000 :: Compare the drop with basis, not the new share
= 40,000 treated as cash - 25,000 of basis.
? A partner's profit share is $100,000, and the partnership keeps all the cash. Her tax rate is 37%. What should the agreement include?
+ A yearly payout large enough to cover the partners' tax
- A rule that no tax is due without a payout :: The tax law doesn't care about payouts
- A 338(h)(10) election :: That is for buying corporations
- A salary for all partners :: Partners aren't employees
= Partners are taxed on their share of profit, paid out or not.
? State M taxes corporations on sales only. A company has 25% of its sales, 80% of its payroll and 90% of its property in M. Income is $2,000,000 and the rate is 6%. What is M's tax?
+ $30,000
- $120,000 :: Only part of the income goes to M
- $78,000 :: This averages all three shares
- $96,000 :: This uses the payroll share
= 2,000,000 x 25% x 6%. Sales-only states don't tax hiring or building there.
? A shareholder has a $95,000 loss on section 1244 stock and is single. What is the best plan if it can be sold in parts?
+ Sell part in December and the rest in January
- Sell all in December :: Only $50,000 would be ordinary
- Hold it until it recovers :: This gives up a sure ordinary loss
- Give it to a sister :: A gift loses section 1244 status
= The $50,000 limit is per year, so two years can cover all $95,000.
#+ tcp-7
? An investor exchanges land with a basis of $90,000 and value of $210,000 for a rental house worth $190,000 and $20,000 cash. What are the taxed gain and the basis of the house?
+ $20,000 and $90,000
- $120,000 and $190,000 :: Only gain up to the boot is taxed
- $20,000 and $190,000 :: The gain put off lowers basis
- $0 and $90,000 :: Cash is boot
= Real gain 120,000, taxed 20,000, put off 100,000. Basis = 190,000 - 100,000.
? Which exchange can qualify under section 1031 in 2026?
+ A US office building for US farmland held for rent
- A delivery truck for another truck :: Only real estate qualifies since 2018
- A US building for one in Spain :: US and foreign real estate aren't like-kind
- A builder's houses held for sale :: Property for sale to customers is out
= Real estate held for business or investment, for the same, both inside the US.
? A taxpayer gives up a building with a $300,000 loan and gets one with a $340,000 loan, plus $25,000 cash. Real gain is $180,000. How much is taxed?
+ $25,000
- $0 :: New debt can't cancel cash you receive
- $180,000 :: Gain is taxed only up to boot
- $65,000 :: More debt taken on isn't boot received
= There is no net debt relief. Cash received is always boot.
? Old property closes on May 1, 2026 in a like-kind exchange. By when must the replacement be named?
+ June 15, 2026
- October 28, 2026 :: That's the 180-day limit to receive it
- May 31, 2026 :: The limit is 45 days, not 30
- December 31, 2026 :: No rule uses year-end
= 45 days after May 1. The new property must arrive within 180 days, or by the due date of the return if earlier.
? In a delayed like-kind exchange, the buyer's cash is paid straight to the seller, who buys new property 10 days later. What is the result?
+ The whole gain is taxed
- No gain is taxed :: The seller must not touch the money
- Gain is taxed by half :: No such rule
- The gain waits for 2 years :: That's for related parties
= A qualified intermediary must hold the cash. Once the seller can use it, it is a sale.
? Investment land with a basis of $150,000 is exchanged for land worth $120,000. What loss is taken, and what is the new basis?
+ No loss and a basis of $150,000
- A $30,000 loss and a basis of $120,000 :: Losses aren't taken in a like-kind exchange
- No loss and a basis of $120,000 :: The loss is saved in the basis
- A $3,000 loss and a basis of $147,000 :: No part of it is taken
= New basis = value 120,000 + loss put off 30,000. To take the loss, sell for cash.
? Two sisters exchange rental houses tax-free. Fourteen months later one of them sells the house she got. What happens?
+ Both sisters are now taxed on the gain put off
- Only the seller is taxed :: The rule reaches both
- Nothing :: Relatives must wait 2 years
- The exchange stays tax-free if the price is fair :: Fair price doesn't matter
= Related parties must each hold for 2 years, with exceptions such as death.
? An owner exchanges a building held 8 years for land, and sells the land after 5 months. What is the holding period of the gain on the land?
+ Long-term
- Short-term :: The old holding time is added
- Half and half :: No split applies
- It depends on the price :: Price doesn't set the time
= In a like-kind exchange the time of the old property carries over.
? A store with a basis of $110,000 burns down. Insurance pays $240,000 and the owner spends $260,000 on a new store. What are the smallest taxed gain and the new basis?
+ $0 and $130,000
- $130,000 and $260,000 :: All insurance money was spent, so gain may be put off
- $0 and $260,000 :: The gain put off lowers basis
- $0 and $110,000 :: The extra money spent adds to basis
= Gain put off 130,000. Basis 260,000 - 130,000.
? A city takes business land in September 2026 and pays that month, giving the owner a gain. By when must the owner replace it?
+ December 31, 2029
- December 31, 2028 :: Two years is for fire and theft
- September 2028 :: The time runs from the end of the year
- 180 days later :: That's for like-kind exchanges
= Business real estate taken by the government: 3 years after the end of the year of the gain.
? A machine with a basis of $40,000 is stolen. Insurance pays $58,000, and a similar one is bought for $50,000. How much gain must be taxed?
+ $8,000
- $18,000 :: Only the part not spent is taxed
- $0 :: 8,000 of the money was kept
- $10,000 :: That's the part put off
= Smaller of real gain 18,000 and money not spent, 8,000.
? Which replacement works for a rental house destroyed by a storm, outside any declared disaster?
+ Another house to rent out
- Shares in an unrelated listed company :: This isn't similar property
- A boat to live on :: Its use is different
- A home to live in :: The owner's use changed from renting out to living in
= After a fire or storm, the new property must be similar in use. For a landlord this means rental use.
? A burned barn is replaced in time with one that costs less than the insurance money. What does the involuntary conversion rule tax?
+ The gain, but no more than the money not spent
- All of the gain :: The part matched by the new barn can wait
- Nothing :: Money kept is taxed, up to the gain
- All of the insurance money :: Basis is never taxed
= Taxed gain is the smaller of the real gain and the insurance money left after buying the replacement.
? A lender takes a building with a nonrecourse loan of $500,000, a value of $420,000 and a basis of $300,000. What does the borrower report?
+ $200,000 of gain
- $120,000 of gain and $80,000 of forgiven debt income :: That's the split for a recourse loan
- $120,000 of gain only :: The full loan is the price
- Nothing :: Giving up property for debt is a sale
= With a nonrecourse loan, the whole debt is the selling price: 500,000 - 300,000.
? A bank forgives $40,000 of a man's debt. Just before, he owed $300,000 in all and owned $275,000. How much is income?
+ $15,000
- $40,000 :: He was insolvent by 25,000
- $0 :: The exclusion stops at the insolvency amount
- $25,000 :: That's the part left out
= Insolvent by 300,000 - 275,000 = 25,000. The other 15,000 is income.
? A thunderstorm outside any declared disaster ruins a family's own car, with a basis of $20,000 and no insurance. What can they deduct?
+ Nothing
- $20,000 :: Personal losses need a declared disaster
- $19,900 :: The $100 rule comes after the disaster test
- $3,000 :: This isn't a capital loss
= Personal casualty losses are deductible only in federally declared disasters, and state-declared ones from 2026.
? Equipment cost $60,000, with $45,000 of depreciation, and is sold for $38,000 after 4 years. What is the kind of gain?
+ $23,000 ordinary
- $23,000 of section 1231 gain :: Past depreciation comes back first
- $45,000 ordinary :: The gain is only 23,000
- $15,000 ordinary and $8,000 capital :: No part is above the original cost
= Basis 15,000. Gain 23,000 is less than the depreciation, so all of it is recapture.
? A person sells a rental building at a $150,000 gain, with $90,000 of straight-line depreciation taken. How is the gain taxed at most?
+ $90,000 at up to 25% and $60,000 at up to 20%
- $90,000 as ordinary income at 37% :: That's for equipment
- $150,000 at up to 20% :: The depreciation part has its own rate
- $18,000 ordinary and the rest capital :: Section 291 is for corporations
= Straight-line depreciation on buildings is taxed at up to 25% for people.
? A company has a net 1231 loss of $50,000 this year and expects a $50,000 net 1231 gain next year. A person owns it as a sole business. What order would have been better?
+ Gain first, then the loss
- Loss first, then the gain :: The 5-year look back then turns the gain ordinary
- Both in the same year :: They'd cancel, and nothing would be gained
- The order never matters :: The look back runs only one way
= A gain first is long-term. A loss later is fully ordinary and doesn't reach back.
? Gil has 1202 stock bought new in September 2025 for $200,000. He sells it in October 2028 for $1,000,000. How much gain is left out?
+ $400,000
- $800,000 :: 100% needs 5 years
- $600,000 :: 75% needs 4 years
- $0 :: For stock issued after July 4, 2025, 3 years is enough
= Held over 3 years but under 4: 50% of 800,000.
? Which stock can qualify for the section 1202 exclusion?
+ New shares of a US software C corporation with $20 million of assets
- Shares bought from another investor :: They must come new from the company
- Shares of a law firm corporation :: Service firms such as law are out
- Shares of an S corporation :: The issuer must be a C corporation
= The company must be a C corporation in a qualified business, under the asset limit when the stock is issued.
? A couple has a $130,000 loss on section 1244 stock and $20,000 of capital gains in the same year. How is the loss used, on a joint return?
+ $100,000 ordinary, and $30,000 capital
- $130,000 ordinary :: The joint limit is $100,000
- $50,000 ordinary and $80,000 capital :: That's the limit for a single person
- $130,000 capital :: Section 1244 makes the first part ordinary
= The capital part covers the 20,000 gain and 3,000 more, and 7,000 goes forward.
? Who can deduct a loss under section 1244?
+ The person who bought the shares from the company
- A friend who bought the shares from the first owner :: Only first owners qualify
- An heir :: Shares by inheritance don't qualify
- A corporation that bought the shares :: Only people and partnerships qualify
= The company must have issued the shares to the person, for money or property.
? A corporation raised $1,400,000 from its first stock issue. Which part can be section 1244 stock?
+ $1,000,000
- All of it :: The first $1,000,000 is the cap
- None of it :: Going above doesn't spoil the first part
- $400,000 :: That's the part outside
= Small business stock under section 1244 covers up to $1 million of capital in total.
? A father sells land to his daughter for $70,000. His basis was $95,000. She sells it for $88,000 to a stranger. What is her taxed gain?
+ $0
- $18,000 :: Her father's lost deduction can offset it
- $25,000 :: That's his loss
- $7,000 loss :: The old loss can only bring gain to zero
= Gain 18,000 less the disallowed 25,000, but not below zero. The other 7,000 is gone.
? Which buyer is related to Hugo for the rule on losses?
+ His half-sister
- His uncle :: Uncles aren't on the list
- His wife's father :: In-laws aren't on the list
- His cousin :: Cousins aren't on the list
= The list holds brothers and sisters, whole or half, spouse, and the direct line up and down.
? A woman sells a machine at a $30,000 gain to a corporation in which she owns 45% and her husband 10%. The company will depreciate it. What is the kind of gain?
+ Ordinary, all of it
- Section 1231 gain, all of it :: Together they own over 50%
- Ordinary only up to past depreciation :: That's the rule for sales to strangers
- No gain is taxed :: Gains are always taxed
= With 55% counted, section 1239 makes the whole gain ordinary.
? A company using accrual owes its 80% owner, a cash-method person, a $15,000 bonus for 2026. It is paid on February 10, 2027. When does the company deduct it?
+ 2027
- 2026 :: Between related parties the deduction waits for the income
- 2026, since it was paid within 2.5 months :: That rule is for unrelated workers
- Never :: It is deductible when paid
= The deduction matches the day the related person has income.
? A wife sells stock to her husband for $30,000. Her basis is $44,000. What are her loss and his basis?
+ No loss and $44,000
- No loss and $30,000 :: Basis carries over between spouses
- A $14,000 loss and $30,000 :: Spouses have no gain or loss
- No loss and $14,000 :: Basis isn't the lost amount
= Between spouses a sale is treated as a gift, with full carryover of basis.
? Land with a basis of $60,000 is sold for $150,000: $30,000 down and four yearly payments of $30,000, plus interest. What gain is taxed in the first year?
+ $18,000
- $30,000 :: Part of each payment returns basis
- $90,000 :: The gain spreads over the payments
- $12,000 :: That's the basis part
= Gross profit 90,000 / 150,000 = 60%. 30,000 x 60%.
? Property with a basis of $100,000 is sold for $400,000. The buyer takes over a $150,000 mortgage and pays $50,000 a year for 5 years. What share of each payment is gain?
+ 100%
- 75% :: The mortgage above basis changes the contract price
- 80% :: The contract price isn't simply price less the loan
- 50% :: No rule gives this
= Loan above basis (50,000) counts as a payment, so the contract price is 250,000 + 50,000 = 300,000. Gain 300,000 / 300,000.
? Who can't use the installment method?
+ A dealer selling furniture on payment plans
- A person selling farmland :: This qualifies
- A company selling a warehouse :: This qualifies, apart from recapture
- A person selling shares of a private company :: This qualifies
= Goods for sale to customers and listed securities are shut out.
? In 2026 a mother sells land to her son on installments. In 2027 he sells it for cash to a stranger. What happens to the mother?
+ She is treated as paid in 2027, up to what the son received
- Nothing :: A resale within 2 years speeds up her gain
- She must cancel the first sale :: The sale stands
- She has a loss :: She still has gain
= The rule stops families from getting cash now while putting off the tax.
? A seller holds an installment note with a face of $60,000 and a gross profit share of 40%. She sells the note for $55,000. What gain does she report?
+ $19,000
- $24,000 :: She got less than face
- $0 :: Selling the note ends the wait
- $55,000 :: Basis in the note comes off
= Basis in the note: 60,000 x 60% = 36,000. 55,000 - 36,000.
? A taxpayer sells investment land on installments but expects a much higher tax rate next year. What can she do?
+ Choose out, and report all of the gain now
- Nothing, the method is required :: It's automatic but can be turned down
- Report only the cash each year :: That's the method she wants to avoid
- Wait and amend later :: The choice must be made on a timely return
= Choosing out by the due date taxes the whole gain at today's lower rate.
? Eli gets shares as a gift. The giver's basis was $15,000 and the value was $11,000. Eli sells for $9,000. What is his loss?
+ $2,000
- $6,000 :: The giver's basis isn't used for a loss
- $4,000 :: That's the drop before the gift, which is lost
- $0 :: The price is below the value on the gift day
= For a loss, use the value on the gift day: 9,000 - 11,000.
? A single owner lived in her home for 18 months and must move for a new job far away. Her gain is $210,000. How much is taxed?
+ $22,500
- $210,000 :: A job move gives part of the limit
- $0 :: The limit is cut to 18/24
- $187,500 :: That's the limit, not the taxed part
= Limit 250,000 x 18/24 = 187,500. 210,000 - 187,500.
`);
