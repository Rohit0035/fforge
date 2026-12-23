
const industryGroups = [
    {
        title: "Technology & IT",
        items: [
            { label: "IT Services & Consulting", slug: "it-services-consulting" },
            { label: "Software & SaaS", slug: "saas-software" },
            { label: "AI & Emerging Technology", slug: "ai-emerging-technology" },
            { label: "FinTech", slug: "fintech" },
            { label: "MarTech", slug: "martech" },
            { label: "HealthTech", slug: "healthtech" },
            { label: "EdTech", slug: "edtech" },
            { label: "Cybersecurity", slug: "cybersecurity" },
            { label: "Cloud Services", slug: "cloud-services" },
        ],
    },
    {
        title: "Manufacturing & Engineering",
        items: [
            { label: "Industrial Manufacturing", slug: "industrial-manufacturing" },
            { label: "Engineering & EPC", slug: "engineering-epc" },
            { label: "Industrial Automation", slug: "industrial-automation" },
            { label: "Machinery & Equipment", slug: "machinery-equipment" },
            { label: "Electronics Manufacturing", slug: "electronics-manufacturing" },
            { label: "Automotive & Mobility", slug: "automotive-mobility" },
            { label: "Construction & Infrastructure", slug: "construction-infrastructure" },
            { label: "Energy & Utilities", slug: "energy-utilities" },
        ],
    },
    {
        title: "Finance, Healthcare & Education",
        items: [
            { label: "Banking & Financial Services", slug: "banking-financial-services" },
            { label: "Insurance", slug: "insurance" },
            { label: "Healthcare & Life Sciences", slug: "healthcare-life-sciences" },
            { label: "Pharmaceuticals", slug: "pharmaceuticals" },
            { label: "Medical Devices", slug: "medical-devices" },
            { label: "Education & EdTech", slug: "education-edtech" },
            { label: "Professional Training", slug: "professional-training" },
        ],
    },
    {
        title: "Commerce & Business",
        items: [
            { label: "Ecommerce & Digital Commerce", slug: "ecommerce" },
            { label: "Retail & Consumer Brands", slug: "retail-consumer-brands" },
            { label: "Real Estate & Property", slug: "real-estate" },
            { label: "Logistics & Supply Chain", slug: "logistics-supply-chain" },
            { label: "Travel & Hospitality", slug: "travel-hospitality" },
            { label: "Food, Beverage & Agriculture", slug: "food-beverage-agriculture" },
            { label: "Professional & Business Services", slug: "professional-business-services" },
        ],
    },
];

