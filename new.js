/* G(category, subcategory, shared steps, my take, capital split [item,percent], rows)
   row: name|capital|profit per working day|pitch|first step|pro|con
   pay rows (PAY): name|capital|beginner ₱k per month|experienced ₱k per month|pitch|first step|pro|con
   farm rows (FARM): name|capital|profit per working day|cycle|pitch|first step|pro|con */
window.NEW=[];
const G=(t,c,sub,steps,take,split,rows)=>rows.trim().split("\n").forEach(l=>{const f=l.split("|");const o={c,sub,steps,take,split};
 if(t=="pay"){const[n,k,lo,hi,p,first,pro,con]=f;Object.assign(o,{n,k:+k,d:Math.round(lo*1000/26),pay:[+lo,+hi],p,first,pro,con})}
 else if(t=="farm"){const[n,k,d,cycle,p,first,pro,con]=f;Object.assign(o,{n,k:+k,d:+d,cycle,p,first,pro,con})}
 else{const[n,k,d,p,first,pro,con]=f;Object.assign(o,{n,k:+k,d:+d,p,first,pro,con})}
 NEW.push(o)});

const VS=["Make a one-page resume and 2 work samples for this role","Apply to 5 jobs a day on reputable job sites; never pay to get hired","Take a paid trial and agree on hours, pay date and tools in writing","Ask for a raise or add a second client after 3 to 6 good months"];
const VK=[["Headset and webcam",45],["Internet and backup data",35],["Training and tools",20]];
G("pay","Virtual assistant","Admin and executive",VS,"The easiest doorway. Start here, then move to a specialty within a year because specialists are paid more.",VK,`
General admin VA|3000|22|40|Email, files, research and scheduling.|Practise Google Workspace daily|Lowest barrier to entry|Many applicants, so pay starts low
Executive assistant VA|3500|30|80|Manage a founder's calendar, inbox and follow-ups.|Practise calendar, travel and meeting-notes tasks|Well paid once trusted|Often needs US or AU hours
Data entry VA|2000|16|24|Encode and clean records.|Measure and improve your typing speed|Simple to learn|Low pay, easy to automate
Inbox and calendar manager|2500|22|40|Sort mail and book meetings.|Learn filters, labels and booking links|Clear daily routine|Handles private information
Travel and booking VA|2500|22|38|Arrange flights, hotels and itineraries.|Build a sample 3-day itinerary|Interesting varied work|Urgent changes at odd hours
Project coordinator VA|3000|30|65|Track tasks and deadlines for a remote team.|Learn Trello, Asana or ClickUp|Path to project manager|You chase people all day`);
G("pay","Virtual assistant","Finance and accounting",["Refresh basic accounting and get a certificate in the software","Build a sample set of books with made-up figures","Apply to accounting firms and small businesses; sign a confidentiality agreement","Specialise in one country's rules and raise your rate"],"Good if you studied accounting. Fewer applicants and longer-term clients than general VA work.",VK,`
Bookkeeping VA|5000|28|60|Record transactions and reconcile banks.|Study Xero or QuickBooks|Steady monthly clients|Mistakes are costly
Accounting assistant VA|5000|30|65|Month-end close support and reports.|Practise journal entries and reconciliations|Suits accounting graduates|Busy peaks at month end
Payroll VA|4500|28|55|Compute pay and prepare payslips.|Learn the client's payroll tool and rules|Recurring every cutoff|No room for late work
Accounts payable and receivable VA|4000|26|50|Bills, invoices and collections.|Practise invoicing and aging reports|Easy to show results|Chasing late payers
Tax preparation support VA|6000|28|60|Organise documents for licensed preparers.|Learn the client country's forms|High value in tax season|Seasonal; you cannot sign returns`);
G("pay","Virtual assistant","Marketing",VS,"Pick one channel and show before-and-after numbers. Results get you raises.",VK,`
Social media VA|3000|24|55|Schedule posts and reply to followers.|Make a 30-day content calendar sample|Creative work|Clients expect fast growth
SEO assistant|3500|26|60|Keyword research and page updates.|Audit one local website as a sample|Skill grows in value|Results take months
Email marketing VA|3500|28|65|Build newsletters and automations.|Learn Klaviyo or Mailchimp|Tied directly to sales|Needs writing and data skills
Paid ads assistant|4000|30|75|Set up and monitor ads.|Study the official Meta and Google courses|Strong pay ceiling|You handle real ad money
Pinterest manager|2500|22|45|Pins and boards that drive traffic.|Design 20 sample pins|Less crowded|Smaller demand
Community manager|2500|25|50|Moderate groups and run events.|Volunteer to moderate an active group|People-centred|Evenings and weekends`);
G("pay","Virtual assistant","E-commerce",VS,"Online shops need help every day. Learn one platform deeply.",VK,`
Amazon VA|4000|28|65|Listings, inventory and research.|Study Seller Central basics|High demand|Strict platform rules
Shopify store VA|3500|26|55|Products, orders and apps.|Build a demo store|Transferable to dev work|Many small tasks
TikTok Shop and live assistant|3000|22|45|Listings, live support and affiliates.|List 10 items on a test shop|Fast-growing|Rules change often
Product listing specialist|2500|20|35|Write titles, photos and descriptions.|Make 5 sample listings|Easy to learn|Repetitive
Order and returns support VA|2500|20|35|Track parcels and solve complaints.|Write reply templates|Entry friendly|Upset customers`);
G("pay","Virtual assistant","Industry specialist",["Learn the industry's words, tools and privacy rules","Make a sample workflow for that industry","Apply to agencies and businesses in that field; sign confidentiality terms","Become the go-to person for one process and raise your rate"],"A background in the field, such as nursing or law, is your advantage here.",VK,`
Real estate VA|3000|26|55|Listings, leads and follow-ups.|Learn a property CRM|Many openings|Commission clients can be unstable
Medical VA|5000|30|60|Scheduling, records and insurance checks.|Study medical terms and HIPAA basics|Nurses earn a premium|Sensitive data, night shifts
Legal assistant VA|5000|30|65|Documents, intake and deadlines.|Learn legal filing basics|Professional long-term work|Very detail heavy
Dental office VA|3500|26|50|Recalls, billing and insurance.|Learn dental codes|Niche with less competition|Phone heavy
Recruitment VA|3000|26|55|Source and screen applicants.|Practise searching on LinkedIn|Path to recruiter|Targets
Insurance VA|3500|28|55|Quotes, claims and renewals.|Learn policy terms|Stable industry|Procedural work`);
G("pay","Virtual assistant","Customer and sales",VS,"Good for confident speakers. Commission can lift pay well above base.",VK,`
Customer support VA|3000|22|40|Email, chat and phone support.|Record a friendly mock call|Plenty of jobs|Shifting schedules
Chat support agent|2000|18|30|Answer live chats.|Practise writing quick clear replies|No voice calls|Several chats at once
Appointment setter|2500|22|60|Book qualified sales calls.|Write and rehearse a call script|Commission upside|Daily rejection
Cold caller|2500|22|55|Call prospects for leads.|Practise with a friend and record|Fast to get hired|Stressful
Lead generation VA|3000|22|50|Build prospect lists.|Make a sample list of 50 public business leads|Quiet solo work|Follow data privacy rules`);
G("pay","Virtual assistant","Tech support",VS,"Highest ceiling among VA roles if you enjoy tools.",VK,`
CRM and GoHighLevel VA|5000|35|90|Funnels, pipelines and automations.|Finish the platform's training|In demand with agencies|Keeps changing
WordPress VA|4000|28|60|Update and fix websites.|Build a practice site|Leads to web design|Urgent breakages
IT helpdesk VA|4000|28|60|Remote user support.|Study networking basics|Clear career ladder|Night shifts common
QA tester|3000|28|65|Find bugs before users do.|Write 10 sample bug reports|No heavy coding to start|Repetitive testing`);

