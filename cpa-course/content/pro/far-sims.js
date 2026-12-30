/* FAR simulations with source documents. Same part types as tbs.js. */
{
const n=(q,a,why,tol=1)=>({t:'n',q,a,why,tol}), s=(q,o,a,why)=>({t:'s',q,o,a,why}), j=(q,accts,lines,why)=>({t:'j',q,accts,lines,why});
const T=(id,mod,kind,title,task,ex,parts)=>COURSE.tbs.push({id,sec:'FAR',mod,kind,title,task,ex,parts});

T('far-p1','far-1','Document review','Correct a draft income statement','The controller of Ashgrove Supply prepared a draft income statement for Year 1. Review the documents and find the correct amounts. The tax rate is 25%. Ignore any change in the count unless a document calls for one.',
[['Draft income statement','|Line|Year 1|\n|Net sales|$1,800,000|\n|Cost of goods sold|1,080,000|\n|Selling expenses|210,000|\n|General and administrative|265,000|\n|Interest expense|0|\n|Storm loss, net of tax|45,000|\n|Income before tax|200,000|'],
 ['Shipping record','Invoice 8841, dated December 29. Sale price $48,000, cost $29,000. Terms: FOB destination. Left our dock December 30. Signed for by the customer on January 4, Year 2. Included in Year 1 sales, and its cost is in cost of goods sold.'],
 ['Loan agreement','Lender: Tidewater Bank. Principal $300,000, dated May 1, Year 1. Interest at 8% a year. Interest and principal are due on April 30, Year 2. No interest has been recorded.'],
 ['Email from the warehouse manager','The storm in August destroyed goods that cost us $60,000. We had no insurance. Accounting took off the tax and showed $45,000.'],
 ['Freight invoices','Total for the year $22,000: $14,000 for goods coming in from suppliers and $8,000 for goods going out to customers. All $22,000 was recorded in selling expenses. None of the goods that came in under these invoices are still in stock.']],
[n('Corrected net sales',1752000,'1,800,000 - 48,000. Under FOB destination, control had not passed at year-end.'),
 n('Corrected cost of goods sold',1065000,'1,080,000 - 29,000 + 14,000 of freight-in = 1,065,000.'),
 n('Corrected selling expenses',196000,'210,000 - 14,000. Freight-out stays in selling.'),
 n('Interest expense',16000,'300,000 x 8% x 8/12 = 16,000.'),
 n('Storm loss to report',60000,'The loss is shown before tax, inside continuing operations.'),
 n('Corrected income before tax',150000,'1,752,000 - 1,065,000 - 196,000 - 265,000 - 16,000 - 60,000 = 150,000.'),
 n('Net income',112500,'150,000 x 75% = 112,500.'),
 j('Entry to record the interest',['Interest expense','Interest payable','Cash','Notes payable'],[['Interest expense','d',16000],['Interest payable','c',16000]],'Eight months have been used, and nothing has been paid.')]);

T('far-p2','far-4','Consolidation','Consolidate a new subsidiary','Harbor Group bought 80% of Lark Company on January 1, Year 1. Use the documents to work out amounts for the December 31, Year 1 consolidated statements. Ignore income tax.',
[['Purchase agreement','Harbor pays $960,000 in cash for 80% of the common stock of Lark. An outside appraiser values the other 20% at $240,000. Harbor paid its lawyers $35,000 for work on the purchase.'],
 ['Lark balance sheet, January 1','|Item|Book value|Fair value|\n|Current assets|$300,000|$300,000|\n|Equipment, 8 years left|600,000|760,000|\n|Liabilities|(200,000)|(200,000)|\n|Common stock|250,000||\n|Retained earnings|450,000||'],
 ['Lark, Year 1 results','|Item|Amount|\n|Net income on its own books|$140,000|\n|Dividends declared and paid|50,000|'],
 ['Intercompany sales log','During Year 1, Harbor sold goods to Lark for $200,000. They cost Harbor $150,000. On December 31, Lark still had goods that it bought from Harbor for $60,000. Lark owes Harbor $25,000.']],
[n('Goodwill at January 1',340000,'960,000 + 240,000 - 860,000. Net assets at fair value = 300,000 + 760,000 - 200,000 = 860,000.'),
 n('Acquisition cost expensed',35000,'Legal fees for the purchase are expensed.'),
 n('Extra depreciation for Year 1',20000,'160,000 / 8 years = 20,000.'),
 n('Income of Lark that belongs to the noncontrolling interest',24000,'(140,000 - 20,000) x 20% = 24,000. Harbor made the sale, so the profit in inventory is all Harbor\'s.'),
 n('Noncontrolling interest at December 31',254000,'240,000 + 24,000 - 50,000 x 20% = 254,000.'),
 n('Profit to remove from ending inventory',15000,'Profit rate = 50,000 / 200,000 = 25%. 60,000 x 25% = 15,000.'),
 n('Intercompany sales to eliminate',200000,'The whole amount is removed, even the part sold to outsiders.'),
 j('Worksheet entry for the balance owed',['Accounts payable','Accounts receivable','Sales','Cash'],[['Accounts payable','d',25000],['Accounts receivable','c',25000]],'The group can\'t owe itself money.')]);

T('far-p3','far-4','Calculation','Basic and diluted earnings per share','Find earnings per share for Quillon Corporation for the year ended December 31. The tax rate is 25%. Round per-share amounts to the cent.',
[['Income data','|Item|Amount|\n|Income from continuing operations|$760,000|\n|Loss from discontinued operations, net of tax|(120,000)|\n|Net income|640,000|'],
 ['Share register','|Date|Event|\n|January 1|180,000 common shares outstanding|\n|April 1|40,000 shares issued for cash|\n|October 1|40,000 shares bought back|'],
 ['Other securities','5% cumulative preferred, $100 par, 8,000 shares, not convertible. No dividend was declared this year.\n\nBonds, $1,000,000, 6%, issued two years ago at face. Convertible into 30,000 common shares.\n\nOptions for 20,000 shares at $24. The average share price was $32 and the year-end price was $36.']],
[n('Preferred dividends to subtract',40000,'8,000 x $5. Cumulative dividends count even if they are not declared.'),
 n('Weighted average common shares',200000,'180,000 + 40,000 x 9/12 - 40,000 x 3/12 = 200,000.'),
 n('Basic EPS, continuing operations',3.60,'(760,000 - 40,000) / 200,000 = 3.60.',.005),
 n('Basic EPS, net income',3.00,'(640,000 - 40,000) / 200,000 = 3.00.',.005),
 n('Shares added by the options',5000,'20,000 - 20,000 x 24 / 32 = 5,000. Use the average price.'),
 n('Income added back for the bonds',45000,'1,000,000 x 6% x 75% = 45,000.'),
 n('Diluted EPS, continuing operations',3.26,'Options: 720,000 / 205,000 = 3.51. Bonds add 1.50 a share, which is lower. 765,000 / 235,000 = 3.26.',.006),
 s('If continuing operations had shown a loss, diluted EPS would be',['Equal to basic EPS','Lower than basic EPS','Higher than basic EPS','Left out'],0,'With a loss from continuing operations, every extra share is antidilutive.')]);

T('far-p4','far-7','Reconciliation','Find the right inventory balance','Morrow Tools counted its warehouse on December 31 and found goods that cost $418,000. The ledger shows $452,000. Use the documents to find the right balance. Morrow uses FIFO.',
[['Shipping and receiving log','|Goods|Cost|Terms|Status on December 31|\n|From supplier Dane|$21,000|FOB shipping point|Shipped December 28, arrived January 3. Recorded in the ledger|\n|From supplier Ortiz|13,000|FOB destination|Shipped December 27, arrived January 2. Recorded in the ledger|\n|To customer Bell|9,000|FOB destination|Shipped December 30, arrived January 5. Taken off the ledger|'],
 ['Consignment record','Morrow has goods costing $17,000 on display at Keller Stores under a consignment agreement. They are on Morrow\'s ledger. Morrow\'s warehouse also holds $6,000 of goods that belong to Finch Makers. They were counted by mistake, and are not on the ledger.'],
 ['Sales manager\'s memo','300 Model K saws cost $90 each. A new model has come out. We can now sell the old ones for $85 each, and must pay a $7 commission on each one. They are in the warehouse count at cost.']],
[n('Goods in transit from Dane to add to the count',21000,'FOB shipping point: Morrow owned them from December 28.'),
 n('Goods in transit from Ortiz to add to the count',0,'FOB destination: Morrow did not own them yet.'),
 n('Goods in transit to Bell to add to the count',9000,'FOB destination: still Morrow\'s until January 5.'),
 n('Corrected count, at cost',459000,'418,000 + 21,000 + 9,000 + 17,000 - 6,000 = 459,000.'),
 n('Corrected ledger, before the shortage and the write-down',448000,'452,000 - 13,000 + 9,000 = 448,000.'),
 n('Write-down of Model K saws',3600,'Net realizable value = 85 - 7 = 78. (90 - 78) x 300 = 3,600.'),
 n('Inventory for the balance sheet, based on the corrected count',455400,'459,000 - 3,600 = 455,400.'),
 s('The corrected count is higher than the corrected ledger by $11,000. What should be done first?',['Record $11,000 of income','Look for purchases that were received but not recorded','Reduce the count to match the ledger','Nothing, as the count is always wrong'],1,'More goods than records often means a purchase and a payable are missing. Find the cause before you make an entry.')]);

T('far-p5','far-11','Document review','Year-end contingencies','You are closing the books of Pellston Company for December 31, Year 1. The statements will be issued on March 10, Year 2. Decide what each document requires.',
[['Letter from outside lawyers, February 20','**Case A, injured customer.** The accident was on June 2, Year 1. We believe a loss is probable. It will be between $150,000 and $400,000. No amount in this range is a better estimate than any other.\n\n**Case B, former employee.** The claim is for $900,000. A loss is reasonably possible. We think it would be between $50,000 and $200,000.\n\n**Case C, patent.** Pellston sued a competitor. We believe it is probable that Pellston will win about $600,000.'],
 ['News report, January 25, Year 2','A fire yesterday destroyed a Pellston storage building with a carrying amount of $320,000. It was not insured.'],
 ['Warranty data','|Item|Amount|\n|Year 1 sales|$2,500,000|\n|Expected cost, year of sale|1%|\n|Expected cost, year after|2%|\n|Warranty liability, January 1|$30,000|\n|Repairs paid in Year 1|41,000|'],
 ['Bank letter','Pellston guaranteed a $200,000 loan of its supplier on December 15, Year 1. The fair value of the guarantee is $4,000. The chance that Pellston will have to pay is remote.']],
[n('Case A: liability at December 31',150000,'With no best estimate, record the low end of the range.'),
 n('Case A: more loss to disclose as possible',250000,'400,000 - 150,000 = 250,000.'),
 n('Case B: liability at December 31',0,'A reasonably possible loss is disclosed, not recorded.'),
 n('Case C: receivable at December 31',0,'Gains are not recorded until they are realized.'),
 s('The January fire',['Record a $320,000 loss in Year 1','Disclose it in the Year 1 notes','Restate Year 1 later','Leave it out of the Year 1 statements and notes'],1,'The fire was not a condition at year-end, and it is large enough to matter to readers.'),
 n('Warranty expense for Year 1',75000,'2,500,000 x 3% = 75,000.'),
 n('Warranty liability at December 31',64000,'30,000 + 75,000 - 41,000 = 64,000.'),
 n('Liability for the guarantee',4000,'A guarantee is recorded at fair value when it is given, even if payment is remote.')]);

T('far-p6','far-5','Statement','Prepare a statement of activities','Use the records of Brightwater Center, a not-for-profit, to find the amounts for its Year 1 statement of activities.',
[['Gifts received','|Donor|Amount|Terms|\n|Annual appeal|$310,000|No limits|\n|Ellison family|120,000|Only for the reading program|\n|Marsh trust|200,000|Keep forever. Income may be used for any purpose|\n|City foundation|75,000|Paid in advance. Must be returned unless 100 new students enroll. 40 had enrolled by December 31|'],
 ['Volunteer log','A licensed electrician rewired two classrooms. The work would have cost $16,000. Parents gave 500 hours of help at events, worth $15 an hour.'],
 ['Spending','|Item|Amount|\n|Reading program, paid from the Ellison gift|$85,000|\n|Other programs|190,000|\n|Management and general|60,000|\n|Fundraising|25,000|'],
 ['Board minutes, December 10','The board voted to set aside $50,000 from the annual appeal as a reserve for repairs.']],
[n('Contributions with donor restrictions',320000,'120,000 + 200,000. The conditional gift is not revenue yet.'),
 n('City foundation: refundable advance',75000,'The barrier has not been overcome, so it is a liability.'),
 n('Donated services to record',16000,'The electrician\'s work needs special skill and improves a building. The parents\' help does not count.'),
 n('Net assets released from restrictions',85000,'The reading program money that was spent.'),
 n('Change in net assets with donor restrictions',235000,'320,000 - 85,000 = 235,000.'),
 n('Change in net assets without donor restrictions',51000,'310,000 + 16,000 + 85,000 - 360,000 of expenses = 51,000. The rewiring is an asset, so it adds no expense.'),
 s('The $50,000 set aside by the board is',['With donor restrictions','Without donor restrictions','A liability','An expense'],1,'Only a donor can create a donor restriction.')]);
}
