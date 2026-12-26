import {
    FaBullseye,
    FaChartLine,
    FaSearch,
    FaLightbulb,
    FaGlobe,
    FaCode,
    FaShoppingCart,
    FaGoogle,
    FaLinkedin,
    FaUsers,
    FaRocket,
    FaChartBar,
    FaCogs,
    FaLaptop,
    FaCheckCircle,
} from "react-icons/fa";

const createService = ({
    name,
    slug,
    category,
    description,
    focus,
    outcomes,
    solutions,
}) => {
    const shortName = name;

    return {
        name,
        slug,
        category,

        seo: {
            title: `${name} Services | FFORGE360`,
            description: `${description} FFORGE360 helps businesses build effective strategies, improve performance and achieve sustainable growth.`,
        },

        hero: {
            title: name,
            description,
            features: [
                "Business-focused approach",
                "Data-driven execution",
                "Measurable growth",
            ],
        },

        overview: {
            label: "Service Overview",
            title: `Build Better Results with ${shortName}`,
            description: `${description} Our approach combines strategy, technology and execution to help your business reach the right audience and achieve meaningful results.`,
            cards: [
                {
                    icon: <FaBullseye />,
                    title: "Strategic Planning",
                    description: `Develop a clear ${shortName.toLowerCase()} roadmap aligned with your business goals.`,
                },
                {
                    icon: <FaChartLine />,
                    title: "Performance Focus",
                    description: "Use insights and performance data to improve results and make informed decisions.",
                },
                {
                    icon: <FaRocket />,
                    title: "Business Growth",
                    description: "Turn opportunities into measurable business outcomes through focused execution.",
                },
            ],
        },

        benefits: {
            label: "Key Benefits",
            title: `Why Invest in ${shortName}?`,
            description: `A structured ${shortName.toLowerCase()} approach helps your business improve efficiency, reach the right audience and create long-term value.`,
            benefits: [
                {
                    title: "Clear Business Direction",
                    description: "Align activities with business priorities, customer needs and growth objectives.",
                },
                {
                    title: "Better Audience Targeting",
                    description: "Reach relevant audiences with messaging and experiences that match their needs.",
                },
                {
                    title: "Improved Performance",
                    description: "Identify opportunities, measure results and continuously improve performance.",
                },
                {
                    title: "Stronger Market Position",
                    description: "Build differentiation and communicate your value more effectively.",
                },
                {
                    title: "Efficient Execution",
                    description: "Create structured workflows that help teams work consistently and effectively.",
                },
                {
                    title: "Scalable Growth",
                    description: "Build a foundation that can support changing business needs and future expansion.",
                },
            ],
        },

        solutions: {
            label: "What We Deliver",
            title: `${shortName} Solutions`,
            description: `We bring together the right strategy, expertise and execution to deliver practical ${shortName.toLowerCase()} solutions for your business.`,
            solutions: solutions.map((item, index) => ({
                icon: [
                    <FaLightbulb />,
                    <FaSearch />,
                    <FaCogs />,
                    <FaChartBar />,
                ][index % 4],
                title: item.title,
                description: item.description,
            })),
        },

        process: {
            label: "Our Process",
            title: "A Structured Approach to Better Results",
            description: `Our process keeps every stage of your ${shortName.toLowerCase()} project focused, measurable and aligned with your business objectives.`,
            steps: [
                {
                    icon: <FaSearch />,
                    title: "Discover & Analyse",
                    description: "Understand your business, audience, existing activities and opportunities.",
                },
                {
                    icon: <FaLightbulb />,
                    title: "Plan & Strategise",
                    description: `Build a practical ${shortName.toLowerCase()} plan based on your goals and priorities.`,
                },
                {
                    icon: <FaCogs />,
                    title: "Execute & Optimise",
                    description: "Implement the plan, monitor progress and improve activities using performance insights.",
                },
                {
                    icon: <FaChartLine />,
                    title: "Measure & Grow",
                    description: "Review results, identify new opportunities and plan the next stage of growth.",
                },
            ],
        },

        faqs: {
            label: "FAQs",
            title: `Frequently Asked Questions About ${shortName}`,
            description: `Find answers to common questions about our ${shortName.toLowerCase()} services.`,
            faqs: [
                {
                    question: `What is ${shortName}?`,
                    answer: `${description} It helps businesses create a more structured approach to their goals and growth opportunities.`,
                },
                {
                    question: `Who can benefit from ${shortName}?`,
                    answer: "Startups, growing businesses, established companies and enterprise teams can benefit from a solution aligned with their specific objectives.",
                },
                {
                    question: "How do you approach a new project?",
                    answer: "We begin by understanding your business, analysing your requirements and creating a practical plan before moving into execution.",
                },
                {
                    question: "How do you measure success?",
                    answer: "Success is measured against agreed objectives, relevant performance indicators and business outcomes.",
                },
            ],
        },

        cta: {
            label: "Let's Get Started",
            title: `Ready to Grow with ${shortName}?`,
            description: `Let's discuss your business goals and build a practical ${shortName.toLowerCase()} strategy that moves your business forward.`,
            buttonText: "Talk to Our Experts",
            buttonLink: "/contact/",
        },
    };
};