const FS=["Build a portfolio of 3 finished samples","Post your offer with a fixed price and delivery time","Deliver the first paid job early and ask for a review","Turn good clients into monthly retainers and raise rates"];
const FK=[["Computer upgrade or accessories",55],["Software",25],["Internet and learning",20]];
G("pay","Freelance skills","Video and photo",FS,"Short-form video is the quickest to sell. Show your work, not certificates.",FK,`
Long-form video editor|12000|28|70|YouTube and podcast videos.|Edit a 10-minute sample|Repeat weekly work|Long render times
Short-form video editor|8000|25|65|Reels, TikTok and Shorts.|Edit 5 short clips|Huge demand|Trends change fast
Motion graphics artist|15000|30|90|Animated titles and ads.|Learn After Effects or a free tool|Fewer competitors|Steeper learning
Photo retoucher|8000|20|45|Product and portrait cleanup.|Retouch 10 before-and-after images|Flexible hours|AI tools push prices down
Thumbnail designer|5000|18|50|Click-worthy video covers.|Redesign 10 thumbnails|Fast jobs|Small price per piece
3D modeller and renderer|20000|30|90|Product and interior renders.|Learn Blender|Premium skill|Needs a strong computer`);
G("pay","Freelance skills","Design",FS,"A clear style and fast turnaround beat low prices.",FK,`
Brand and logo designer|6000|22|60|Logos and brand kits.|Make 3 sample brand kits|Creative and portable|Endless revisions
Social graphics designer|3000|20|40|Posts and banners.|Make a 9-post grid|Easy start|Crowded market
UI and UX designer|8000|35|120|App and website screens.|Design one full app case study in Figma|High pay|Needs research skills
Presentation designer|3000|22|55|Pitch decks and reports.|Redesign a dull deck|Business clients pay well|Tight deadlines
Print and tarpaulin layout|5000|18|30|Local printing jobs.|Partner with a print shop|Local walk-in demand|Low margins
CAD drafter|15000|25|65|Floor plans and technical drawings.|Practise AutoCAD on a sample house|Suits engineering students|Precision required`);
G("pay","Freelance skills","Writing and language",FS,"Writing that sells pays more than writing that fills space.",FK,`
Copywriter|2000|25|80|Ads, pages and emails.|Write 3 sales page samples|Very high ceiling|Judged by results
SEO content writer|2000|20|45|Search-friendly articles.|Write 3 articles in one topic|Steady volume|AI competition
Ghostwriter|2000|25|70|Posts and books under another name.|Write sample posts in two voices|Recurring clients|No public credit
Translator|2000|20|50|English, Filipino and other languages.|Translate 3 sample documents|Rare language pairs pay well|Uneven volume
Proofreader and editor|1500|18|40|Fix grammar and clarity.|Edit a sample chapter|Low capital|Slow if rates are per page
Resume and LinkedIn writer|1500|18|40|Help job seekers stand out.|Rewrite 3 friends' resumes|Local and overseas demand|Mostly one-time clients`);
G("pay","Freelance skills","Software development",["Learn one stack and finish 3 real projects","Publish code and live demos","Start with small fixed-price jobs and a written scope with deposit","Offer monthly maintenance and move to bigger systems"],"The best long-term pay on this list, after 6 to 18 months of real study.",FK,`
Front-end developer|15000|35|100|Website interfaces.|Learn HTML, CSS, JavaScript and React|Visible portfolio|Junior market is competitive
Back-end developer|15000|40|120|Servers, APIs and databases.|Build a REST API with a database|High pay|Harder to show off
Full-stack developer|20000|45|150|Complete web apps.|Build one app end to end|Most flexible|Much to learn
Mobile app developer|25000|45|140|Android and iOS apps.|Ship one app with Flutter or React Native|Strong demand|Store rules and devices
WordPress and Shopify developer|8000|28|70|Shops and business sites.|Customise a demo theme|Quickest dev income|Price competition
Automation specialist|6000|35|110|Connect apps with n8n, Make or Zapier.|Automate one real business chore|Clear savings for clients|Tools change
Game developer|20000|30|100|Games and interactive work.|Finish one small original game|Fun work|Unstable income`);
G("pay","Freelance skills","Data and AI",FS,"Pair AI tools with judgment. Clients pay for checked, usable results.",FK,`
Data analyst|10000|35|100|Turn data into decisions.|Learn SQL and spreadsheets|Valued in every industry|Needs statistics
Dashboard builder|8000|35|95|Power BI and Looker reports.|Build 2 sample dashboards|Easy to demonstrate|Messy client data
Spreadsheet specialist|3000|22|55|Formulas and templates.|Make an inventory tracker|Low capital|Small projects
AI content specialist|5000|25|60|Produce and check AI-assisted work.|Make a sample campaign and fact-check it|New demand|Fast-changing, quality matters
Data annotator|2000|14|28|Label data for AI.|Apply only to known platforms|Easy entry|Low and irregular pay`);
G("pay","Freelance skills","Audio and coaching",FS,"Your voice and knowledge are the product. Record samples first.",FK,`
Voice-over artist|8000|22|70|Ads and explainer narration.|Record a 1-minute demo reel|High rate per job|Irregular bookings
Podcast editor|6000|20|50|Clean audio and show notes.|Edit a sample episode|Weekly repeat work|Small niche
Music and jingle producer|20000|18|60|Original background music.|Make 5 original tracks|Licensing can repeat|Hard to break in
Online coach or mentor|3000|20|80|Teach a skill you have mastered.|Run one free class|Builds reputation|Needs proof of expertise`);

