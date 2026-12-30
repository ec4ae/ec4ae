/* AUD practice questions, set 2: evidence, accounts, sampling, closing and reports. Every wrong answer says why it is wrong */
COURSE.add('AUD',String.raw`
#+ aud-2
? Which outside check looks at a CPA firm's audits of public companies and can lead to public findings?
+ PCAOB inspection
- AICPA peer review :: Peer review covers the firm's other accounting and auditing practice.
- An engagement quality review :: It is done within the firm on one engagement, before release.
- The client's internal audit :: It works for the client, not on the quality of audit firms.
= The PCAOB inspects registered firms' issuer audits. Peer review covers work outside its reach.

#+ aud-4
? What does a SOC 2 report cover?
+ Controls over security, availability, processing integrity, confidentiality or privacy
- Controls that affect user companies' financial reporting :: That is a SOC 1 report.
- An opinion on the service organization's financial statements :: That is a financial statement audit.
- Compliance with federal award rules :: That is a single audit.
= SOC 2 reports use the trust services criteria. For an audit of a user's statements, the auditor normally wants a SOC 1.

#+ aud-6
? An auditor selects 40 shipping documents and looks for the matching sales invoices. Which assertion does this test?
+ Completeness of sales
- Occurrence of sales :: That test starts with recorded sales and goes back to shipping papers.
- Valuation of receivables :: This is about whether customers will pay.
- Rights to inventory :: This needs contracts or purchase papers.
= Going from source documents to the records is tracing. It finds shipments that were never billed or recorded.

? An auditor reads the titles of delivery trucks shown on the balance sheet. Which assertion is mainly tested?
+ Rights
- Completeness :: The test starts with recorded trucks, so it can't find missing ones.
- Cutoff :: Titles don't mainly show the period.
- Valuation :: A title doesn't show the right amount.
= Titles and deeds show who owns the asset. Seeing the truck would show existence.

? A client recorded equipment repairs of $80,000 as new equipment. Which assertion was broken?
+ Classification
- Cutoff :: The period was right.
- Occurrence :: The repairs did happen.
- Completeness :: The cost was recorded, only in the wrong place.
= A cost that belongs in expense was put in an asset account, which is an error in classification.

? Which evidence about a loan balance is most reliable?
+ A reply from the lender sent directly to the auditor
- A copy of the lender's statement supplied by the client :: It passed through the client's hands.
- The client's loan ledger :: This is inside evidence.
- The treasurer's statement in a meeting :: Spoken evidence from the client is the weakest.
= Evidence from an independent source, received directly by the auditor, is generally more reliable.

? An auditor collects many inside documents of poor quality to support a claim. What is the best conclusion?
+ Quantity does not make up for poor quality, so better evidence is needed
- The evidence is sufficient because there is a lot of it :: Sufficiency depends on quality and risk too.
- The evidence is appropriate because it is in writing :: Written papers can still be unreliable.
- The risk of misstatement is now lower :: The auditor's evidence doesn't change the client's risk.
= Evidence must be sufficient and appropriate. The better the quality, the less is needed, but more of a weak kind can't fix weakness.

? Which procedure gives evidence only for the moment at which it is done?
+ Observation
- Recalculation :: The math holds whenever it is checked.
- Inspection of a contract :: The paper lasts beyond the moment.
- Confirmation :: It gives a reply about a stated date.
= People may act differently when watched, and observation shows nothing about other days. Join it with other procedures.

? In a sales database, the Orders table holds a customer number that points to a row in the Customers table. What is that field in the Orders table?
+ A foreign key
- A primary key of the Orders table :: The order number would mark each order once.
- A hash total :: This is a control sum with no meaning of its own.
- A measurement scale :: Scales describe kinds of data.
= A foreign key in one table matches the primary key of another and links the two tables.

? What is the purpose of normalizing a relational database?
+ To store each fact once, so that duplicates and conflicts are reduced
- To make all numbers average zero :: That is a statistics idea.
- To encrypt the customer table :: Encryption protects data and is a separate step.
- To put all the data in a single table :: This would add repeated data.
= Normalization splits data into related tables, which cuts repeated data and errors when something changes.

? A team rates each control as weak, fair or strong. What kind of data is this?
+ Ordinal
- Nominal :: Nominal data has no order.
- Interval :: Interval data has equal steps between values.
- Ratio :: Ratio data has equal steps and a true zero.
= The ratings have an order, but the gap from weak to fair may not equal the gap from fair to strong.

? An auditor receives a data file of purchases for testing. What should come first?
+ Agree the record count and total to the ledger
- Build a chart of the largest vendors :: Analysis of incomplete data can mislead.
- Delete rows that look odd :: Odd rows may be the ones that matter.
- Pick a sample :: The population must be complete before sampling.
= Before using data, the auditor checks that it is complete and accurate. Totals and counts are the first test.

? An AI tool summarizes 900 contracts for an auditor. Which step best supports using its output as evidence?
+ Compare a sample of the summaries with the contracts, and check that all 900 were read
- Ask the tool whether it is confident :: The tool can't vouch for itself.
- Run the same summary a second time and accept it if it matches :: The same mistake can repeat.
- Accept it, since technology has no bias :: Output can be biased or wrong.
= AI output is only as good as its inputs and process. Test accuracy against the source and completeness of the population.

? Which chart best shows the relationship between shipping weight and freight cost, with any outliers?
+ Scatter plot
- Pie chart :: It shows parts of a whole.
- Line chart by month :: It shows change over time, not the link of two measures.
- Organization chart :: It shows reporting lines.
= A scatter plot places each item by two numbers, so items far from the pattern stand out.

? A client's average debt was $5,000,000 at 7%, but interest expense is $290,000. What is the most likely concern?
+ Interest expense may be understated by about $60,000
- Debt may be missing from the books :: Missing debt would make the expense look too high for the recorded debt.
- Nothing, since expense is below the expectation :: A lower amount also needs an answer.
- Interest expense is overstated by $60,000 :: The books are lower than expected, not higher.
= Expected interest is 5,000,000 x 7% = 350,000. The books show 60,000 less, so look for interest that was not accrued or was put elsewhere.

? In which stages of an audit are analytical procedures required?
+ Planning and the overall review near the end
- Planning and substantive testing :: As substantive tests, they are optional.
- Only the overall review :: They are also required in planning.
- All three stages :: The middle stage is the auditor's choice.
= Analytical procedures help find risks at the start and help form a conclusion at the end. In between, they may be used if they suit the assertion.

? For which balance would a substantive analytical procedure give the most precise expectation?
+ Rent income from 60 apartments with fixed rents
- A one-time gain from a lawsuit :: There is no pattern to predict.
- Gifts from a few large donors :: These vary with no steady relationship.
- Research spending that management sets each month :: Management's choice makes it hard to predict.
= Analytics work best when relationships are predictable. Fixed rent times units gives a precise expectation.

? Cost of sales is $4,800,000 and average inventory is $600,000. Last year's turnover was 10 times. What does this year's ratio suggest?
+ Turnover fell to 8, so stock may be obsolete or overstated
- Turnover rose to 8, so sales are improving :: Eight is lower than ten.
- Turnover is 0.125, so the data is wrong :: This turns the ratio upside down.
- Turnover held steady :: It moved from 10 to 8.
= 4,800,000 / 600,000 = 8. Slower turnover points to slow-moving goods or inventory that doesn't exist.

#+ aud-7
? The bank side of a reconciliation shows a balance of $72,000, deposits in transit of $8,000 and outstanding checks of $13,500. What should cash per books be?
+ $66,500
- $77,500 :: This adds the checks and subtracts the deposits.
- $93,500 :: This adds both items.
- $50,500 :: This subtracts both items.
= 72,000 + 8,000 - 13,500 = 66,500. Deposits in transit are added and outstanding checks are subtracted.

? What does an auditor look for in a bank cutoff statement?
+ That deposits in transit and outstanding checks listed at year-end clear soon after
- That the company's credit limit is fair :: The statement doesn't show this.
- That interest rates match the market :: This isn't the purpose.
- That all vendors are real :: Bank clearing doesn't prove that a vendor is real.
= The bank sends the cutoff statement directly to the auditor, for a week or two after year-end. It backs up the reconciling items.

? A transfer is recorded as a receipt in Bank B on December 31 and as a payment from Bank A on January 2. What is the effect at year-end?
+ Cash is overstated, a sign of kiting
- Cash is understated :: The same money is counted twice, not missed.
- Cash is right, since the transfer is real :: The books still show it in both banks.
- Receivables are overstated by lapping :: Lapping involves customers' payments.
= Both sides of a transfer belong in the same period. Recording the receipt first counts the cash in two accounts.

? Which form of confirmation request gives the most reliable evidence when a customer replies?
+ A blank form that asks the customer to fill in the balance
- A negative form :: No reply could mean agreement or that no one read it.
- A positive form with the balance shown :: The customer may sign without checking.
- A phone call to the customer :: A spoken answer isn't a confirmation until it is in writing.
= The customer must look up the balance to fill in a blank form. The drawback is a lower response rate.

? When are negative confirmation requests acceptable for a private company?
+ Low risk, many small similar balances, few exceptions expected, and careful recipients
- A few large balances with high risk :: This calls for positive requests.
- When customers often ignore mail :: Silence would then mean nothing.
- When the client has weak controls over receivables :: Weak controls raise the risk.
= All of the conditions must hold, since silence is taken as agreement. Negative requests give weaker evidence.

? A customer does not answer two positive confirmation requests. Which procedure gives the best evidence that the receivable existed?
+ Matching later cash receipts to the open invoices and their shipping documents
- Asking the sales manager :: Inquiry of the client is weak.
- Raising the allowance :: This changes valuation without evidence on existence.
- Treating it as a proven misstatement :: No reply is not proof of an error.
= Alternative procedures include looking at subsequent cash receipts, shipping documents and other papers.

? A client ships goods FOB destination on December 29. They arrive on January 3. The client recorded the sale in December. Which assertion is wrong?
+ Cutoff
- Valuation :: The price is not in question.
- Classification :: It is in the right account.
- Rights and obligations of the customer :: The question is about the client's sale.
= Under FOB destination, control passes on arrival. The sale belongs in January.

? An aging shows current $300,000, 31 to 60 days $90,000 and over 60 days $30,000. History supports loss rates of 1%, 8% and 40%. What allowance is expected?
+ $22,200
- $10,200 :: This leaves out the oldest group.
- $42,000 :: This applies 10% to the whole balance.
- $12,000 :: This counts only the oldest group.
= 3,000 + 7,200 + 12,000 = 22,200. Compare it with the client's allowance and look into the gap.

? During an inventory count, the auditor picks items on the floor and finds them on the count sheets. Which assertion is tested?
+ Completeness
- Existence :: That test starts with the sheets and goes to the floor.
- Rights :: Seeing goods doesn't show who owns them.
- Valuation :: Quantity checks don't show the right cost.
= Starting with the actual goods and going to the record finds items that were left off the count.

? A client sent $75,000 of goods to a dealer on consignment, and they were unsold at year-end. How should they appear?
+ In the client's inventory
- In the dealer's inventory :: The dealer never owned them.
- As a sale by the client :: No sale takes place until the dealer sells them.
- Not in anyone's inventory :: They belong to the client.
= Consigned goods stay in the owner's inventory. The auditor confirms them with the dealer.

? An auditor is hired after the year-end inventory count. How can the auditor still give an unmodified opinion?
+ Count some items now, work back to year-end, and test the records between
- Rely on the client's signed statement of the count :: Management's word alone isn't enough.
- Add an other-matter paragraph on the missed count :: A paragraph doesn't replace evidence.
- It is never possible :: Other procedures can give enough evidence.
= If other procedures satisfy the auditor about inventory, there is no scope limitation.

? Cost is $40 per unit. After year-end the item sells for $42, with selling costs of $5 per unit. The client holds 1,500 units and uses FIFO. What write-down is needed?
+ $4,500
- $0 :: This ignores selling costs.
- $7,500 :: This uses only the selling cost.
- $3,000 :: This uses the difference between 42 and 40.
= Net realizable value is 42 - 5 = 37, which is 3 below cost. 1,500 x 3 = 4,500.

? A public warehouse holds a significant part of a client's inventory. What should the auditor do besides confirming with the warehouse?
+ Visit, or get a report on the warehouse's controls over goods
- Nothing more, whatever the amount :: Significant amounts call for more work.
- Leave the goods out of inventory :: They belong to the client.
- Ask the client to move the goods home :: This isn't needed.
= For significant inventory held by others, add steps such as observing a count, reading warehouse receipts or getting an auditor's report on controls.

? Which test best finds equipment that was sold but is still on the books?
+ Pick items from the equipment records and look for them
- Pick items on the plant floor and trace them to the records :: This finds unrecorded assets.
- Vouch this year's additions :: This tests new items.
- Recalculate depreciation expense :: The math works even for items that are gone.
= Start with what is recorded. If it can't be found, it may be an unrecorded retirement. This tests existence of fixed assets.

? Why does an auditor read large items in the repairs expense account?
+ To find costs that should have been recorded as equipment
- To find equipment that was retired :: Retirements show in disposal records and scrap income.
- To test the existence of equipment :: This account holds expenses.
- To check that repairs were paid by check :: Payment form isn't the concern.
= Items that extend an asset's life or add to it belong in fixed assets. This tests completeness of equipment.

? Equipment began the year at $640,000. Additions were $95,000 and items costing $48,000 were sold. What should the ending balance be?
+ $687,000
- $783,000 :: This adds the disposals.
- $735,000 :: This leaves out the disposals.
- $592,000 :: This leaves out the additions.
= 640,000 + 95,000 - 48,000 = 687,000. The rollforward shows which additions and retirements to test.

? What is the best evidence that securities held by a broker exist at year-end?
+ A confirmation from the broker sent to the auditor
- A price list from a newspaper :: This helps with valuation.
- The client's schedule of investments :: This is inside evidence.
- Last year's working papers :: They cover another date.
= Confirming with the independent custodian supports existence and rights. Prices then test valuation.

? Which fair value input needs the most audit attention?
+ The company's own forecast of cash flows for a private investment
- The quoted price of the same share on an active market :: This is Level 1, the most reliable.
- A quoted price for a similar bond :: This is Level 2.
- A published yield curve :: This is market data, Level 2.
= Level 3 inputs can't be observed in a market. They depend on management's assumptions, so estimation risk and bias are highest.

? A company owns 30% of another business and has significant influence. Which evidence best supports the income recorded under the equity method?
+ The other business's audited financial statements
- The market price of the shares :: Price changes aren't used in the equity method.
- Dividends received during the year :: Dividends lower the investment and aren't income here.
- The purchase agreement :: It shows the cost at the start.
= Equity method income is the investor's share of the investee's earnings, so the investee's audited statements are the best support.

? In January, a client pays $11,000 for December legal work, $6,500 for January insurance and $17,000 for goods received on December 27. What amount should be in payables at December 31?
+ $28,000
- $34,500 :: This includes January insurance.
- $17,000 :: This leaves out the legal work.
- $11,000 :: This leaves out the goods.
= Legal work done and goods received before year-end are December liabilities: 11,000 + 17,000 = 28,000.

? To test completeness of accounts payable by confirmation, which vendors should be picked?
+ Main vendors, including those with small or zero balances
- Only vendors with the largest recorded balances :: Those are already on the books.
- Only vendors that sent complaints :: This misses normal vendors.
- Customers with credit balances :: These aren't vendors.
= The worry is what was left out. A main vendor with a zero balance may be owed money that isn't recorded.

? How would an auditor find out whether fake employees are on the payroll?
+ Match names on the payroll register to human resources files
- Match human resources files to the payroll register :: This finds real staff who weren't paid.
- Recalculate gross pay :: The math can be right for a fake person.
- Compare payroll tax with the tax tables :: This tests the rate, not the people.
= Start with who was paid and look for proof that they exist. Watching a payout can also help.

? A client's weekly payroll for five workdays is $125,000. The year ends on a Thursday, and pay is given on Friday. What should be accrued?
+ $100,000
- $125,000 :: This includes Friday, which is next year.
- $25,000 :: This is only one day.
- $75,000 :: This is three days.
= Four of the five days fall in the year: 125,000 x 4/5 = 100,000.

? A client has a transfer agent. How does the auditor best test the number of shares outstanding?
+ Confirm with the transfer agent
- Count the client's blank certificates :: An agent holds the records, so this tells little.
- Ask the controller :: Inquiry alone is weak.
- Recompute earnings per share :: This uses the number, but doesn't prove it.
= The transfer agent or registrar keeps independent records of shares issued and who owns them.

? A client's estimate of returns is $45,000. The auditor's range is $58,000 to $70,000. What is the misstatement?
+ At least $13,000
- $25,000, the distance to the top :: The measure is to the nearest point of the range.
- $19,000, the distance to the middle :: The middle isn't used when any point in the range is reasonable.
- None, since it is an estimate :: An estimate outside a supported range is a misstatement.
= The smallest gap between the client's number and the range is 58,000 - 45,000 = 13,000. It is a judgmental misstatement.

? What is the main reason to compare last year's accounting estimates with how they turned out?
+ To see possible bias by management and how well its process works
- To restate last year for each difference :: A difference isn't always an error.
- To avoid testing this year's estimates :: The look-back adds to other tests.
- To set overall materiality :: Materiality uses other benchmarks.
= A look-back can show that estimates always miss in one direction, a sign of management bias.

? A client's lawyer says that the firm answers only on matters to which it gave substantial attention. How should the auditor view this?
+ As an acceptable limit
- As a scope limitation that needs a disclaimer :: This normal limit isn't a refusal.
- As proof of an unrecorded liability :: It shows nothing about the facts of a case.
- As a reason to withdraw :: The reply still gives useful evidence.
= Lawyers may limit their answers to matters given substantial attention. Refusing to respond to the inquiry letter would be a scope limitation.

? What is the auditor's main source of information about lawsuits and claims?
+ Management
- The client's outside lawyer :: The lawyer's letter backs up what management says.
- The court's public website :: It may help, but isn't the main source.
- The insurance company :: It knows only insured matters.
= Management lists and evaluates litigation, claims and assessments. The letter of inquiry to the lawyer corroborates it.

#+ aud-8
? A sample of 120 items has 3 deviations. The allowance for sampling risk is 3.9%, and the tolerable rate is 6%. What should the auditor do?
+ Not rely on the control as planned, since the upper rate is 6.4%
- Rely, since the sample rate of 2.5% is below 6% :: The upper deviation rate must be compared, not the sample rate.
- Rely, since 3.9% is below 6% :: The allowance is only part of the upper rate.
- Not rely, since any deviation is a failure :: Some deviations can be tolerated.
= 3 / 120 = 2.5%. The upper rate is 2.5% + 3.9% = 6.4%, above the tolerable rate of 6%.

? Which change would raise the sample size for a test of a control?
+ A lower tolerable deviation rate
- A lower expected deviation rate :: Fewer expected deviations means a smaller sample.
- A higher acceptable risk of overreliance :: Accepting more risk needs less evidence.
- A larger population that was already large :: Population size has little effect.
= A lower tolerable rate asks for more precision, so the attribute sample must grow.

? In a test of controls, one of the selected documents can't be found. How should the auditor treat it?
+ As a deviation
- Replace it with another item :: This is fine only for a properly voided or unused document.
- Leave it out and lower the sample size :: This hides a possible control failure.
- As a misstatement in dollars :: Control tests measure a rate, not dollars.
= If the auditor can't show that the control was performed, the item counts as a deviation from the control.

? The auditor concludes from a sample that a control works, but in truth it does not. Which risk came true?
+ Risk of overreliance, which harms effectiveness
- Risk of underreliance, which harms efficiency :: That is when good controls look bad.
- Nonsampling risk :: That comes from human error, not an unlucky sample.
- Risk of incorrect rejection :: That relates to a test of details on a fair balance.
= Assessing control risk too low leads to too little substantive work and maybe the wrong opinion.

? An auditor wants to find out if even one check was signed by a person who left the company. Which plan fits?
+ Discovery sampling
- Mean-per-unit estimation :: This estimates dollar amounts.
- Ratio estimation :: This also estimates dollar amounts.
- Difference estimation :: This too is for dollar amounts.
= Discovery sampling is an attribute plan for rare and serious deviations. Finding one leads to a wider look.

? The auditor picks every 40th invoice from a list, starting at a random number between 1 and 40. When could this method mislead?
+ When the list has a pattern that repeats with the interval
- When the population is large :: Size doesn't harm systematic selection.
- When invoices have different amounts :: This is common and doesn't break random selection for a control test.
- When the start is random :: A random start is what makes it fair.
= Systematic selection works if the list is in random order for the attribute. A pattern, such as every 40th invoice being from one store, biases the sample.

? A sample of 80 accounts has an average audited value of $310. The population has 2,500 accounts. What is the mean-per-unit estimate?
+ $775,000
- $24,800 :: This multiplies by the sample size.
- $620,000 :: This uses 2,000 accounts.
- $310,000 :: This multiplies by 1,000.
= 310 x 2,500 = 775,000. Mean per unit is a classical variables method that doesn't need book values for each item.

? In dollar-unit (PPS) sampling, the interval is $30,000. An item with a book value of $12,000 has an audited value of $9,000. What misstatement is projected?
+ $7,500
- $3,000 :: This is the actual error, used only if the item is at least as large as the interval.
- $30,000 :: This would need a 100% taint.
- $10,000 :: This uses 9,000 as the base for the taint.
= The taint is 3,000 / 12,000 = 25%. 25% x 30,000 = 7,500.

? The book value of receivables is $1,800,000 and tolerable misstatement is $90,000. The confidence factor is 3.0 and no errors are expected. What is the PPS sample size?
+ 60
- 20 :: This divides book value by tolerable misstatement.
- 30 :: This divides tolerable misstatement by 3,000.
- 180 :: This uses an interval of 10,000.
= The interval is 90,000 / 3 = 30,000. The sample is 1,800,000 / 30,000 = 60.

? For which goal is dollar-unit sampling a poor choice?
+ Finding understated or zero balances
- Finding overstated receivables :: This is what it does best.
- Making sure that very large items are tested :: Items above the interval are always picked.
- Testing when few errors are expected :: The method is efficient in this case.
= Each dollar has the same chance of selection. An item recorded at zero has no dollars, so it can't be picked.

? An auditor tests every invoice over $100,000 and none below. Is this audit sampling?
+ No, because the results can't be projected to the smaller invoices
- Yes, because fewer than all items were tested :: Sampling needs a selection that can represent the whole population.
- Yes, it is haphazard sampling :: Haphazard means picking with no set pattern.
- Yes, it is stratified sampling :: Stratifying still takes samples from the other layers.
= Picking items by a feature is specific-item testing. The rest needs its own work if it could hold a material misstatement.

#+ aud-9
? What is the time period an auditor considers when evaluating going concern under U.S. GAAP?
+ One year after the statements are issued, or available to be issued
- One year after the balance sheet date :: The GAAP period starts at issuance, not at year-end.
- Two years after the report date :: The period is shorter.
- Six months after issuance :: The period is longer.
= The auditor uses the same period as management's evaluation. For U.S. GAAP, that is one year from issuance or availability.

? An auditor concludes that substantial doubt about going concern remains, and the notes explain it well. For a private company, what report is issued?
+ An unmodified opinion with a separate section on going concern
- A qualified opinion :: The statements are fair and the disclosure is adequate.
- A disclaimer :: Uncertainty alone doesn't remove the evidence. Most cases use the separate section.
- An unmodified opinion with no added section :: Substantial doubt must be stated in its own section.
= The section says that substantial doubt exists, points to the note and states that the opinion is not modified for it.

? A client plans to overcome going concern doubt by selling a warehouse. What should the auditor check first?
+ Whether the sale is likely to happen and would bring enough cash in time
- Whether the warehouse was fully depreciated :: Book value doesn't show cash from a sale.
- Whether the board likes the plan :: Approval helps, but the plan must also work.
- Whether other companies sold warehouses this year :: This says little on this plan.
= Management's plans count only if they are likely to be carried out and likely to ease the conditions in the period.

? Which fact is most likely to raise substantial doubt about going concern?
+ Repeated operating losses and default on a loan
- A change from FIFO to average cost :: This is an accounting choice.
- Growth in the number of staff :: This usually shows expansion.
- Paying off a mortgage early :: This suggests strength.
= Warning signs include repeated losses, negative cash flow, defaults, loss of a key customer or license, and large lawsuits.

? Substantial doubt about going concern exists but the client refuses to disclose it. What opinion fits?
+ Qualified or adverse
- Unmodified with a going concern section :: The section can't replace a missing disclosure.
- Disclaimer only :: The auditor knows of a GAAP departure, so the opinion is about misstatement.
- Unmodified with an other-matter paragraph :: Added paragraphs don't fix a GAAP problem.
= Poor disclosure is a departure from GAAP. The opinion is qualified, or adverse if pervasive.

? A private company's year ends December 31. The auditor gets the last needed evidence on March 9 and releases the report on March 20. What date goes on the report?
+ March 9, or later, once sufficient appropriate evidence is in hand
- December 31 :: The evidence wasn't complete at year-end.
- The date of the engagement letter :: This is before the audit work.
- Any date in the busy season :: The date shows when the auditor's duty to search ends.
= The report can't be dated earlier than when enough evidence was obtained, including evidence that management took responsibility for the statements.

? Which item is in a PCAOB audit report but not in a standard private company report?
+ The year the auditor began serving the company
- A basis for opinion section :: Both have it.
- The name of the framework :: Both name it.
- The auditor's signature :: Both have the firm's signature.
= Auditor tenure is required for issuers, along with critical audit matters for most, and address to shareholders and the board.

? A client's receivables are overstated by a material amount that affects only that account and income. The client won't correct it. Which opinion fits?
+ Qualified
- Adverse :: This needs an effect that is pervasive to the statements.
- Disclaimer :: The auditor has evidence, so scope isn't the problem.
- Unmodified with an emphasis paragraph :: Emphasis is for matters that are properly presented.
= A material but not pervasive GAAP departure leads to "except for". The basis section gives the amounts.

? An auditor can't get evidence about most of a client's records after a flood. The possible effect is material and pervasive. Which opinion fits?
+ Disclaimer of opinion
- Adverse :: This needs known pervasive misstatement.
- Qualified :: This is for effects that aren't pervasive.
- Unmodified with a flood note :: There isn't enough evidence for a clean opinion.
= A pervasive scope limitation means that the auditor can't express an opinion.

? When is an emphasis-of-matter paragraph required for a private company?
+ When the statements use a special purpose framework such as the tax basis
- When a competitor went bankrupt :: This isn't a required case.
- When the client changed a useful life :: A change in estimate doesn't need it.
- When the notes leave out a lawsuit :: A missing disclosure calls for a modified opinion.
= Emphasis paragraphs are required for special purpose frameworks and for justified changes in accounting principle, among others. They refer to matters presented or disclosed in the statements.

? Which matter meets the definition of a critical audit matter for an issuer?
+ A material goodwill test told to the audit committee that took especially complex judgment
- An immaterial lawsuit that took many hours :: It must relate to material accounts or disclosures.
- A simple but large cash balance :: It doesn't involve challenging judgment.
- A staffing issue at the audit firm :: It isn't about the statements.
= CAMs are communicated to the audit committee, relate to material items, and involve especially challenging, subjective or complex auditor judgment.

? In an integrated audit, one material weakness in internal control exists at year-end. All misstatements were corrected. Which opinions are issued?
+ Unqualified on the statements, adverse on internal control
- Qualified on both :: A material weakness never leads to a qualified opinion on controls.
- Adverse on both :: The corrected statements are fair.
- Unqualified on both :: A material weakness means controls weren't effective.
= Statements can be fair even when controls fail. One material weakness is enough for an adverse opinion on internal control over financial reporting.

? A material weakness was fixed on January 20, after the December 31 year-end. What is the opinion on internal control over financial reporting?
+ Adverse, since the weakness existed at year-end
- Unqualified, since it was fixed before the report date :: The opinion is as of year-end.
- Disclaimer, since the control is new :: The auditor has enough evidence of the weakness.
- Qualified, with a note on the fix :: There is no qualified opinion for a material weakness.
= The opinion on ICFR is given as of a date. Fixes after that date don't change it.

? In an integrated audit's top-down approach, where does the auditor start?
+ The financial statements as a whole and entity-level controls
- Each daily control at the lowest level :: This is the bottom, not the top.
- The IT department's help desk logs :: These may matter later.
- Last year's list of deficiencies only :: It may help, but it is not the starting point.
= The auditor moves from the statements and entity-level controls to significant accounts, relevant assertions and then the controls to test.

? The auditor found no misstatement, but one person can both create vendors and pay them, with nobody checking. Payments are large. How is this judged?
+ By the chance and possible size of a misstatement, so it may be a material weakness
- As no deficiency, since there was no misstatement :: Severity depends on what could happen.
- As a significant deficiency in every case :: The level depends on size and chance.
- As a matter for the lawyer's letter :: It is a matter of internal control.
= A deficiency is a material weakness if there is a reasonable possibility that a material misstatement won't be prevented, or detected in time.

? Uncorrected errors are: receivables too high by $30,000, and unpaid bills left out of $25,000. Which effect on pretax income should the summary show?
+ Overstated by $55,000
- Overstated by $5,000 :: The two errors point the same way, so they add.
- Understated by $55,000 :: Both errors make income too high.
- No effect :: Both affect income.
= Receivables too high means income too high by 30,000. Missing bills mean expense too low by 25,000. Together: 55,000 too high.

? In February, before the audit report is issued, a new law bans one of the client's products. Its inventory loses value. What is the treatment of this subsequent event in the December 31 statements?
+ Disclose it if material, since the cause arose after year-end
- Adjust inventory at December 31 :: The condition did not exist at year-end.
- Ignore it whatever the size :: Material later events need disclosure.
- Restate the prior year :: Nothing was wrong in the prior year.
= Subsequent events caused by conditions that arose after the balance sheet date are disclosed, not recorded.

? After the report was released, the auditor learns that a large sale from the audited year was fake. People still rely on the report. What comes first?
+ Discuss it with management, and find out whether the statements need revision
- Tell the newspapers :: This isn't the first step, and may breach confidentiality.
- Wait until the next audit :: People are relying on the report now.
- Delete the working papers on that sale :: This is a serious violation.
= If the fact existed at the report date and would have changed the report, management should revise and tell users. If it refuses, the auditor acts to stop reliance.

? An auditor adds "March 3, except for Note 8, as to which the date is March 14". What does this do?
+ Limits the auditor's duty after March 3 to the event in Note 8
- Extends the duty for all events to March 14 :: This would come from dating the whole report March 14.
- Makes the opinion qualified :: The words "except for" here are about the date.
- Ends the duty at year-end :: The search runs to the report date.
= Dual dating adds responsibility for one later event only.

? The predecessor's report on last year is not reissued. What does the new auditor's report say about last year?
+ An other-matter paragraph says another auditor audited it, with the date and type of opinion
- Nothing :: Readers must know who audited the prior year.
- The new auditor takes responsibility for last year :: The new auditor didn't audit it.
- An emphasis paragraph that names the predecessor :: It is an other-matter paragraph, and the name is normally left out.
= The comparative statements include a year audited by the predecessor, so the paragraph gives the facts and any reasons for a modified opinion.

? What is the auditor's duty for the president's letter in an annual report with audited statements?
+ Read it and consider whether it conflicts with the statements
- Audit each statement in it :: No opinion is given on other information.
- Ignore it, since it is outside of the statements :: Reading is required.
- Rewrite it if it is unclear :: The letter belongs to management.
= Other information is read and compared. The report has a section on it, with no assurance.

#+ aud-10
? A practitioner is asked to check 50 invoices against purchase orders and list the results, with no opinion. What is this engagement?
+ Agreed-upon procedures
- An examination :: This would end in an opinion.
- A review :: This would end in a conclusion with limited assurance.
- A compilation :: This presents a company's financial statements.
= In agreed-upon procedures, the practitioner does the listed steps and reports findings. No assurance is given.

? Which wording is right for an agreed-upon procedures report under the attestation standards?
+ "We compared 25 payments with vendor invoices and found 2 differences"
- "In our opinion, the payments are fairly stated" :: An opinion belongs to an examination.
- "Nothing came to our attention" :: This is limited assurance.
- "We reviewed the payments and they seem reasonable" :: Vague words such as "reviewed" aren't allowed for a step.
= Procedures and findings are stated in exact terms. The report gives no opinion or conclusion.

? A company wants to post a financial projection on its public website, with a CPA's examination report. What is the problem?
+ A projection is for limited use only
- Projections can't be examined :: They can be examined.
- Only a review is allowed :: A review of prospective statements isn't allowed.
- The CPA need not be independent :: Independence is needed for an examination.
= A projection rests on "what if" assumptions, so it is for people who can ask questions of the company. A forecast may be for general use.

? Which attestation service is not allowed on a company's compliance with a law?
+ Review
- Examination :: This is allowed, with an opinion.
- Agreed-upon procedures :: This is allowed, with findings.
- Both an examination and agreed-upon procedures :: Both are allowed.
= The attestation standards don't allow a review of compliance, internal control or prospective information.

? In a direct examination under the attestation standards, who measures the subject against the criteria?
+ The practitioner
- The responsible party, who gives a written assertion :: That is an assertion-based examination.
- The users of the report :: Users rely on the result.
- The peer reviewer :: Peer review is about the firm's quality.
= In a direct examination, the practitioner measures or evaluates the subject matter and gives an opinion. No written assertion is needed.

? Which feature must criteria have to be suitable for an attestation engagement?
+ They must be objective, measurable, complete and relevant
- They must be written by the AICPA :: Criteria may come from other sources.
- They must be set by the practitioner alone :: Users and others may agree on them.
- They must be confidential :: Users need access to the criteria.
= Without suitable and available criteria, users can't understand the opinion or conclusion.

? A CPA who isn't independent is asked to compile a private company's statements. What should the CPA do?
+ Accept if otherwise able, and disclose the lack of independence in the report
- Refuse :: Independence isn't required for a compilation.
- Accept and give limited assurance :: A compilation gives none.
- Perform a review instead :: A review needs independence.
= The compilation report must say that the accountant isn't independent. The reasons may be given, if all of them are.

? In a review of a private company's statements, the accountant finds a GAAP departure that is material and pervasive, and the client won't fix it. Under current SSARS, what is allowed?
+ An adverse conclusion
- An unmodified conclusion with a note :: The departure must affect the conclusion.
- An adverse opinion :: Reviews give a conclusion, not an opinion.
- A qualified opinion on internal control :: A review has no opinion on controls.
= Current review standards allow a qualified conclusion for a material departure and an adverse one if it is also pervasive.

? Which procedure is normal in a review under SSARS?
+ Asking management about unusual transactions
- Confirming receivables :: This is an audit test.
- Observing the inventory count :: This is an audit test.
- Testing the operation of controls :: This is not part of a review.
= A review is mainly inquiry and analytical procedures. It gives limited assurance.

? A CPA prepares statements under SSARS with no report. What must be on each page?
+ A statement that no assurance is provided
- The CPA's signature :: A preparation has no signed report.
- "See accountant's review report" :: No review was done.
- "Audited" :: No audit was done.
= Each page must say at least that no assurance is provided. If this can't be done, issue a disclaimer or do another service.

? A town received $1,400,000 of federal awards this year and spent $820,000 of it. The fiscal year began in January 2026. Is a single audit required?
+ No, because spending is under $1,000,000
- Yes, because it received over $1,000,000 :: The test looks at spending.
- Yes, because it spent over $750,000 :: That line applied to years that began before October 1, 2024.
- Yes, all towns need one :: It depends on federal spending.
= For years beginning on or after October 1, 2024, the line is $1,000,000 of federal awards expended.

? Under a single audit, on what does the auditor give an opinion beyond the financial statements?
+ Compliance for each major program
- Internal control over compliance :: The report describes tests of controls, with no opinion.
- The efficiency of each department :: That is a performance audit.
- Every program, large or small :: Only major programs are covered.
= The Uniform Guidance asks for an opinion on compliance with requirements that could have a direct and material effect on each major program.

? A city that isn't a low-risk auditee spends $8,000,000 of federal awards. At least how much spending must the major programs cover?
+ $3,200,000
- $1,600,000 :: This is 20%, for a low-risk auditee.
- $4,000,000 :: This is 50%, the rule before 2014.
- $8,000,000 :: Not all programs must be tested.
= The coverage rule is 40% for auditees that aren't low-risk: 8,000,000 x 40% = 3,200,000.

? In a financial audit under Government Auditing Standards, what is added to the reports?
+ A written report on internal control over financial reporting and on compliance, with no opinion required
- An opinion on every law the entity follows :: The report describes the scope of testing and results.
- A forecast of next year's budget :: Auditors don't forecast.
- A list of staff salaries :: This isn't part of the report.
= The Yellow Book asks auditors to report the scope and results of their tests of internal control and compliance, even when no problems are found.

? A lender wants a report on a client's compliance with loan terms along with the audit. No breach was found. What assurance may the auditor give?
+ Negative assurance, limited to terms covered in the audit
- A separate opinion with no added work :: An opinion would need an examination.
- Absolute assurance :: No audit gives it.
- Reasonable assurance on all contracts :: The audit didn't cover all of them.
= The by-product report says that nothing came to the auditor's attention about noncompliance, so far as accounting matters go, and its use is restricted.

? A program audited as major has a finding with known questioned costs of $32,000 for one type of compliance requirement. What must the auditor do?
+ Report it in the schedule of findings and questioned costs
- Ignore it, since it is below materiality of the program :: The reporting line is $25,000, not materiality.
- Report only if the client agrees :: No agreement is needed.
- Ask the city to repay before the audit ends :: The agency decides on repayment.
= Known or likely questioned costs over $25,000 for a type of compliance requirement in a major program are reported.
`);
