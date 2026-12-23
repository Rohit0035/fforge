
const solutionContent = [
  // LEAD GENERATION & DEMAND GENERATION
  {
    slug: "b2b-lead-generation",
    title: "B2B Lead Generation",
    hero: "Attract the Right Businesses. Generate Better B2B Leads.",
    description: "Reach relevant companies and decision-makers through targeted campaigns, audience research and conversion-focused lead generation strategies.",
    overview: "Build a predictable B2B lead generation engine",
    overviewText: "B2B lead generation requires more than collecting contact details. We combine ideal customer profiling, targeted outreach, digital campaigns and conversion optimisation to attract businesses that match your offering.",
    highlight: "Connect your business with relevant decision-makers and create more opportunities for sales conversations.",
    points: ["Ideal customer profiling", "Decision-maker targeting", "Qualified business enquiries"],
    outcomes: ["Reach relevant business audiences", "Improve lead relevance and quality", "Create consistent sales opportunities"],
    capabilities: ["ICP and buyer persona research", "Multi-channel B2B campaigns", "Lead capture and qualification"],
    faq: "How can B2B lead generation improve our sales pipeline?"
  },
  {
    slug: "qualified-lead-generation",
    title: "Qualified Lead Generation",
    hero: "Focus on Qualified Leads. Make Every Opportunity Count.",
    description: "Attract and identify prospects who match your target audience, demonstrate genuine interest and have the potential to become customers.",
    overview: "Prioritise prospects with real buying potential",
    overviewText: "Generating a high volume of leads does not guarantee business growth. Our qualified lead generation approach uses audience criteria, engagement signals and qualification frameworks to help your sales team focus on relevant prospects.",
    highlight: "Shift your focus from lead volume to meaningful, sales-ready opportunities.",
    points: ["Lead qualification criteria", "Intent-based targeting", "Sales-ready prospects"],
    outcomes: ["Reduce irrelevant enquiries", "Improve sales team productivity", "Increase opportunity quality"],
    capabilities: ["Qualification framework development", "Prospect intent assessment", "Lead validation and segmentation"],
    faq: "What makes a lead qualified for a business?"
  },
  {
    slug: "inbound-lead-generation",
    title: "Inbound Lead Generation",
    hero: "Turn Valuable Content and Traffic into Business Enquiries.",
    description: "Attract potential customers through search visibility, helpful content, landing pages and conversion-focused inbound marketing experiences.",
    overview: "Build an inbound engine that attracts interested prospects",
    overviewText: "Inbound lead generation helps your business become discoverable when potential customers are researching solutions. We align SEO, content, landing pages and conversion journeys to turn relevant visitors into enquiries.",
    highlight: "Create meaningful customer journeys that bring interested prospects to your business.",
    points: ["Search-driven discovery", "Helpful content experiences", "Conversion-focused landing pages"],
    outcomes: ["Attract relevant organic traffic", "Generate consistent inbound enquiries", "Build long-term audience trust"],
    capabilities: ["SEO and content strategy", "Landing page optimisation", "Inbound conversion tracking"],
    faq: "Which channels are effective for inbound lead generation?"
  },
  {
    slug: "outbound-lead-generation",
    title: "Outbound Lead Generation",
    hero: "Reach Your Ideal Customers with Targeted Outbound Campaigns.",
    description: "Connect with relevant prospects through researched account lists, personalised outreach and structured multichannel engagement campaigns.",
    overview: "Create proactive opportunities with targeted outreach",
    overviewText: "Outbound lead generation gives your business a proactive way to connect with potential customers. We combine account research, contact intelligence, messaging and campaign execution to create relevant conversations.",
    highlight: "Reach the right people with relevant messages at the right stage of their buying journey.",
    points: ["Target account research", "Personalised outreach", "Multichannel prospect engagement"],
    outcomes: ["Expand your addressable audience", "Create more sales conversations", "Improve outreach relevance"],
    capabilities: ["Prospect list development", "Email and professional network outreach", "Campaign performance analysis"],
    faq: "How do you build an effective outbound lead generation campaign?"
  },
  {
    slug: "lead-qualification",
    title: "Lead Qualification",
    hero: "Identify the Prospects Most Likely to Become Customers.",
    description: "Evaluate leads using business fit, needs, engagement and buying readiness to help sales teams prioritise valuable opportunities.",
    overview: "Bring structure and consistency to lead qualification",
    overviewText: "A consistent qualification process helps marketing and sales teams understand which prospects deserve immediate attention. We establish qualification criteria and workflows that make lead evaluation more structured and actionable.",
    highlight: "Help your sales team spend more time with prospects who fit your business.",
    points: ["Structured qualification criteria", "Buying readiness assessment", "Marketing and sales alignment"],
    outcomes: ["Improve lead handover quality", "Prioritise valuable prospects", "Reduce wasted sales effort"],
    capabilities: ["Qualification framework setup", "Lead data enrichment", "Sales handoff workflow design"],
    faq: "What criteria should businesses use to qualify leads?"
  },
  {
    slug: "lead-scoring",
    title: "Lead Scoring",
    hero: "Prioritise High-Intent Leads with Smarter Scoring.",
    description: "Use prospect attributes and engagement behaviour to create a structured scoring model that helps identify leads ready for sales engagement.",
    overview: "Make lead prioritisation more data-driven",
    overviewText: "Lead scoring helps businesses rank prospects based on how closely they match the ideal customer profile and how they interact with your brand. We design scoring models that support consistent prioritisation and timely follow-up.",
    highlight: "Turn prospect data and engagement signals into clearer sales priorities.",
    points: ["Fit-based scoring", "Engagement signals", "Automated lead prioritisation"],
    outcomes: ["Identify high-priority leads", "Improve follow-up timing", "Align marketing and sales teams"],
    capabilities: ["Scoring model development", "Behavioural tracking setup", "CRM scoring automation"],
    faq: "How does lead scoring help sales and marketing teams?"
  },
  {
    slug: "b2b-demand-generation",
    title: "B2B Demand Generation",
    hero: "Build Market Demand and Create More B2B Opportunities.",
    description: "Increase awareness, educate target accounts and create buying interest through integrated B2B demand generation campaigns.",
    overview: "Create demand across your target business market",
    overviewText: "B2B demand generation combines brand awareness, audience education and targeted engagement to build interest before prospects are ready to buy. We connect content, campaigns and measurement into a coordinated growth strategy.",
    highlight: "Build awareness and buying interest that supports a healthier revenue pipeline.",
    points: ["Target market awareness", "Audience education", "Integrated demand campaigns"],
    outcomes: ["Increase brand consideration", "Develop stronger buying interest", "Support long-term pipeline growth"],
    capabilities: ["Demand strategy and planning", "Content-led campaigns", "Account and audience engagement"],
    faq: "How is B2B demand generation different from lead generation?"
  },
  {
    slug: "saas-demand-generation",
    title: "SaaS Demand Generation",
    hero: "Generate Product Interest and Grow Your SaaS Pipeline.",
    description: "Build demand for your software through audience-focused campaigns, product education, trial acquisition and measurable marketing programmes.",
    overview: "Create predictable demand for your SaaS product",
    overviewText: "SaaS growth depends on reaching the right users, communicating product value and supporting buying decisions. We develop demand programmes around product positioning, audience segments, trials and subscription growth.",
    highlight: "Connect product awareness with qualified trials, demos and subscription opportunities.",
    points: ["SaaS audience targeting", "Trial and demo acquisition", "Product-led campaign strategy"],
    outcomes: ["Increase product awareness", "Generate relevant demo requests", "Support subscription growth"],
    capabilities: ["SaaS positioning and messaging", "Trial and demo campaigns", "Funnel and conversion optimisation"],
    faq: "Which demand generation strategies work for SaaS companies?"
  },
  {
    slug: "enterprise-demand-generation",
    title: "Enterprise Demand Generation",
    hero: "Engage Enterprise Accounts and Build High-Value Demand.",
    description: "Reach complex buying groups through account-focused campaigns, industry-specific messaging and coordinated enterprise marketing programmes.",
    overview: "Build demand across complex enterprise buying journeys",
    overviewText: "Enterprise demand generation requires coordinated engagement across multiple stakeholders and longer decision cycles. We align account research, tailored content and campaign orchestration to support strategic opportunities.",
    highlight: "Create relevant engagement with the organisations and buying groups that matter most.",
    points: ["Enterprise account targeting", "Buying group engagement", "Strategic campaign orchestration"],
    outcomes: ["Improve target account engagement", "Support complex buying decisions", "Build strategic pipeline opportunities"],
    capabilities: ["Enterprise account segmentation", "Personalised campaign development", "Buying committee engagement"],
    faq: "What makes enterprise demand generation different?"
  },
  {
    slug: "pipeline-generation",
    title: "Pipeline Generation",
    hero: "Turn Marketing Engagement into Measurable Sales Pipeline.",
    description: "Create and accelerate sales opportunities with connected demand programmes, prospect engagement and revenue-focused campaign execution.",
    overview: "Connect marketing activities with pipeline outcomes",
    overviewText: "Pipeline generation focuses on creating qualified opportunities that can progress through your sales process. We align targeting, lead management, sales engagement and campaign measurement to support revenue growth.",
    highlight: "Move beyond activity metrics and focus on opportunities that contribute to revenue.",
    points: ["Opportunity-focused campaigns", "Sales and marketing alignment", "Pipeline performance tracking"],
    outcomes: ["Increase qualified opportunities", "Improve pipeline visibility", "Strengthen revenue contribution"],
    capabilities: ["Pipeline strategy", "Lead-to-opportunity workflows", "Campaign attribution and reporting"],
    faq: "How can marketing contribute directly to pipeline generation?"
  },
  {
    slug: "demand-capture",
    title: "Demand Capture",
    hero: "Capture Existing Buying Interest and Convert It into Action.",
    description: "Identify active demand and connect high-intent audiences with relevant offers, search campaigns and conversion experiences.",
    overview: "Convert existing market interest into opportunities",
    overviewText: "Demand capture focuses on reaching prospects who are already researching or evaluating solutions. We use intent signals, search visibility, targeted campaigns and conversion optimisation to make it easier for buyers to take the next step.",
    highlight: "Be visible and relevant when potential customers are actively looking for solutions.",
    points: ["High-intent audience targeting", "Search and conversion campaigns", "Buying signal activation"],
    outcomes: ["Capture active buying interest", "Improve conversion opportunities", "Reduce missed demand"],
    capabilities: ["Intent and keyword research", "Paid search and retargeting", "Conversion path optimisation"],
    faq: "What is demand capture in digital marketing?"
  },
  {
    slug: "lead-nurturing",
    title: "Lead Nurturing",
    hero: "Build Relationships and Move Prospects Closer to a Decision.",
    description: "Develop relevant communication journeys that educate prospects, maintain engagement and support their progress towards purchase.",
    overview: "Turn early interest into stronger buying relationships",
    overviewText: "Not every prospect is ready to purchase immediately. Lead nurturing uses relevant content, timely communication and behaviour-based journeys to maintain interest and help prospects make informed decisions.",
    highlight: "Deliver the right information as prospects move through their buying journey.",
    points: ["Personalised nurture journeys", "Relevant educational content", "Automated follow-up"],
    outcomes: ["Maintain prospect engagement", "Improve lead readiness", "Support sales conversion"],
    capabilities: ["Nurture journey mapping", "Email automation", "Engagement and lifecycle tracking"],
    faq: "How does lead nurturing improve conversion rates?"
  },

  // MARKETING & DIGITAL TRANSFORMATION
  {
    slug: "marketing-transformation",
    title: "Marketing Transformation",
    hero: "Transform Your Marketing into a Connected Growth Engine.",
    description: "Modernise marketing strategy, processes, technology and measurement to create more efficient and accountable growth operations.",
    overview: "Build a modern, performance-focused marketing function",
    overviewText: "Marketing transformation connects people, processes, platforms and performance measurement. We help businesses assess current operations and develop a practical roadmap for more connected, measurable marketing.",
    highlight: "Align marketing strategy, technology and execution around business outcomes.",
    points: ["Marketing maturity assessment", "Connected technology ecosystem", "Performance-led operations"],
    outcomes: ["Improve marketing efficiency", "Strengthen measurement and accountability", "Support scalable growth"],
    capabilities: ["Marketing audit and roadmap", "MarTech alignment", "Performance framework development"],
    faq: "When should a business consider marketing transformation?"
  },
  {
    slug: "marketing-operations",
    title: "Marketing Operations",
    hero: "Make Marketing Operations More Efficient, Connected and Measurable.",
    description: "Improve marketing workflows, campaign governance, technology usage and reporting to support consistent execution across teams.",
    overview: "Create a stronger operational foundation for marketing",
    overviewText: "Marketing operations provides the processes and systems that help campaigns run efficiently. We improve workflow management, data practices, platform coordination and reporting to create a more reliable marketing function.",
    highlight: "Bring structure, visibility and consistency to everyday marketing execution.",
    points: ["Workflow standardisation", "Marketing technology coordination", "Reporting and governance"],
    outcomes: ["Reduce operational friction", "Improve campaign consistency", "Increase team visibility"],
    capabilities: ["Process and workflow audits", "Campaign operations", "Marketing reporting systems"],
    faq: "What does a marketing operations function manage?"
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    hero: "Automate Repetitive Marketing Tasks and Improve Customer Journeys.",
    description: "Connect marketing platforms, automate campaign workflows and deliver timely communications based on customer behaviour and lifecycle stages.",
    overview: "Use automation to make marketing more responsive",
    overviewText: "Marketing automation helps teams coordinate communications and workflows across the customer lifecycle. We design automation journeys that connect audience data, campaign triggers and follow-up processes.",
    highlight: "Create consistent customer experiences while reducing manual campaign effort.",
    points: ["Automated customer journeys", "Behaviour-based communication", "Connected marketing platforms"],
    outcomes: ["Save campaign management time", "Improve follow-up consistency", "Deliver more relevant experiences"],
    capabilities: ["Automation strategy and setup", "Email and lifecycle workflows", "Platform integration and optimisation"],
    faq: "Which marketing processes can be automated?"
  },
  {
    slug: "crm-transformation",
    title: "CRM Transformation",
    hero: "Turn Your CRM into a Stronger Customer and Revenue Platform.",
    description: "Improve CRM structure, data quality, workflows and adoption to give sales and marketing teams a more reliable view of customer relationships.",
    overview: "Make customer data more useful across your business",
    overviewText: "A well-designed CRM supports customer visibility, sales execution and connected marketing. We help businesses improve CRM processes, data organisation, integrations and user adoption around their operational requirements.",
    highlight: "Create a more connected view of prospects, customers and business opportunities.",
    points: ["CRM process alignment", "Reliable customer data", "Sales and marketing workflows"],
    outcomes: ["Improve customer visibility", "Strengthen sales processes", "Support better reporting"],
    capabilities: ["CRM assessment and planning", "Data structure and migration planning", "Workflow and integration setup"],
    faq: "What are the key stages of a CRM transformation?"
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    hero: "Modernise Business Processes with Connected Digital Solutions.",
    description: "Improve digital capabilities by aligning technology, workflows and customer experiences with your organisation's growth objectives.",
    overview: "Create a practical roadmap for digital business improvement",
    overviewText: "Digital transformation is about improving how your business operates and serves customers through technology. We identify opportunities to modernise processes, connect systems and create more efficient digital experiences.",
    highlight: "Use technology to improve business operations, customer experience and scalability.",
    points: ["Digital maturity assessment", "Process modernisation", "Connected technology strategy"],
    outcomes: ["Improve operational efficiency", "Create better digital experiences", "Build scalable business systems"],
    capabilities: ["Digital strategy and roadmap", "Technology ecosystem planning", "Process and experience optimisation"],
    faq: "Where should a business begin its digital transformation?"
  },
  {
    slug: "ai-adoption",
    title: "AI Adoption",
    hero: "Make AI Practical, Valuable and Relevant to Your Business.",
    description: "Identify useful AI opportunities, prioritise business applications and introduce responsible AI workflows that support productivity and decision-making.",
    overview: "Move from AI experimentation to practical business use",
    overviewText: "Successful AI adoption starts with clear business objectives. We help identify suitable use cases, assess readiness and plan how AI tools and workflows can support teams without adding unnecessary complexity.",
    highlight: "Adopt AI with a clear purpose, practical roadmap and measurable business value.",
    points: ["AI opportunity assessment", "Use-case prioritisation", "Responsible implementation planning"],
    outcomes: ["Identify high-value AI opportunities", "Improve workflow productivity", "Support informed adoption"],
    capabilities: ["AI readiness assessment", "AI workflow planning", "Adoption and governance guidance"],
    faq: "How can a business identify the right AI use cases?"
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    hero: "Connect Your Processes and Reduce Repetitive Manual Work.",
    description: "Design automated workflows that connect business applications, reduce manual handoffs and improve the consistency of everyday operations.",
    overview: "Make business workflows simpler and more reliable",
    overviewText: "Disconnected tasks and manual processes can slow down teams. We identify workflow bottlenecks and design automation opportunities that connect tools, trigger actions and improve process visibility.",
    highlight: "Spend less time on repetitive tasks and more time on valuable business work.",
    points: ["Process mapping", "Application integration", "Automated task execution"],
    outcomes: ["Reduce repetitive manual tasks", "Improve process consistency", "Create faster operational workflows"],
    capabilities: ["Workflow discovery and mapping", "Automation design", "Integration and process testing"],
    faq: "Which business workflows are suitable for automation?"
  },
  {
    slug: "website-growth",
    title: "Website Growth",
    hero: "Turn Your Website into a Stronger Engine for Business Growth.",
    description: "Improve website visibility, user experience and conversion performance through a connected strategy for traffic, engagement and enquiries.",
    overview: "Build a website that supports measurable business growth",
    overviewText: "Your website should do more than present information. We combine user experience, search visibility, content strategy and conversion improvements to help your website attract and engage the right audience.",
    highlight: "Connect website traffic, user experience and conversion goals in one growth strategy.",
    points: ["Website performance improvement", "Audience-focused experiences", "Conversion opportunities"],
    outcomes: ["Attract more relevant visitors", "Improve user engagement", "Generate more enquiries"],
    capabilities: ["Website growth audits", "Content and SEO improvements", "Conversion optimisation"],
    faq: "How can a website become a stronger lead generation channel?"
  },
  {
    slug: "website-conversion-growth",
    title: "Website Conversion Growth",
    hero: "Convert More Website Visitors into Valuable Business Enquiries.",
    description: "Improve landing pages, user journeys, calls to action and website experiences to reduce friction and increase meaningful conversions.",
    overview: "Remove barriers between website visits and conversions",
    overviewText: "Website conversion growth focuses on understanding visitor behaviour and improving the experience that leads to an enquiry, registration or purchase. We use structured analysis and optimisation to improve key conversion paths.",
    highlight: "Make every important website interaction clearer, easier and more effective.",
    points: ["Conversion journey analysis", "Landing page improvement", "User experience optimisation"],
    outcomes: ["Reduce conversion friction", "Improve form and CTA engagement", "Increase valuable website actions"],
    capabilities: ["Conversion rate audits", "Landing page optimisation", "User journey analysis and testing"],
    faq: "What should businesses optimise first to improve website conversions?"
  },
  {
    slug: "seo-ai-visibility",
    title: "SEO & AI Visibility",
    hero: "Improve Search Visibility Across Traditional and AI-Powered Discovery.",
    description: "Strengthen organic search performance and build discoverability across evolving search experiences, including AI-powered answers and recommendations.",
    overview: "Prepare your brand for the changing search landscape",
    overviewText: "Search visibility now involves more than traditional rankings. We combine technical SEO, helpful content, topical authority and structured information to improve how audiences discover your business across search experiences.",
    highlight: "Build a discoverable digital presence for search engines and emerging AI discovery platforms.",
    points: ["Technical and content SEO", "Topical authority development", "AI search readiness"],
    outcomes: ["Improve organic discoverability", "Strengthen topical relevance", "Support visibility in AI-driven search"],
    capabilities: ["SEO audits and strategy", "Content and entity optimisation", "AI search visibility assessment"],
    faq: "How do SEO and AI visibility work together?"
  },
  {
    slug: "organic-search-growth",
    title: "Organic Search Growth",
    hero: "Grow Relevant Organic Traffic with a Stronger SEO Strategy.",
    description: "Improve search rankings, content relevance and technical website health to attract audiences actively searching for your products and services.",
    overview: "Build sustainable growth through organic search",
    overviewText: "Organic search growth combines technical foundations, keyword strategy, content quality and authority development. We create an SEO programme focused on relevant visibility and long-term audience acquisition.",
    highlight: "Attract the right visitors through useful content and stronger search relevance.",
    points: ["Search intent research", "Technical SEO improvements", "Content and authority growth"],
    outcomes: ["Increase relevant organic traffic", "Improve search visibility", "Build sustainable discovery"],
    capabilities: ["Keyword and competitor research", "Technical SEO implementation planning", "Content optimisation and link strategy"],
    faq: "How long does organic search growth typically take?"
  },
  {
    slug: "ai-search-visibility",
    title: "AI Search Visibility",
    hero: "Help Your Brand Become More Discoverable in AI Search Experiences.",
    description: "Improve brand clarity, content usefulness and structured information to support discovery across AI-powered search and answer experiences.",
    overview: "Strengthen your presence in AI-assisted discovery",
    overviewText: "AI search experiences are changing how people research products and services. We help businesses create clear, useful and well-structured digital information that supports brand understanding and discoverability.",
    highlight: "Make your business information easier to understand, reference and discover.",
    points: ["AI search readiness", "Clear brand and entity information", "Helpful structured content"],
    outcomes: ["Improve digital brand clarity", "Strengthen content discoverability", "Prepare for evolving search behaviour"],
    capabilities: ["AI visibility assessment", "Entity and content optimisation", "Structured data recommendations"],
    faq: "How can a business improve its visibility in AI search?"
  },
  {
    slug: "geo-aeo",
    title: "GEO & AEO",
    hero: "Optimise Your Brand for Generative and Answer Engine Discovery.",
    description: "Improve content structure, authority and answer relevance to support discoverability across generative search platforms and answer engines.",
    overview: "Make your expertise easier for answer engines to understand",
    overviewText: "Generative Engine Optimisation and Answer Engine Optimisation focus on making information useful, clear and accessible across AI-driven discovery experiences. We align content strategy with the questions your audience asks.",
    highlight: "Build content that communicates expertise and answers audience questions clearly.",
    points: ["Question-focused content", "Structured information", "Brand authority signals"],
    outcomes: ["Improve answer relevance", "Strengthen topical expertise", "Support AI-driven discovery"],
    capabilities: ["GEO and AEO audits", "Question and intent mapping", "Content structure optimisation"],
    faq: "What is the difference between GEO and AEO?"
  },

  // BUSINESS GROWTH & REVENUE OPTIMIZATION
  {
    slug: "sales-pipeline-growth",
    title: "Sales Pipeline Growth",
    hero: "Build a Healthier Sales Pipeline and Move Opportunities Forward.",
    description: "Improve prospect targeting, opportunity development and sales processes to create stronger pipeline visibility and sustainable revenue growth.",
    overview: "Create a more consistent path from prospect to opportunity",
    overviewText: "Sales pipeline growth requires the right prospects, clear qualification and consistent opportunity management. We help align acquisition activity and sales processes to improve pipeline quality and progression.",
    highlight: "Build a stronger pipeline with better visibility into every stage of the sales journey.",
    points: ["Opportunity development", "Pipeline visibility", "Sales process improvement"],
    outcomes: ["Increase qualified opportunities", "Improve pipeline progression", "Strengthen revenue forecasting"],
    capabilities: ["Pipeline assessment", "Sales funnel optimisation", "CRM and reporting alignment"],
    faq: "How can businesses improve sales pipeline growth?"
  },
  {
    slug: "sales-intelligence",
    title: "Sales Intelligence",
    hero: "Give Your Sales Team Better Insights to Find and Engage Buyers.",
    description: "Use company research, prospect data and buying signals to help sales teams identify relevant accounts and personalise their engagement.",
    overview: "Make sales engagement more informed and targeted",
    overviewText: "Sales intelligence brings useful market, company and contact insights into the sales process. We help organise prospect research and relevant signals so teams can make better-informed outreach decisions.",
    highlight: "Turn business and prospect insights into more relevant sales conversations.",
    points: ["Account and contact insights", "Prospect research", "Buying signal awareness"],
    outcomes: ["Improve prospect relevance", "Support personalised outreach", "Reduce research effort"],
    capabilities: ["Account intelligence research", "Data enrichment planning", "Sales insight workflows"],
    faq: "How does sales intelligence support better prospecting?"
  },
  {
    slug: "customer-acquisition",
    title: "Customer Acquisition",
    hero: "Acquire the Right Customers with a Connected Growth Strategy.",
    description: "Bring together audience targeting, channel strategy and conversion optimisation to attract new customers and support sustainable acquisition.",
    overview: "Create a more effective customer acquisition engine",
    overviewText: "Customer acquisition connects awareness, consideration and conversion into a coordinated growth journey. We help identify the right audiences, select effective channels and improve the path from first interaction to customer.",
    highlight: "Balance acquisition reach, customer relevance and conversion performance.",
    points: ["Audience and channel strategy", "Acquisition campaign planning", "Conversion optimisation"],
    outcomes: ["Reach new customer segments", "Improve acquisition efficiency", "Increase conversion opportunities"],
    capabilities: ["Customer acquisition strategy", "Paid and organic channel planning", "Funnel measurement and optimisation"],
    faq: "How can businesses improve customer acquisition?"
  },
  {
    slug: "cac-optimization",
    title: "CAC Optimization",
    hero: "Improve Customer Acquisition Efficiency and Make Growth More Sustainable.",
    description: "Understand acquisition costs across channels and optimise targeting, conversion journeys and campaign performance for stronger efficiency.",
    overview: "Make acquisition spending more accountable",
    overviewText: "Customer Acquisition Cost optimisation helps businesses understand what they spend to acquire customers and where improvements are possible. We assess channel performance, conversion efficiency and acquisition journeys to identify opportunities.",
    highlight: "Improve the relationship between acquisition investment and customer value.",
    points: ["Acquisition cost analysis", "Channel performance evaluation", "Conversion efficiency"],
    outcomes: ["Improve marketing efficiency", "Identify costly acquisition gaps", "Support more sustainable growth"],
    capabilities: ["CAC measurement framework", "Channel and funnel analysis", "Acquisition optimisation roadmap"],
    faq: "What factors influence customer acquisition cost?"
  },
  {
    slug: "multichannel-acquisition",
    title: "Multichannel Acquisition",
    hero: "Reach Customers Across the Channels That Influence Their Decisions.",
    description: "Coordinate paid, organic, social, email and other acquisition channels to create connected customer journeys and broader market reach.",
    overview: "Connect acquisition channels into one coordinated strategy",
    overviewText: "Customers interact with brands across multiple channels before making decisions. We develop acquisition strategies that coordinate messaging, audience targeting and performance measurement across relevant touchpoints.",
    highlight: "Create a consistent brand experience wherever potential customers discover you.",
    points: ["Integrated channel planning", "Consistent audience messaging", "Cross-channel measurement"],
    outcomes: ["Expand audience reach", "Improve channel coordination", "Understand channel contribution"],
    capabilities: ["Channel mix strategy", "Campaign coordination", "Cross-channel analytics"],
    faq: "Which channels should be included in a multichannel acquisition strategy?"
  },
  {
    slug: "ecommerce-growth",
    title: "Ecommerce Growth",
    hero: "Grow Your Online Store with a Smarter Ecommerce Strategy.",
    description: "Improve ecommerce discovery, shopping experiences and conversion journeys to attract customers and grow online store performance.",
    overview: "Connect ecommerce marketing with store performance",
    overviewText: "Ecommerce growth depends on product discovery, customer experience and effective conversion journeys. We help online businesses improve acquisition, product visibility, shopping experience and performance measurement.",
    highlight: "Build a better shopping journey from product discovery to completed purchase.",
    points: ["Product and category visibility", "Shopping experience optimisation", "Ecommerce conversion growth"],
    outcomes: ["Attract relevant shoppers", "Improve purchase journeys", "Support online revenue growth"],
    capabilities: ["Ecommerce SEO and marketing", "Store experience optimisation", "Conversion and analytics improvement"],
    faq: "How can an ecommerce business improve online sales?"
  },
  {
    slug: "ecommerce-revenue-growth",
    title: "Ecommerce Revenue Growth",
    hero: "Turn More Shopping Activity into Sustainable Ecommerce Revenue.",
    description: "Improve average order value, purchase conversion and repeat buying through coordinated ecommerce merchandising and marketing strategies.",
    overview: "Focus ecommerce optimisation on revenue performance",
    overviewText: "Ecommerce revenue growth looks beyond website traffic to understand what drives purchases and customer value. We identify opportunities across product presentation, conversion, promotions and retention.",
    highlight: "Improve the commercial performance of every important stage in your shopping journey.",
    points: ["Purchase conversion improvement", "Average order value opportunities", "Repeat purchase strategy"],
    outcomes: ["Improve store revenue performance", "Increase customer value", "Identify revenue opportunities"],
    capabilities: ["Revenue and funnel analysis", "Merchandising optimisation", "Retention and upsell campaigns"],
    faq: "Which metrics help measure ecommerce revenue growth?"
  },
  {
    slug: "customer-retention",
    title: "Customer Retention",
    hero: "Build Stronger Customer Relationships and Encourage Repeat Business.",
    description: "Improve customer engagement, lifecycle communication and loyalty experiences to increase retention and long-term customer value.",
    overview: "Make customer relationships a driver of sustainable growth",
    overviewText: "Customer retention focuses on delivering value beyond the first purchase. We help businesses understand customer needs, improve lifecycle communication and develop engagement strategies that encourage lasting relationships.",
    highlight: "Support repeat business through relevant experiences and consistent customer engagement.",
    points: ["Customer lifecycle engagement", "Retention campaigns", "Loyalty and repeat purchase"],
    outcomes: ["Encourage repeat purchases", "Strengthen customer relationships", "Improve customer lifetime value"],
    capabilities: ["Retention strategy development", "Lifecycle automation", "Customer segmentation and engagement"],
    faq: "How can a business improve customer retention?"
  },
  {
    slug: "product-launch-strategy",
    title: "Product Launch Strategy",
    hero: "Launch Products with Clear Positioning and a Focused Go-to-Market Plan.",
    description: "Plan product positioning, audience targeting, launch campaigns and post-launch engagement to build awareness and market traction.",
    overview: "Bring products to market with a coordinated launch strategy",
    overviewText: "A successful product launch requires more than a launch announcement. We align market research, positioning, messaging, channel planning and campaign execution to support awareness, adoption and commercial goals.",
    highlight: "Coordinate every launch activity around a clear audience, value proposition and market opportunity.",
    points: ["Product positioning", "Go-to-market planning", "Launch campaign execution"],
    outcomes: ["Build launch awareness", "Reach relevant buyers", "Support early adoption"],
    capabilities: ["Market and audience research", "Launch messaging and content", "Campaign and channel planning"],
    faq: "What should be included in a product launch strategy?"
  },
  {
    slug: "international-expansion",
    title: "International Expansion",
    hero: "Expand into New Countries with a More Informed Growth Strategy.",
    description: "Evaluate international opportunities, adapt market positioning and plan customer acquisition for expansion into new geographic markets.",
    overview: "Prepare your business for international growth",
    overviewText: "International expansion involves understanding new customer expectations, competition, market conditions and operational requirements. We help businesses assess opportunities and develop market-specific growth plans.",
    highlight: "Approach new markets with research, relevant positioning and a practical expansion roadmap.",
    points: ["International market research", "Localised positioning", "Expansion planning"],
    outcomes: ["Identify promising markets", "Reduce expansion uncertainty", "Build market entry readiness"],
    capabilities: ["Market opportunity assessment", "Audience and competitor research", "Localisation and go-to-market planning"],
    faq: "How should a business evaluate a new international market?"
  },
  {
    slug: "global-market-entry",
    title: "Global Market Entry",
    hero: "Enter New Global Markets with a Clear Go-to-Market Strategy.",
    description: "Develop market entry plans through competitor research, audience understanding, positioning and coordinated launch activities.",
    overview: "Build a structured approach to entering global markets",
    overviewText: "Global market entry requires a clear understanding of market demand, customer expectations and competitive positioning. We help businesses evaluate entry opportunities and plan the marketing activities needed to establish a presence.",
    highlight: "Make market entry decisions with stronger research and a focused commercial plan.",
    points: ["Market entry research", "Competitive positioning", "Launch and acquisition planning"],
    outcomes: ["Understand market opportunities", "Define a relevant market position", "Support structured market entry"],
    capabilities: ["Market and competitor analysis", "Go-to-market strategy", "Launch channel planning"],
    faq: "What are the key considerations before entering a global market?"
  },
  {
    slug: "brand-authority",
    title: "Brand Authority & Thought Leadership",
    hero: "Build Brand Authority Through Expertise, Insight and Valuable Content.",
    description: "Strengthen brand credibility through thought leadership, expert-led content and a consistent presence across relevant industry conversations.",
    overview: "Position your brand as a trusted industry voice",
    overviewText: "Brand authority grows when businesses consistently share useful expertise and demonstrate a clear point of view. We help shape thought leadership programmes that connect your knowledge with the questions and priorities of your audience.",
    highlight: "Turn your team's expertise into a stronger and more trusted brand presence.",
    points: ["Expert-led content strategy", "Industry thought leadership", "Consistent brand messaging"],
    outcomes: ["Strengthen brand credibility", "Increase audience trust", "Improve industry recognition"],
    capabilities: ["Thought leadership planning", "Executive and expert content", "Content distribution strategy"],
    faq: "How can thought leadership improve brand authority?"
  },
  {
    slug: "revenue-growth",
    title: "Revenue Growth",
    hero: "Connect Marketing, Sales and Customer Value to Drive Revenue Growth.",
    description: "Identify growth opportunities across acquisition, conversion, customer expansion and retention with a coordinated revenue-focused strategy.",
    overview: "Build a connected strategy around revenue outcomes",
    overviewText: "Sustainable revenue growth requires alignment across the entire customer journey. We help identify performance gaps and connect marketing, sales and customer engagement initiatives to business growth priorities.",
    highlight: "Focus teams and resources on the activities that create measurable commercial value.",
    points: ["Revenue opportunity analysis", "Marketing and sales alignment", "Customer value improvement"],
    outcomes: ["Identify new revenue opportunities", "Improve commercial alignment", "Support predictable growth"],
    capabilities: ["Revenue growth assessment", "Funnel and lifecycle optimisation", "Performance measurement framework"],
    faq: "How can businesses create a more consistent revenue growth strategy?"
  },
  {
    slug: "business-scaling",
    title: "Business Scaling",
    hero: "Build the Systems and Growth Foundations to Scale Your Business.",
    description: "Prepare your business for growth through scalable processes, connected technology, market development and performance-focused planning.",
    overview: "Create a foundation for sustainable business scaling",
    overviewText: "Scaling requires more than increasing sales activity. Businesses need processes, technology, teams and acquisition strategies that can support increasing demand without unnecessary operational complexity.",
    highlight: "Build repeatable growth systems that support your next stage of business development.",
    points: ["Scalable growth planning", "Process and technology alignment", "Operational readiness"],
    outcomes: ["Improve growth readiness", "Reduce operational bottlenecks", "Support repeatable execution"],
    capabilities: ["Business growth assessment", "Process and system planning", "Market and acquisition strategy"],
    faq: "What should a business prepare before scaling?"
  },
  {
    slug: "market-expansion",
    title: "Market Expansion",
    hero: "Find New Market Opportunities and Extend Your Business Reach.",
    description: "Identify new customer segments, geographic opportunities and growth channels with research-led market expansion planning.",
    overview: "Discover new opportunities beyond your current market",
    overviewText: "Market expansion helps businesses identify where existing products or services can create value for new audiences. We combine market research, competitor analysis and positioning to develop practical expansion strategies.",
    highlight: "Expand with a clear understanding of market demand, customer needs and competitive conditions.",
    points: ["New market opportunity research", "Customer segment discovery", "Expansion strategy"],
    outcomes: ["Identify new growth segments", "Understand market potential", "Build expansion priorities"],
    capabilities: ["Market and competitor research", "Customer segment analysis", "Market positioning and launch planning"],
    faq: "How do businesses identify suitable markets for expansion?"
  },
  {
    slug: "business-development",
    title: "Business Development",
    hero: "Create New Business Opportunities and Build Stronger Partnerships.",
    description: "Support business growth through opportunity research, strategic partnerships, market engagement and structured business development initiatives.",
    overview: "Build a stronger foundation for new business opportunities",
    overviewText: "Business development connects market understanding, relationship building and opportunity creation. We help businesses identify relevant growth avenues and establish a structured approach to developing new commercial relationships.",
    highlight: "Turn market opportunities and strategic relationships into actionable business growth initiatives.",
    points: ["Opportunity identification", "Strategic relationship development", "Growth initiative planning"],
    outcomes: ["Discover new business opportunities", "Strengthen market relationships", "Support commercial development"],
    capabilities: ["Business opportunity research", "Partnership strategy", "Market engagement planning"],
    faq: "How can a structured business development strategy support growth?"
  }
];