const VG=["Test the soil and water, and confirm buyers before planting","Prepare beds or containers with compost and drainage","Water, weed and check for pests daily; record costs","Harvest in the morning, sell the same day, then replant"];
const FV=[["Seeds or seedlings",20],["Soil, compost and fertiliser",35],["Tools, water and fencing",45]];
G("farm","Farming","Vegetables",VG,"Plant in batches every 1 to 2 weeks so there is always something to sell. Income comes at harvest, not daily.",FV,`
Pechay|2000|200|30–45 days|Fast leafy crop.|Sow a small first bed|Quick return|Low price at glut
Kangkong|1500|180|25–35 days|Cut and regrow greens.|Prepare a moist bed|Very easy|Cheap per bundle
Lettuce (hydroponic)|8000|350|35–45 days|Premium salad greens.|Set up one net-pot system|Good price|Sensitive to heat
Tomato|6000|300|70–90 days|Kitchen staple.|Choose a heat-tolerant variety|High demand|Pests and price swings
Eggplant|5000|280|80–100 days|Long harvest period.|Raise seedlings first|Months of picking|Fruit borers
Chili (siling labuyo)|4000|300|90–120 days|Small space, high price at times.|Start seeds in trays|Can dry or bottle|Slow start
Ampalaya|6000|350|60–75 days|Trellised climber.|Build a sturdy trellis|Strong market|Needs care
Okra|3000|220|55–65 days|Hardy vegetable.|Sow directly|Tough plant|Modest price
Sitaw|3500|240|55–70 days|String beans.|Set up poles|Frequent harvest|Aphids
Spring onion|2500|220|45–60 days|Regrows from bulbs.|Plant sets in loose soil|Always used|Rot in heavy rain
Microgreens|5000|350|10–14 days|Tiny greens for cafes.|Get one tray rack|Fastest cycle|Few buyers, find them first
Ginger|6000|250|8–10 months|Sack-grown spice.|Source clean rhizomes|Stores well|Long wait`);
G("farm","Farming","Fruit and field crops",VG,"These need patience and space. Intercrop fast vegetables while you wait.",FV,`
Calamansi|8000|250|1–2 years to fruit|Citrus sold all year.|Buy grafted seedlings|Bears for years|Long wait
Papaya|7000|280|8–10 months|Ripe and green fruit.|Plant in raised mounds|Two markets|Virus risk
Banana (saba)|10000|300|12–15 months|Food and chips supply.|Get healthy suckers|Low maintenance|Typhoon damage
Dragon fruit|40000|500|1–1.5 years|Premium fruit on posts.|Build concrete posts|High price|High setup
Sweet potato (kamote)|4000|220|3–4 months|Tubers and tops.|Plant vine cuttings|Very hardy|Low price
Sweet corn|12000|350|70–80 days|Boiled corn supply.|Prepare a sunny plot|Quick field crop|Needs land
Cassava|5000|180|9–12 months|For kakanin and feed.|Find a buyer first|Drought tolerant|Slow and cheap`);
G("farm","Farming","Poultry",["Check barangay and zoning rules before buying birds","Build a dry, ventilated, predator-proof house","Buy healthy stock from a known hatchery; follow a vaccine plan","Record feed, deaths and sales; clean between batches"],"Feed is the biggest cost. Line up buyers before each batch, and ask your municipal agriculture office about disease rules.",[["Housing and equipment",40],["Chicks or birds",20],["Feed and vaccines",40]],`
Broiler chickens|20000|500|30–40 days|Meat birds by batch.|Start with 50 chicks|Fast turnover|Thin margin, disease
Free-range native chicken|15000|350|4–5 months|Premium native meat.|Secure a fenced range|Sells higher|Slow growth
Quail eggs|10000|300|6–8 weeks to lay|Small birds, small space.|Get 100 ready layers|Space saving|Market size
Ducks and salted eggs|18000|400|5–6 months to lay|Itlog na maalat.|Arrange water and shade|Adds value|Smell and space
Turkey raising|25000|350|6–8 months|Holiday birds.|Take Christmas reservations|High price each|Seasonal`);
G("farm","Farming","Livestock and bees",["Check permits, neighbours and disease alerts first","Prepare the housing and a feed source","Start with a few healthy animals and see a vet","Record growth and costs; arrange the buyer before harvest"],"Higher money and higher risk. One disease outbreak can take a whole batch, so start very small.",[["Housing",30],["Stock",40],["Feed, vet and supplies",30]],`
Hog fattening|40000|600|4–5 months|Raise piglets to market weight.|Check for African swine fever alerts|Strong demand|Disease can wipe out stock
Piglet breeding|50000|600|About 4 months per litter|Sell weaners.|Learn breeding care first|Recurring litters|Skill and ASF risk
Goat raising|30000|350|6–12 months|Meat and breeding stock.|Secure forage|Cheap to feed|Slow cash
Rabbit raising|8000|200|3–4 months|Pets and meat.|Start with one trio|Breeds fast|Small market
Stingless beekeeping|12000|200|6–12 months|Honey and pollination.|Learn from a local beekeeper|Little daily work|Small early harvest`);
G("farm","Farming","Fish and aquatics",["Confirm water supply and local permits","Prepare the tank or pond and condition the water","Stock healthy fingerlings and feed on schedule","Check water quality; pre-sell before harvest"],"Water quality is everything. A small tank is a cheap way to learn.",[["Tank or pond",50],["Fingerlings",15],["Feed, pump and supplies",35]],`
Tilapia tank|20000|400|4–6 months|Backyard fish.|Set up one lined tank|Steady buyers|Power and water cost
Hito (catfish)|15000|350|3–4 months|Hardy fast fish.|Grade fingerlings by size|Tolerant|Cannibalism if ungraded
Crayfish|25000|350|6–8 months|Premium crustacean.|Start a breeding tank|High price|Slow and niche
Bangus pond partnership|100000|900|4–6 months|Share a fishpond cycle.|Visit the pond and put terms in writing|Larger volume|Floods and partner risk`);