const serviceGroups = [
    {
        title: "Marketing Strategy",
        icon: <FaBullseye />,
        items: [
            {
                name: "B2B Marketing Strategy",
                slug: "marketing-strategy/b2b-marketing",
                description: "Build a focused B2B marketing strategy that connects your business with the right decision-makers, strengthens positioning and supports predictable pipeline growth.",
                focus: "B2B positioning, audience research and demand generation",
                outcomes: "Stronger positioning, qualified leads and pipeline growth",
                solutions: [
                    { title: "B2B Audience & Buyer Research", description: "Identify ideal customer profiles, buyer roles, pain points and decision-making journeys." },
                    { title: "Positioning & Messaging", description: "Create a clear value proposition and messaging framework that differentiates your business." },
                    { title: "Demand Generation Strategy", description: "Plan integrated campaigns that attract, engage and convert potential B2B customers." },
                    { title: "Marketing Performance Planning", description: "Define KPIs, measurement frameworks and improvement opportunities." },
                ],
            },
            {
                name: "Go-to-Market Strategy",
                slug: "go-to-market-strategy",
                description: "Plan and execute a go-to-market strategy that brings your products and services to the right market with clear positioning, audience targeting and coordinated marketing activities.",
                focus: "Market entry, positioning and launch planning",
                outcomes: "Stronger launches, market reach and customer acquisition",
                solutions: [
                    { title: "Market & Audience Research", description: "Understand market demand, customer segments and buying behaviour." },
                    { title: "Product Positioning", description: "Define product value, differentiation and market messaging." },
                    { title: "Channel Strategy", description: "Select the right marketing, sales and distribution channels." },
                    { title: "Launch & Growth Planning", description: "Coordinate launch activities, campaign execution and performance tracking." },
                ],
            },
            {
                name: "Market Research",
                slug: "market-research",
                description: "Make informed business decisions with structured market research that uncovers customer needs, market demand, industry trends and new growth opportunities.",
                focus: "Customer insights, market demand and industry trends",
                outcomes: "Better decisions, market understanding and opportunity identification",
                solutions: [
                    { title: "Customer Research", description: "Understand customer expectations, preferences, challenges and buying behaviour." },
                    { title: "Market Opportunity Analysis", description: "Evaluate market size, demand patterns and potential growth segments." },
                    { title: "Industry Trend Research", description: "Identify emerging trends, market shifts and changing customer expectations." },
                    { title: "Research Insights & Reporting", description: "Turn research findings into clear recommendations and actionable plans." },
                ],
            },
            {
                name: "Competitor Analysis",
                slug: "competitor-analysis",
                description: "Understand your competitive landscape through structured competitor research, positioning analysis, digital benchmarking and strategic opportunity identification.",
                focus: "Competitive positioning, benchmarking and market gaps",
                outcomes: "Clear differentiation and stronger competitive decisions",
                solutions: [
                    { title: "Competitor Identification", description: "Identify direct and indirect competitors across your target market." },
                    { title: "Positioning Analysis", description: "Compare competitor messaging, offerings and market differentiation." },
                    { title: "Digital Competitor Research", description: "Review competitor websites, SEO visibility and digital marketing activities." },
                    { title: "Opportunity Mapping", description: "Identify competitive gaps and practical opportunities for your business." },
                ],
            },
        ],
    },
    {
        title: "Website Development",
        icon: <FaGlobe />,
        items: [
            {
                name: "B2B Website Development",
                slug: "b2b-website-development",
                description: "Create a professional B2B website that communicates your value, builds trust with decision-makers and turns relevant business traffic into qualified enquiries.",
                focus: "B2B user experience, lead generation and conversion",
                outcomes: "Professional digital presence and qualified enquiries",
                solutions: [
                    { title: "B2B Website Strategy", description: "Plan website structure, user journeys and conversion-focused content." },
                    { title: "Custom Website Development", description: "Build responsive business websites around your brand and requirements." },
                    { title: "Lead Generation Integration", description: "Connect forms, CRM tools and enquiry workflows." },
                    { title: "Performance & SEO Foundation", description: "Improve technical structure, speed and search readiness." },
                ],
            },
            {
                name: "Corporate Website Development",
                slug: "corporate-website-development",
                description: "Develop a polished corporate website that presents your organisation, communicates credibility and creates a consistent digital experience across devices.",
                focus: "Corporate branding, content structure and user experience",
                outcomes: "Stronger brand credibility and digital communication",
                solutions: [
                    { title: "Corporate Website Planning", description: "Define website architecture, page hierarchy and content requirements." },
                    { title: "Brand-led UI Development", description: "Create a consistent digital experience aligned with your corporate identity." },
                    { title: "Responsive Development", description: "Deliver accessible experiences across desktop, tablet and mobile." },
                    { title: "Website Management", description: "Build a maintainable website foundation for ongoing updates and improvements." },
                ],
            },
            {
                name: "SaaS Website Development",
                slug: "saas-website-development",
                description: "Build a SaaS website that explains your software value, showcases product capabilities and guides visitors towards demos, trials and conversions.",
                focus: "Product storytelling, SaaS conversion and user journeys",
                outcomes: "Better product communication and conversion opportunities",
                solutions: [
                    { title: "SaaS Website Strategy", description: "Structure product messaging, audience journeys and conversion goals." },
                    { title: "Product & Feature Pages", description: "Present product capabilities, features and use cases clearly." },
                    { title: "Demo & Trial Experiences", description: "Create focused pathways for demo requests and trial sign-ups." },
                    { title: "Integration & Optimisation", description: "Connect marketing tools and improve website performance." },
                ],
            },
            {
                name: "Ecommerce Website Development",
                slug: "ecommerce-website-development",
                description: "Develop an ecommerce website that makes product discovery, shopping and checkout simple while supporting your brand, operations and online sales growth.",
                focus: "Online stores, shopping experience and conversion",
                outcomes: "Better shopping journeys and ecommerce growth",
                solutions: [
                    { title: "Ecommerce Store Planning", description: "Plan product categories, navigation and shopping journeys." },
                    { title: "Store Development", description: "Build ecommerce experiences suited to your products and business model." },
                    { title: "Payment & Platform Integration", description: "Connect payment gateways, shipping and essential business tools." },
                    { title: "Conversion Optimisation", description: "Improve product pages, checkout flows and customer experience." },
                ],
            },
        ],
    },
    {
        title: "SEO",
        icon: <FaSearch />,
        items: [
            {
                name: "B2B SEO",
                slug: "b2b-seo",
                description: "Improve your B2B search visibility with an SEO strategy focused on business audiences, relevant search intent, industry topics and qualified organic traffic.",
                focus: "B2B keyword strategy, content and organic visibility",
                outcomes: "Relevant organic traffic and stronger search presence",
                solutions: [
                    { title: "B2B Keyword Research", description: "Identify commercial keywords and search intent across the buyer journey." },
                    { title: "On-page SEO", description: "Improve website pages, metadata, headings and internal linking." },
                    { title: "B2B Content Strategy", description: "Develop useful content around industry questions and buyer needs." },
                    { title: "SEO Reporting", description: "Monitor rankings, organic traffic and opportunities for improvement." },
                ],
            },
            {
                name: "Enterprise SEO",
                slug: "enterprise-seo",
                description: "Manage SEO at scale with a structured enterprise approach covering technical performance, large website architecture, content optimisation and search visibility.",
                focus: "Large-scale SEO, technical health and governance",
                outcomes: "Scalable organic visibility and improved search performance",
                solutions: [
                    { title: "Enterprise SEO Audits", description: "Review technical issues, indexing, crawlability and website structure." },
                    { title: "Site Architecture", description: "Improve navigation, internal linking and large-scale page organisation." },
                    { title: "Content Optimisation", description: "Build scalable content standards and optimisation workflows." },
                    { title: "SEO Monitoring", description: "Track performance across sections, markets and search opportunities." },
                ],
            },
            {
                name: "SaaS SEO",
                slug: "saas-seo",
                description: "Grow SaaS organic visibility with search strategies that target product-led queries, solution searches, comparison intent and relevant customer problems.",
                focus: "SaaS keywords, product pages and organic acquisition",
                outcomes: "More relevant product discovery and organic opportunities",
                solutions: [
                    { title: "SaaS Keyword Strategy", description: "Research product, feature, problem and comparison-related search terms." },
                    { title: "Landing Page SEO", description: "Optimise product, feature and solution pages for search intent." },
                    { title: "Content & Topic Clusters", description: "Create connected content around customer needs and product use cases." },
                    { title: "Organic Growth Tracking", description: "Measure search visibility, traffic quality and conversion opportunities." },
                ],
            },
            {
                name: "Technical SEO",
                slug: "technical-seo",
                description: "Strengthen your website's technical foundation with audits and improvements covering crawlability, indexing, site speed, structured data and search engine accessibility.",
                focus: "Technical audits, indexing and website performance",
                outcomes: "Healthier website structure and better search accessibility",
                solutions: [
                    { title: "Technical SEO Audit", description: "Identify crawl errors, indexing issues and technical barriers." },
                    { title: "Core Web Vitals", description: "Review page experience, loading performance and responsiveness." },
                    { title: "Structured Data", description: "Implement relevant schema markup to improve search understanding." },
                    { title: "Technical Monitoring", description: "Monitor website health and resolve technical SEO issues." },
                ],
            },
        ],
    },
    {
        title: "Digital Marketing",
        icon: <FaChartLine />,
        items: [
            {
                name: "Performance Marketing",
                slug: "performance-marketing",
                description: "Plan and manage performance-focused digital campaigns that reach relevant audiences, generate measurable actions and improve marketing efficiency.",
                focus: "Paid campaigns, lead generation and ROI measurement",
                outcomes: "Measurable campaigns and improved acquisition performance",
                solutions: [
                    { title: "Campaign Strategy", description: "Define objectives, audiences, channels and campaign structure." },
                    { title: "Paid Media Management", description: "Manage campaigns across relevant digital advertising platforms." },
                    { title: "Conversion Tracking", description: "Set up tracking to understand leads, actions and campaign outcomes." },
                    { title: "Performance Optimisation", description: "Improve targeting, creative, budgets and campaign results." },
                ],
            },
            {
                name: "Google Ads",
                slug: "google-ads",
                description: "Reach customers when they are actively searching with Google Ads campaigns designed around relevant keywords, audience intent and measurable business goals.",
                focus: "Search advertising, campaign management and conversion tracking",
                outcomes: "Relevant paid traffic and measurable campaign results",
                solutions: [
                    { title: "Google Ads Strategy", description: "Plan campaign types, keyword targeting and budget allocation." },
                    { title: "Search Campaign Management", description: "Build and manage search campaigns around relevant customer intent." },
                    { title: "Display & Remarketing", description: "Reconnect with relevant audiences through display and remarketing campaigns." },
                    { title: "Conversion Optimisation", description: "Track conversions and improve campaigns using performance data." },
                ],
            },
            {
                name: "LinkedIn Ads",
                slug: "linkedin-ads",
                description: "Connect with professional audiences and decision-makers through LinkedIn advertising campaigns focused on B2B awareness, lead generation and business growth.",
                focus: "B2B targeting, professional audiences and lead generation",
                outcomes: "Relevant professional reach and qualified B2B opportunities",
                solutions: [
                    { title: "Audience & Account Targeting", description: "Reach relevant industries, companies, job roles and decision-makers." },
                    { title: "Campaign Planning", description: "Select campaign objectives, formats and targeting strategies." },
                    { title: "Lead Generation Campaigns", description: "Create campaigns designed to generate relevant B2B enquiries." },
                    { title: "Campaign Reporting", description: "Monitor engagement, lead quality and campaign performance." },
                ],
            },
            {
                name: "Social Media Marketing",
                slug: "social-media-marketing",
                description: "Build a consistent social media presence with content planning, audience engagement and platform-specific campaigns that support brand awareness and business growth.",
                focus: "Social strategy, content and audience engagement",
                outcomes: "Stronger brand presence and meaningful audience engagement",
                solutions: [
                    { title: "Social Media Strategy", description: "Define platforms, audiences, content themes and communication goals." },
                    { title: "Content Planning", description: "Create structured content calendars and platform-specific content ideas." },
                    { title: "Community Engagement", description: "Build meaningful interactions and maintain a consistent brand voice." },
                    { title: "Social Performance Analysis", description: "Track reach, engagement and campaign performance to improve results." },
                ],
            },
        ],
    },
];

export const serviceMenuGroups = serviceGroups;

export const servicesData = serviceGroups.flatMap((group) =>
    group.items.map((service) =>
        createService({
            ...service,
            category: group.title,
        })
    )
);