const commonProcess = [
  {
    title: "Discover & Analyse",
    description: "Understand your business goals, current performance, audience and growth opportunities."
  },
  {
    title: "Plan & Strategise",
    description: "Develop a practical strategy, define priorities and create a roadmap aligned with your objectives."
  },
  {
    title: "Implement & Optimise",
    description: "Execute the agreed activities, monitor performance and continuously improve the approach."
  },
  {
    title: "Measure & Grow",
    description: "Review outcomes, identify new opportunities and refine the strategy for sustainable progress."
  }
];

export const solutionsData = solutionContent.map((item) => {
  const slug = [item.slug];

  return {
    slug,
    title: item.title,

    seo: {
      title: `${item.title} Services | FFORGE360`,
      description: `${item.description} Explore ${item.title.toLowerCase()} solutions from FFORGE360.`
    },

    hero: {
      eyebrow: "FFORGE360 BUSINESS SOLUTIONS",
      title: item.hero,
      description: item.description,
      points: item.points
    },

    overview: {
      eyebrow: "OUR SOLUTION",
      title: item.overview,
      description: item.overviewText,
      highlight: item.highlight
    },

    outcomes: item.outcomes.map((title) => ({
      title,
      description: `${title} through a focused ${item.title.toLowerCase()} strategy aligned with your business objectives.`
    })),

    capabilities: item.capabilities.map((title) => ({
      title,
      description: `Our ${item.title.toLowerCase()} approach includes ${title.toLowerCase()} to support effective planning, execution and measurable improvement.`
    })),

    process: commonProcess,

    faqs: [
      {
        question: item.faq,
        answer: `${item.title} works best when the strategy is aligned with your audience, business priorities and measurable objectives. FFORGE360 develops a practical approach based on your current requirements and growth goals.`
      },
      {
        question: `How does FFORGE360 approach ${item.title.toLowerCase()}?`,
        answer: `We begin by understanding your business, identifying opportunities and defining priorities. We then create an actionable plan, support implementation and review performance to identify further improvements.`
      },
      {
        question: `Can this solution be customised for our business?`,
        answer: `Yes. The strategy, channels, processes and implementation priorities can be adapted to your industry, target audience, business model and objectives.`
      }
    ]
  };
});

export default solutionsData;