const FD=["Cost one serving and set a price that covers ingredients, gas and packaging","Test with 10 people and adjust","Sell at a busy time and place; keep food covered and clean","Track leftovers daily and keep only what sells"];
G("x","Food","Carts and stalls",FD,"Location decides most of it. Watch the foot traffic for two days before renting.",[["Equipment",50],["Stall or cart",25],["First ingredients",25]],`
Pares and mami|20000|900|Beef bowls for late eaters.|Perfect the broth|Loved and filling|Long cooking
Lugaw and goto|6000|600|Warm porridge.|Set toppings and prices|Cheap to make|Small ticket
Burger stand|18000|800|Grilled burgers.|Source buns and patties|Easy to run|Many competitors
Shawarma|30000|1100|Wraps and rice.|Get a grill and supplier|Good margin|Higher setup
Flavored fries|8000|700|Snack near schools.|Buy a fryer and powders|Simple|Oil cost
Takoyaki|7000|600|Japanese-style balls.|Practise with the pan|Fun to watch|Slow per batch
Waffles and hotdogs|7000|600|Quick merienda.|Get a waffle maker|Fast|Low price
Barbecue and inihaw|8000|800|Evening grill.|Marinate a sample batch|Strong evening sales|Smoke complaints
Coffee cart|45000|1200|Brewed and iced coffee.|Train on brewing|Repeat customers|Equipment cost
Buko juice|6000|500|Fresh coconut drink.|Find a coconut supplier|Healthy image|Weather dependent
Halo-halo (summer)|10000|900|Shaved ice dessert.|Prepare ingredients list|Big summer sales|Seasonal`);
G("x","Food","Made to order",FD,"Pre-orders with down payment remove most waste.",[["Equipment",45],["Ingredients",40],["Packaging",15]],`
Sandwiches and baon boxes|5000|500|For students and offices.|Offer 3 options|Predictable orders|Early mornings
Donuts|8000|600|Boxed donuts.|Test dough texture|Great for gifts|Stale quickly
Home pizza|18000|800|Delivered pizza.|Get an oven|High ticket|Oven limits volume
Frozen lumpia and siomai|6000|550|Ready-to-fry packs.|Test freezing|Long shelf when frozen|Labour heavy
Salads and healthy bowls|8000|550|For health-minded buyers.|Plan 3 bowls|Less competition|Perishable`);