const createIndustryContent = (industry, category) => {
    const name = industry.label;

    return {
        slug: industry.slug,
        name,
        category,

        seo: {
            title: `${name} Marketing & Growth Solutions | FFORGE360`,
            description: `Discover strategic marketing, digital transformation, lead generation and business growth solutions for the ${name} industry with FFORGE360.`,
        },

        hero: {
            eyebrow: `INDUSTRY EXPERTISE / ${category.toUpperCase()}`,
            title: `Driving Growth and Digital Innovation in ${name}`,
            description: `FFORGE360 helps ${name} businesses strengthen their market presence, connect with the right audiences and accelerate sustainable growth through strategic marketing, technology and performance-driven solutions.`,
            points: [
                "Industry-focused growth strategy",
                "AI-powered marketing solutions",
                "Measurable business performance",
            ],
        },

        overview: {
            eyebrow: "INDUSTRY OVERVIEW",
            title: `Building Stronger Business Outcomes for ${name}`,
            description: `Businesses operating in ${name} need more than traditional marketing. They need a connected approach that brings together customer insights, digital experiences, demand generation and technology. FFORGE360 combines strategic thinking with modern digital capabilities to help businesses adapt, compete and grow.`,
            highlight: `We align marketing, technology and business objectives to create measurable growth opportunities for ${name} organisations.`,
        },

        challenges: [
            {
                title: "Increasing Market Competition",
                description: `Stand out in a competitive ${name} market with clear positioning, differentiated messaging and a focused go-to-market strategy.`,
            },
            {
                title: "Reaching the Right Audience",
                description: "Identify decision-makers, understand customer intent and connect with high-value prospects across relevant channels.",
            },
            {
                title: "Digital Transformation",
                description: "Build connected digital experiences, improve workflows and adopt modern technologies to support business efficiency.",
            },
            {
                title: "Measuring Business Performance",
                description: "Connect marketing activities with meaningful performance metrics, qualified opportunities and business outcomes.",
            },
        ],

        solutions: [
            {
                title: "Strategic Marketing",
                description: `Create a focused marketing strategy that communicates your value proposition and positions your ${name} business for growth.`,
            },
            {
                title: "Lead & Demand Generation",
                description: "Attract relevant prospects, build demand and develop a consistent pipeline of qualified business opportunities.",
            },
            {
                title: "Digital Transformation",
                description: "Improve digital operations with connected platforms, automation and customer-focused digital experiences.",
            },
            {
                title: "SEO & AI Search Visibility",
                description: "Improve online discoverability through search engine optimisation, content strategy and AI search visibility.",
            },
            {
                title: "Performance Marketing",
                description: "Use data-driven campaigns to improve audience reach, campaign efficiency and acquisition performance.",
            },
            {
                title: "Marketing Automation",
                description: "Connect marketing workflows, CRM systems and customer journeys to improve efficiency and engagement.",
            },
        ],

        opportunities: [
            "Stronger brand positioning and market visibility",
            "More qualified leads and business opportunities",
            "Improved customer acquisition and engagement",
            "Connected digital platforms and workflows",
            "Better marketing performance measurement",
            "Scalable and sustainable business growth",
        ],

        process: [
            {
                number: "01",
                title: "Discover",
                description: `Understand your ${name} business, audience, market position and growth objectives.`,
            },
            {
                number: "02",
                title: "Strategise",
                description: "Develop a practical strategy aligned with your business priorities and target customers.",
            },
            {
                number: "03",
                title: "Execute",
                description: "Implement integrated marketing, digital and technology initiatives.",
            },
            {
                number: "04",
                title: "Optimise",
                description: "Measure performance, identify opportunities and continuously improve outcomes.",
            },
        ],

        faqs: [
            {
                question: `How can FFORGE360 help businesses in ${name}?`,
                answer: `FFORGE360 supports ${name} businesses with marketing strategy, lead generation, SEO, digital transformation, marketing automation and performance marketing.`,
            },
            {
                question: `Do you provide customised marketing strategies for ${name}?`,
                answer: "Yes. We develop strategies based on your business model, target audience, market position and growth objectives.",
            },
            {
                question: "Can you help generate qualified business leads?",
                answer: "Yes. We combine audience research, targeted campaigns, content and lead qualification approaches to support a stronger sales pipeline.",
            },
            {
                question: "Do you support digital transformation and automation?",
                answer: "Yes. We help businesses improve digital experiences, connect marketing platforms and streamline workflows through automation.",
            },
        ],

        whyChooseUs: [
            {
                eyebrow: "STRATEGY FIRST",
                title: "Business-Focused Strategy",
                description: `We align marketing strategies with ${industry.label} business goals, audience requirements and growth opportunities.`,
            },
            {
                eyebrow: "INTELLIGENT INNOVATION",
                title: "Technology-Led Solutions",
                description: `We combine AI, modern technology and digital experiences to help ${industry.label} businesses work smarter.`,
            },
            {
                eyebrow: "PERFORMANCE MATTERS",
                title: "Measurable Business Growth",
                description: `We focus on performance, continuous optimisation and sustainable growth for ${industry.label} businesses.`,
            },
        ],
    };
};

export const industriesData = industryGroups.flatMap((group) =>
    group.items.map((industry) => createIndustryContent(industry, group.title))
);

export const industryMenuGroups = industryGroups;
