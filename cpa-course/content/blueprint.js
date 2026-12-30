/* Checklist of the 2027 AICPA blueprints: area, group, topic. Topic names are shortened in our own words.
   Line format:  #area   = group   topic > modules > words that mark a matching question
   The words pick the practice questions for the topic, and the test fails if a topic has fewer than 5. */
COURSE.blueprint={};
{
const B=(sec,txt)=>{let a,g;COURSE.blueprint[sec]=[];for(const l of txt.trim().split('\n').map(x=>x.trim())){if(l[0]==='#')a=+l.slice(1);else if(l.startsWith('= '))g=l.slice(2);else if(l){const[t,m,w]=l.split(' > ');COURSE.blueprint[sec].push({id:sec+COURSE.blueprint[sec].length,area:a,group:g,t,mods:m.split(' '),re:new RegExp(w,'i')})}}};
COURSE.outlines={};COURSE.reading={};COURSE.topic=(sec,id)=>[...COURSE.blueprint[sec],...(COURSE.outlines[sec]||[])].find(t=>t.id===id);
/* Study outlines: T id | title | lessons | words that mark its questions | area | what it is about, then lesson lines */
COURSE.outline=(sec,txt)=>{let t;const L=COURSE.outlines[sec]||=[];for(const l of txt.trim().split('\n'))if(l.startsWith('T ')){const[id,title,m,re,area,what]=l.slice(2).split(' | ');L.push(t={id:'o-'+id,k:id,t:title,mods:m.split(' '),re:new RegExp(re.replaceAll('¦','|'),'i'),area:+area,what,body:[]})}else if(l.trim())t.body.push(l)};
COURSE.topicQs=t=>t.qs||(t.qs=t.mods.flatMap(m=>COURSE.mod(m).qs).filter(q=>t.re.test(q.q+' '+q.why+' '+q.opts.map(o=>o.t).join(' '))));
B('FAR',String.raw`
#1
= Statements of businesses
Balance sheet > far-2 far-1 > balance sheet|current (asset|liabilit)|noncurrent|classif
Income statement and foreign currency transactions > far-1 > income|discontinued|operating|currency|exchange
Comprehensive income > far-1 far-9 > comprehensive|OCI
Statement of changes in equity > far-1 far-2 far-11 > equity|retained earnings
Statement of cash flows > far-3 > cash
Consolidated statements and noncontrolling interests > far-4 > consolidat|subsidiar|noncontrolling|intercompany|parent
Notes to the statements > far-2 > note|disclos|polic|related part
= Statements of not-for-profits
Financial position and activities > far-5 > donor|contribution|pledge|net assets|restrict|gift
Cash flows and notes > far-5 > cash|function|not-for-profit|liquidity|volunteer
= State and local government concepts
Measurement focus and basis of accounting > far-5 > accrual|measurement|basis|modified
Purpose of funds > far-5 > fund
= Other reporting topics
Public companies: EPS, segments and filings > far-4 > per share|EPS|diluted|10-|SEC|segment|weighted
Special purpose frameworks > far-15 > cash basis|cash-basis|tax basis|tax-basis|modified|accrual
Ratios and performance metrics > far-15 > ratio|turnover|EBITDA|days|equity|margin|budget
#2
= Select balance sheet accounts
Cash and cash equivalents > far-6 > bank|cash
Trade receivables > far-6 > receivable|allowance|credit loss|factor
Inventory > far-7 > inventor|LIFO|FIFO|cost
Property, plant and equipment > far-8 > depreciat|equipment|impair|building|asset
Investments at fair value > far-9 > fair value|trading|equity securit|OCI|shares
Investments at amortized cost > far-9 > amortized|held to maturity|held-to-maturity|bond
Equity method investments > far-9 > equity method|significant influence|investee|dividend
Intangible assets > far-8 > intangible|patent|amortiz|goodwill|trademark|cloud|software|research
Payables and accrued liabilities > far-10 far-11 > accru|payable|vacation|warrant|exit|liabilit
Notes, bonds and debt changes > far-10 > bond|note|debt|restructur|interest
Debt covenants > far-10 far-15 > covenant|loan agreement
Equity > far-11 > stock|dividend|treasury|capital|par
#3
= Select transactions
Accounting changes and error corrections > far-2 > change|error|retrospective|restat|estimate|prior
Contingencies and commitments > far-11 > contingen|lawsuit|probable|warrant|loss|commit
Revenue recognition > far-12 > revenue|contract|performance|price|customer
Income taxes > far-14 > tax
Fair value measurements > far-9 > fair value|level|market|exit
Leases for the lessee > far-13 > lease
Subsequent events > far-2 > subsequent|after year-end|after the balance|issued|recognized
`);
B('AUD',String.raw`
#1
= Ethics, independence and responsibilities
AICPA Code of Professional Conduct > aud-1 > threat|code|independ|client|fee|member|integrity
SEC and PCAOB requirements > aud-1 > SEC|PCAOB|issuer|partner|public
Government Accountability Office and Labor Department > aud-1 aud-10 > GAO|Government Auditing|Yellow|Labor|benefit plan|government
= Skepticism, engagements and terms
Professional skepticism and judgment > aud-2 aud-5 aud-3 aud-1 aud-6 > skeptic|judgment|bias|question
Audit engagements and government audits > aud-2 aud-10 aud-9 aud-3 > audit|single|federal|reasonable
Other engagements: attestation and reviews > aud-10 > attest|review|compil|agreed|examin|prepar
Preconditions and engagement letters > aud-2 > letter|precondition|accept|engagement|terms
Documentation > aud-2 > document|workpaper|working paper|file|assembl|retain
Talking with management and those charged with governance > aud-2 aud-4 aud-9 > governance|communicat|board|audit committee|management
Audit and assurance quality > aud-2 > quality|SQMS|QC 1000|monitor|firm
#2
= Planning
Overall strategy and engagement plan > aud-3 > plan|strateg|team|extent|staff
External factors: economy and industry > aud-11 > demand|elastic|econom|industr|price|indicator
Internal factors: governance and business risk > aud-11 aud-3 aud-4 aud-5 > governance|board|objective|strateg|client|owner
= Internal control and technology
COSO framework > aud-4 > COSO|component|environment|monitor
Entity-level and IT general controls > aud-4 > access|general|change|environment|IT|application
Business processes and controls > aud-4 > control|dut|segregat|walk|process
Service organizations and SOC reports > aud-4 > SOC|service
Limits of control and management override > aud-4 aud-5 > override|collu|limit|journal
= Materiality and risk
Materiality and tolerable misstatement > aud-3 > material|tolerable|performance
Risk of material misstatement, fraud or error > aud-5 aud-3 > risk|fraud|inherent|assert
Using the work of others > aud-3 aud-7 aud-2 aud-9 > specialist|internal audit|component|other auditor|group
Laws and regulations > aud-5 > law|illegal|noncompliance|regulat
Accounting estimates in planning > aud-5 aud-7 aud-3 > estimate|assumption
Related parties > aud-5 aud-7 > related part|related-part
Uniform Guidance: when a single audit is needed > aud-10 > single audit|federal|Uniform|major program
#3
= Data and evidence
Requesting, preparing and transforming data > aud-6 > data|file|scale|field|nominal|format|completeness
Reliability of data and information > aud-6 > reliab|complete|accura|AI|source|query
Data analytics > aud-6 > analy|chart|outlier|scatter|trend|visual|bar
Sufficient and appropriate evidence > aud-6 > evidence|reliab|sufficient|appropriate|source
Sampling > aud-8 > sampl|deviation|rate
= Procedures
Tests of controls > aud-4 aud-8 aud-5 aud-6 > test of control|tests of control|control|deviation|observ
Analytical procedures > aud-6 aud-5 > analytic|expect|ratio|trend
Confirmations > aud-7 aud-6 > confirm
Tests of details > aud-7 aud-6 > vouch|trace|recalc|inspect|cutoff|test
= Special matters
Accounting estimates > aud-7 > estimate|fair value|assumption|allowance
Investments in securities > aud-7 > securit|investment|fair value|custod|bonds|equity method
Inventory and inventory held by others > aud-7 > inventor|count|warehouse
Litigation, claims and assessments > aud-7 aud-9 > lawyer|attorney|litigation|lawsuit|legal|counsel
Going concern > aud-9 > going concern|substantial doubt
Federal awards > aud-10 > federal|single|award|compliance|cost
Misstatements and control deficiencies > aud-9 aud-8 aud-4 aud-3 > misstat|deficien|material weakness
Written representations > aud-7 aud-9 aud-2 aud-6 > representation
Subsequent events and facts found later > aud-9 > subsequent|after the (report|audit)|dual|later|date
#4
= Reports
Forming an opinion, and the audit report > aud-9 > opinion|report|qualified|adverse|unmodified
Emphasis, critical matters and internal control reports > aud-9 aud-4 > emphasis|critical|internal control|other-matter|integrated
Examination and review of other information > aud-10 > attest|examin|assertion|review
Agreed-upon procedures > aud-10 > agreed|finding
Preparation, compilation and review > aud-10 > prepar|compil|review
Reporting on compliance > aud-10 aud-9 > complian
Comparative statements and other information > aud-9 > comparative|prior|other information|annual report|consisten
Interim reviews and supplementary information > aud-9 aud-10 > interim|supplement|quarter
Government Auditing Standards and special frameworks > aud-9 aud-10 > Government|special|cash basis|cash-basis|framework|Yellow|tax basis
`);
B('REG',String.raw`
#1
= Ethics and tax practice
Practice before the IRS (Circular 230) > reg-1 > Circular|practi|IRS|fee|client
Tax return preparers > reg-1 > preparer|return|penalt
Licensing and discipline > reg-1 > board|license|disciplin|AICPA|state
= Federal tax procedures
Audits, appeals and courts > reg-2 > court|audit|appeal|letter|IRS|assess
Substantiation and disclosure > reg-2 > disclos|record|substant|proof|document|receipt|foreign
Taxpayer penalties > reg-2 > penalt|late|fraud
Which tax authority is stronger > reg-2 > authority|regulation|ruling|Code|court
= Legal duties and privacy
Duties to clients and third parties > reg-1 > negligen|privity|breach of contract|due professional care|fraud
Privileged and private communications > reg-1 > privilege|7525|7216|consent|disclos
#2
= Agency and contracts
Authority of agents and principals > reg-3 > agent|authority|principal
Duties and liabilities of agents > reg-3 > agent|principal|undisclosed
Contract formation > reg-3 > offer|accept|consideration|contract|statute of frauds
Performance and discharge > reg-3 > perform|discharg|condition|impossib|deliver|breach
Breach and remedies > reg-3 > breach|damage|remed|cover|specific
= Debtors, creditors and federal laws
Debtor-creditor relationships > reg-4 > secur|perfect|credit|guarant|surety|collateral|debtor
Bankruptcy > reg-4 > bankrupt|chapter|discharg|trustee
Employment tax, health plans and worker status > reg-4 > employ|worker|contractor|health|payroll|FICA
Anti-bribery > reg-4 > brib|foreign official|Foreign Corrupt|FCPA
= Business structure
Forming and ending a business > reg-4 > partnership|corporation|LLC|form|dissol
Rights, duties and authority of owners > reg-4 > partner|shareholder|director|member|owner|liab
#3
= Property
Basis of assets > reg-5 > basis
Depreciation and amortization > reg-6 > depreciat|179|bonus|amortiz|MACRS
#4
= Individuals
Gross income and exclusions > reg-7 > income|exclu|taxable
Items from pass-through entities > reg-7 reg-8 reg-10 reg-11 > K-1|pass|qualified business|S corporation|partner
Adjustments and deductions > reg-8 > deduct|adjust|itemiz
Loss limitations > reg-8 reg-10 reg-11 reg-7 > passive|at-risk|at risk|loss
Filing status > reg-7 > filing|household|status|spouse|depend
Tax computation and credits > reg-8 > credit|tax
#5
= Entities
Book and tax differences > reg-9 > book|M-1|M-3|temporary|permanent
C corporation taxable income > reg-9 > corporation|taxable income|dividends-received
State and local tax: nexus and apportionment > reg-9 > nexus|state|apportion|sales factor
S corporation eligibility and election > reg-10 > elect|eligib|shareholder|S status
S corporation income and separate items > reg-10 > ordinary|separate|income
S corporation shareholder basis > reg-10 > basis
Partnership income and separate items > reg-11 > ordinary|separate|guaranteed|income
Partner basis > reg-11 > basis
Limited liability companies > reg-11 reg-4 > LLC|limited liability|member
Tax-exempt organizations > reg-11 > exempt|501|990|charit|unrelated
`);
B('BAR',String.raw`
#1
= Current and past results
Financial statement analysis > bar-1 > ratio|turnover|return|margin|analy
Non-financial and non-GAAP measures > bar-1 > non-GAAP|EBITDA|scorecard|non-financial|nonfinancial|adjusted|reconcil
Managerial and cost accounting > bar-2 > cost|break-even|contribution|variance|absorption
Variance analysis > bar-2 > variance|standard|budget
= Looking ahead
Budgets, forecasts and projections > bar-1 bar-2 bar-3 > forecast|budget|regression|sensitivity|project
Capital structure > bar-3 > capital|WACC|debt|leverage|equity
Investment choices > bar-3 > NPV|present value|payback|IRR|return|project
Risk management and COSO ERM > bar-3 > risk|ERM|hedg
Economic and market influences > bar-3 > elastic|demand|supply|inflation|real|price|econom
#2
= Technical accounting
Goodwill and indefinite-lived intangibles > bar-4 > goodwill|indefinite|impair
Internally developed software > bar-6 > software
Advanced revenue recognition > bar-6 > revenue|license|contract|customer
Stock compensation > bar-5 > stock|option|grant|vest
Research and development > bar-6 > research|R&D|development
Business combinations > bar-4 > acqui|combination|bargain|contingent|goodwill
Consolidation and foreign subsidiaries > bar-4 bar-5 > consolidat|noncontrolling|translat|intercompany|functional
Derivatives and hedges > bar-5 > hedge|derivative|swap|forward
Leases for the lessor, and sale-leaseback > bar-6 > lease|lessor
Public company reporting > bar-9 > SEC|S-X|S-K|segment|XBRL|10-
Employee benefit plan statements > bar-9 > plan|401|benefit|pension
#3
= Annual report of a government
Government-wide statements > bar-8 > government-wide|net position|activities|statement
Governmental funds > bar-7 > general fund|governmental fund|modified|fund
Proprietary funds > bar-7 bar-8 > proprietary|enterprise|internal service
Fiduciary funds > bar-7 bar-8 > fiduciary|custodial|trust|agency
Notes, MD&A and other required information > bar-8 > MD&A|management's discussion|required supplementary|note|discussion
Budget comparison and component units > bar-8 bar-7 > budget|component|blend
= Conversions and transactions
From funds to government-wide > bar-8 > reconcil|convert|change in fund|capital|add|government-wide
Net position and fund balances > bar-7 bar-8 > net position|fund balance|assigned|restricted|nonspendable
Capital assets, liabilities and debt > bar-7 bar-8 > capital asset|bond|debt|liabilit|infrastructure|pension
Interfund activity > bar-7 bar-8 > interfund|transfer|between funds|due to|due from
Nonexchange revenue > bar-7 bar-8 > tax|grant|nonexchange|revenue
Expenditures, budgets and encumbrances > bar-7 > expenditure|encumbr|budget|appropriat
`);
B('ISC',String.raw`
#1
= Information systems
IT infrastructure and cloud > isc-1 > cloud|server|network|SaaS|IaaS|router|operating system
ERP and accounting systems > isc-1 > ERP|robot|process|electronic data|blockchain|accounting
Availability and recovery > isc-2 > backup|recover|availab|continuity|RTO|RPO|downtime|mirror
Change management > isc-2 > change|patch|version|staging|test|code|pilot|parallel
= Data management
Extraction, storage and life cycle > isc-3 > warehouse|lake|mart|schema|extract|life cycle|dispos
Database structure and integrity > isc-3 > normal|key|table|dictionary|integrity
SQL queries > isc-3 > SELECT|WHERE|JOIN|GROUP|query|SUBSTRING
Joining sources and process models > isc-3 isc-1 > join|flowchart|diagram|lane|BPMN|process
#2
= Rules and frameworks
HIPAA, GDPR and PCI DSS > isc-4 > HIPAA|GDPR|PCI|health|EU|card
NIST, CIS and COBIT > isc-4 isc-1 > NIST|CIS|COBIT|framework
= Security
Threats and attacks > isc-5 > attack|threat|phish|malware|injection|overflow
Access, network and other defenses > isc-5 > access|firewall|multifactor|encrypt|privilege|password|network
Testing security > isc-5 > test|scan|sample|assess|penetration|report
= Confidentiality, privacy and incidents
Confidentiality and privacy > isc-6 isc-5 > confidential|privacy|personal|mask|encrypt|token
Incident response > isc-6 > incident|breach|contain|insurance|ransom
#3
= SOC engagements
Kinds of SOC reports and their users > isc-7 > SOC 1|SOC 2|SOC 3|Type|Cybersecurity
Trust Services Criteria and commitments > isc-7 > criteria|criterion|commitment|availability|common
Planning: independence, risk, materiality and vendors > isc-7 > independ|material|subservice|carve|inclusive|risk
System description and assertion > isc-7 > description|assertion|boundar|complementary
Reporting: opinions, exceptions and later events > isc-7 > opinion|exception|qualified|representation|after|deviation
`);
B('TCP',String.raw`
#1
= Individuals
Pay, equity awards and other income > tcp-1 > option|stock|RSU|83|compens|wage|foreign
Adjustments, itemized deductions and estimates > tcp-1 tcp-2 tcp-3 > deduct|IRA|HSA|estimat|AMT|retire
Low-interest loans and shifting income > tcp-1 tcp-2 tcp-3 tcp-7 > loan|imputed|child|kiddie|below-market|shift
Passive and at-risk limits > tcp-2 > passive|at-risk|at risk|rental|excess business
Gifts: compliance and planning > tcp-3 > gift
Personal financial planning > tcp-3 tcp-1 > insur|retire|education|529|invest|plan|estate
#2
= C corporations
Net operating and capital losses > tcp-4 > operating loss|NOL|382|capital loss|carry
Dealings between a shareholder and a C corporation > tcp-4 tcp-6 tcp-7 > shareholder|distribut|contribut|liquidat|351
Consolidated returns > tcp-4 > consolidat|affiliat|intercompany|80%
International tax > tcp-4 > foreign|treaty|source|branch|establishment|CFC|withh
= S corporations and partnerships
S corporation shareholder basis > tcp-5 > S corporation|basis|debt
S corporation contributions and distributions > tcp-5 tcp-6 > S corporation|AAA|distribut
Partner basis and elections > tcp-5 > partner|754|basis|elect
Transactions between partner and partnership > tcp-5 > guaranteed|contribut|partner|distribut
Changes in ownership > tcp-5 > sale|sold|sells|interest|743|751|terminat
= Trusts and exempt organizations
Trusts > tcp-5 tcp-3 > trust|DNI|beneficiar|estate
Tax-exempt organizations > tcp-5 > exempt|501|unrelated|charit|UBI|990
#3
= Entity planning
Forming and closing entities > tcp-6 > form|liquidat|entity|contribut|property|LLC
Planning for C corporations > tcp-6 tcp-4 > C corporation|21%|dividend|accumulated|asset purchase
Planning for S corporations > tcp-6 tcp-5 > S corporation|built-in|S status|S election
Planning for partnerships > tcp-6 tcp-5 > partnership|754|special alloc
#4
= Property
Nontaxable exchanges > tcp-7 > like-kind|1031|conver|exchange|1033|defer
Gains, losses and netting > tcp-7 > 1231|1245|1250|capital|recapture|gain|netting
Related parties, installments and imputed interest > tcp-7 > related|267|installment|imputed|brother|sister|family
`);
}