const SV=["Practise until the result is consistent; get training or a licence where required","Set package prices and a booking deposit","Do 3 jobs for neighbours and collect photos and reviews","Keep a client list and remind them when service is due"];
const SK=[["Training",30],["Tools",50],["Supplies and promotion",20]];
G("x","Services","Home repair and trades",SV,"Trades with a TESDA certificate earn trust and higher rates.",SK,`
Appliance repair|15000|900|Fans, washers and more.|Take a TESDA course|Always needed|Parts sourcing
Computer and laptop repair|12000|900|Fix and upgrade.|Build a tool kit|Good margin|Data responsibility
Plumbing|10000|900|Leaks and fittings.|Learn under a plumber|Urgent jobs pay|Messy
Electrical work|12000|1000|Wiring and repairs.|Get certified|High demand|Dangerous without training
House painting|8000|900|Interior and exterior.|Price per square metre|Simple to start|Physical
Carpentry|20000|900|Repairs and built-ins.|Get core tools|Varied work|Heavy tools
Welding and grills|30000|1100|Gates and grills.|Train and get safety gear|Good ticket|Fire and eye hazards
Car aircon and auto electrical|30000|1200|Vehicle repairs.|Apprentice first|Specialised|Equipment cost
Gardening and lawn care|8000|600|Trim and maintain.|Offer monthly plans|Repeat|Weather`);
G("x","Services","Beauty and personal",SV,"Hygiene and before-and-after photos sell this work.",SK,`
Makeup artist|20000|1100|Events and weddings.|Practise 3 looks|High ticket|Weekends only
Hair rebond and colour|12000|900|Home salon services.|Take a course|Good margin|Chemical care needed
Eyelash and brow service|8000|800|Extensions and shaping.|Train on hygiene|Repeat every few weeks|Eye safety
Shoe cleaning and restoration|5000|500|Sneaker care.|Do before-and-after posts|Low cost|Risk of damage
Sofa and mattress cleaning|18000|1100|Deep upholstery cleaning.|Buy an extractor|Few competitors|Heavy machine
Event host|3000|800|Emcee parties.|Record a hosting reel|Almost no capital|Irregular`);
G("x","Services","Care and help",SV,"Trust is the product. Get IDs, references and clear terms.",SK,`
Babysitting|1500|500|Child care by the day.|Learn first aid|Little capital|Big responsibility
Elderly companion|3000|700|Company and errands.|Take caregiving training|Growing need|Emotionally demanding
Pet sitting and dog walking|1500|400|Care while owners travel.|Meet the pet first|Enjoyable|Bites and escapes
Private or designated driver|3000|900|Drive clients' cars.|Keep a professional licence|No vehicle needed|Long hours
Document processing assistant|2000|600|Queue and file for clients with authorisation.|List requirements per agency|Low capital|Never offer to bribe or fake papers`);

const RT=["List what buyers near you pay now","Buy a small first batch from 2 suppliers","Mark every price and record each sale","Restock what sells weekly; clear slow items"];
G("x","Retail","Market and stall",RT,"Profit comes from turnover. Fresh goods need daily discipline.",[["First stock",70],["Display and scale",20],["Transport and bags",10]],`
Ice tube dealer|20000|600|Supply stores and vendors.|Find an ice plant|Daily demand|Melts
Egg dealer|15000|500|Trays to stores.|Partner with a farm|Fast moving|Breakage
Vegetable stall|8000|600|Daily greens.|Visit the wholesale market early|Daily buyers|Spoilage
Fruit stand|10000|700|Seasonal fruit.|Buy what is in season|Good margin|Spoilage
Meat retail|40000|1100|Fresh cuts.|Secure permit and chiller|High sales|Strict hygiene
Used books|5000|250|Secondhand reading.|Collect and sort|Never spoils|Slow sales
Phone accessories|8000|600|Cases and chargers.|Stock popular models|Small and light|Defective items
Flower shop|20000|800|Bouquets.|Learn arranging|High event margin|Perishable
Kitchenware and plasticware|15000|500|Household goods.|Buy from wholesalers|No spoilage|Bulky
Baby items|20000|600|Essentials for parents.|Stock verified brands|Repeat buying|Safety standards`);

G("x","Digital products","Make once, sell many",["Find what people already search for","Make one small original product","Publish it with clear previews on a known marketplace","Promote weekly and improve using feedback"],"Cheap to start and slow to earn. Treat it as a sideline until sales prove it.",[["Software",40],["Samples and tools",30],["Internet and promotion",30]],`
Canva templates|2000|250|Editable designs.|Make a 10-piece set|Sells while you sleep|Crowded
Print-on-demand designs|3000|250|Shirts and mugs without stock.|Upload 20 original designs|No inventory|Small cut
E-books and guides|2000|200|Know-how in PDF.|Write a focused short guide|No unit cost|Needs an audience
Online course|8000|350|Recorded lessons.|Test with a live class|High price|Much preparation
Stock photos and video|15000|150|License your shots.|Shoot 100 useful images|Passive over time|Very slow
Notion and spreadsheet templates|1000|200|Planners and trackers.|Build one you use|Almost free|Easily copied
Craft and sewing patterns|2000|200|Downloadable patterns.|Draft and test one|Niche loyal buyers|Small market
Small subscription app|10000|300|A simple paid tool.|Interview 10 users before coding|Recurring income|Needs support
Live streaming|10000|200|Entertain or teach live.|Keep a fixed schedule|Community|Income uncertain`);
G("x","Rentals and property","Earn from what you own",["Confirm you own it or have written permission","Set rates, deposit and damage terms","Check renter ID and photograph condition","Keep a booking calendar and maintain the item"],"Great if you already own the asset. Buying one just to rent pays back slowly.",[["The item or repairs",80],["Deposits, locks and papers",20]],`
Room or bedspace rental|30000|400|Rent to students or workers.|Fix safety and water first|Steady monthly|Tenant issues
Boarding house|300000|1800|Several rooms.|Check permits and fire safety|Long-term income|Very large capital
Parking space rental|5000|200|Rent an empty lot.|Mark and secure slots|Little work|Liability
Camera rental|40000|600|Gear by the day.|Write a damage agreement|Good rate|Theft risk
Projector and screen rental|20000|500|For events and classes.|Test before each release|Easy upkeep|Occasional bookings
Gown and costume rental|20000|500|Debuts and school events.|Collect clean pieces|Repeat earnings|Cleaning and damage
Power tool rental|30000|500|For small builders.|Start with 3 tools|Useful locally|Wear and theft
E-bike rental|60000|700|Daily or weekly hire.|Check local road rules|Daily income|Damage and safety`);
