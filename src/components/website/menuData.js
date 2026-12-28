
const menuData = [
    {
        name: "Home",
        path: "/",
    },

    {
        name: "Services",
        path: "/services/",
        submenu: [
            {
                title: "Marketing Strategy & GTM",
                path: "/services/marketing-strategy/",
                items: [
                    {
                        label: "B2B Marketing Strategy",
                        path: "/services/marketing-strategy/b2b-marketing/",
                    },
                    {
                        label: "Go-to-Market Strategy",
                        path: "/services/go-to-market-strategy/",
                    },
                    {
                        label: "Market Research",
                        path: "/services/market-research/",
                    },
                    {
                        label: "Competitor Analysis",
                        path: "/services/competitor-analysis/",
                    },
                ],
            },
            {
                title: "Website Development & Digital Experience",
                path: "/services/website-development/",
                items: [
                    {
                        label: "B2B Website Development",
                        path: "/services/b2b-website-development/",
                    },
                    {
                        label: "Corporate Website Development",
                        path: "/services/corporate-website-development/",
                    },
                    {
                        label: "SaaS Website Development",
                        path: "/services/saas-website-development/",
                    },
                    {
                        label: "Ecommerce Website Development",
                        path: "/services/ecommerce-website-development/",
                    },
                ],
            },
            {
                title: "SEO & AI Search Visibility",
                path: "/services/seo/",
                items: [
                    {
                        label: "B2B SEO",
                        path: "/services/b2b-seo/",
                    },
                    {
                        label: "Enterprise SEO",
                        path: "/services/enterprise-seo/",
                    },
                    {
                        label: "SaaS SEO",
                        path: "/services/saas-seo/",
                    },
                    {
                        label: "Technical SEO",
                        path: "/services/technical-seo/",
                    },
                ],
            },
            {
                title: "Digital & Performance Marketing",
                path: "/services/digital-marketing/",
                items: [
                    {
                        label: "Performance Marketing",
                        path: "/services/performance-marketing/",
                    },
                    {
                        label: "Google Ads",
                        path: "/services/google-ads/",
                    },
                    {
                        label: "LinkedIn Ads",
                        path: "/services/linkedin-ads/",
                    },
                    {
                        label: "Social Media Marketing",
                        path: "/services/social-media-marketing/",
                    },
                ],
            },
        ],
    },

    // {
    //   name: "Services",
    //   path: "/services/",
    //   submenu: [
    //     {
    //       title: "Marketing Strategy & GTM",
    //       path: "/services/marketing-strategy-gtm/",
    //       items: [
    //         { label: "B2B Marketing Strategy", path: "/services/marketing-strategy/b2b-marketing" },
    //         { label: "Go-to-Market Strategy", path: "/services/go-to-market-strategy/" },
    //         // { label: "Marketing Consulting", path: "/services/marketing-consulting/" },
    //         { label: "Market Research", path: "/services/market-research/" },
    //         { label: "Competitor Analysis", path: "/services/competitor-analysis/" },
    //         // { label: "ICP Development", path: "/services/icp-development/" },
    //         // { label: "Buyer Persona Development", path: "/services/buyer-persona-development/" },
    //         // { label: "Positioning Strategy", path: "/services/positioning-strategy/" },
    //         // { label: "Market Entry Strategy", path: "/services/market-entry-strategy/" },
    //         // { label: "International GTM", path: "/services/international-gtm/" },
    //         // { label: "Marketing Roadmap", path: "/services/marketing-roadmap/" },
    //         // { label: "Fractional CMO", path: "/services/fractional-cmo/" },
    //       ],
    //     },
    //     {
    //       title: "Website Development & Digital Experience",
    //       path: "/services/website-development/",
    //       items: [
    //         { label: "B2B Website Development", path: "/services/b2b-website-development/" },
    //         { label: "Corporate Website Development", path: "/services/corporate-website-development/" },
    //         { label: "SaaS Website Development", path: "/services/saas-website-development/" },
    //         { label: "Ecommerce Website Development", path: "/services/ecommerce-website-development/" },
    //         // { label: "Enterprise Website Development", path: "/services/enterprise-website-development/" },
    //         // { label: "WordPress Development", path: "/services/wordpress-development/" },
    //         // { label: "Custom Website Development", path: "/services/custom-website-development/" },
    //         // { label: "Website Redesign", path: "/services/website-redesign/" },
    //         // { label: "Landing Page Development", path: "/services/landing-page-development/" },
    //         // { label: "UI/UX Design", path: "/services/ui-ux-design/" },
    //         // { label: "Website Maintenance", path: "/services/website-maintenance/" },
    //         // { label: "Website Performance Optimization", path: "/services/website-performance-optimization/" },
    //       ],
    //     },
    //     {
    //       title: "SEO & AI Search Visibility",
    //       path: "/services/seo-ai-search-visibility/",
    //       items: [
    //         { label: "B2B SEO", path: "/services/b2b-seo/" },
    //         { label: "Enterprise SEO", path: "/services/enterprise-seo/" },
    //         { label: "SaaS SEO", path: "/services/saas-seo/" },
    //         { label: "Technical SEO", path: "/services/technical-seo/" },
    //         // { label: "On-Page SEO", path: "/services/on-page-seo/" },
    //         // { label: "Off-Page SEO", path: "/services/off-page-seo/" },
    //         // { label: "International SEO", path: "/services/international-seo/" },
    //         // { label: "Programmatic SEO", path: "/services/programmatic-seo/" },
    //         // { label: "SEO Audit", path: "/services/seo-audit/" },
    //         // { label: "Keyword Research", path: "/services/keyword-research/" },
    //         // { label: "Generative Engine Optimization", path: "/services/generative-engine-optimization/" },
    //         // { label: "Answer Engine Optimization", path: "/services/answer-engine-optimization/" },
    //         // { label: "ChatGPT Search Optimization", path: "/services/chatgpt-search-optimization/" },
    //         // { label: "Google AI Overviews Optimization", path: "/services/google-ai-overviews-optimization/" },
    //         // { label: "Perplexity Optimization", path: "/services/perplexity-optimization/" },
    //         // { label: "AI Brand Visibility", path: "/services/ai-brand-visibility/" },
    //       ],
    //     },
    //     {
    //       title: "Digital & Performance Marketing",
    //       path: "/services/digital-performance-marketing/",
    //       items: [
    //         { label: "Performance Marketing", path: "/services/performance-marketing/" },
    //         { label: "Google Ads", path: "/services/google-ads/" },
    //         { label: "LinkedIn Ads", path: "/services/linkedin-ads/" },
    //         { label: "Social Media Marketing", path: "/services/social-media-marketing/" },
    //         // { label: "Meta Ads", path: "/services/meta-ads/" },
    //         // { label: "B2B Digital Marketing", path: "/services/b2b-digital-marketing/" },
    //         // { label: "PPC Management", path: "/services/ppc-management/" },
    //         // { label: "Content Marketing", path: "/services/content-marketing/" },
    //         // { label: "Email Marketing", path: "/services/email-marketing/" },
    //         // { label: "Digital PR", path: "/services/digital-pr/" },
    //         // { label: "Online Reputation Management", path: "/services/online-reputation-management/" },
    //         // { label: "Conversion Rate Optimization", path: "/services/conversion-rate-optimization/" },
    //       ],
    //     },

    //   ],
    // },

    // {
    //     name: "Insights",
    //     path: "/insights/",
    //     submenu: [
    //         {
    //             title: "Marketing, SEO & Growth Insights",
    //             items: [
    //                 { label: "SEO", path: "/insights/seo/" },
    //                 { label: "Technical SEO", path: "/insights/technical-seo/" },
    //                 { label: "On-Page SEO", path: "/insights/on-page-seo/" },
    //                 { label: "Programmatic SEO", path: "/insights/programmatic-seo/" },
    //             ],
    //         },
    //         {
    //             title: "Technology, Sales & Business Insights",
    //             items: [
    //                 { label: "Marketing Automation", path: "/insights/marketing-automation/" },
    //                 { label: "CRM Automation", path: "/insights/crm-automation/" },
    //                 { label: "Product Marketing", path: "/insights/product-marketing/" },
    //                 { label: "Business Growth", path: "/insights/business-growth/" },
    //             ],
    //         },
    //     ],
    // },

    // {
    //   name: "Industries",
    //   path: "/industries/",
    //   submenu: [
    //     {
    //       title: "Technology & IT",
    //       items: [
    //         { label: "IT Services & Consulting", path: "/industries/it-services-consulting/" },
    //         { label: "FinTech", path: "/industries/fintech/" },
    //         { label: "MarTech", path: "/industries/martech/" },
    //         { label: "Software & SaaS", path: "/industries/saas-software/" },
    //         // { label: "AI & Emerging Technology", path: "/industries/ai-emerging-technology/" },

    //         // { label: "HealthTech", path: "/industries/healthtech/" },
    //         // { label: "EdTech", path: "/industries/edtech/" },
    //         // { label: "Cybersecurity", path: "/industries/cybersecurity/" },
    //         // { label: "Cloud Services", path: "/industries/cloud-services/" },
    //       ],
    //     },
    //     {
    //       title: "Manufacturing & Engineering",
    //       items: [
    //         { label: "Industrial Manufacturing", path: "/industries/industrial-manufacturing/" },
    //         { label: "Engineering & EPC", path: "/industries/engineering-epc/" },
    //         { label: "Industrial Automation", path: "/industries/industrial-automation/" },
    //         { label: "Machinery & Equipment", path: "/industries/machinery-equipment/" },
    //         // { label: "Electronics Manufacturing", path: "/industries/electronics-manufacturing/" },
    //         // { label: "Automotive & Mobility", path: "/industries/automotive-mobility/" },
    //         // { label: "Construction & Infrastructure", path: "/industries/construction-infrastructure/" },
    //         // { label: "Energy & Utilities", path: "/industries/energy-utilities/" },
    //       ],
    //     },
    //     {
    //       title: "Finance, Healthcare & Education",
    //       items: [
    //         { label: "Banking & Financial Services", path: "/industries/banking-financial-services/" },
    //         { label: "Insurance", path: "/industries/insurance/" },
    //         { label: "Healthcare & Life Sciences", path: "/industries/healthcare-life-sciences/" },
    //         { label: "Pharmaceuticals", path: "/industries/pharmaceuticals/" },
    //         // { label: "Medical Devices", path: "/industries/medical-devices/" },
    //         // { label: "Education & EdTech", path: "/industries/education-edtech/" },
    //         // { label: "Professional Training", path: "/industries/professional-training/" },
    //       ],
    //     },
    //     {
    //       title: "Commerce & Business",
    //       items: [
    //         { label: "Ecommerce & Digital Commerce", path: "/industries/ecommerce/" },
    //         { label: "Retail & Consumer Brands", path: "/industries/retail-consumer-brands/" },
    //         { label: "Real Estate & Property", path: "/industries/real-estate/" },
    //         { label: "Logistics & Supply Chain", path: "/industries/logistics-supply-chain/" },
    //         // { label: "Travel & Hospitality", path: "/industries/travel-hospitality/" },
    //         // { label: "Food, Beverage & Agriculture", path: "/industries/food-beverage-agriculture/" },
    //         // { label: "Professional & Business Services", path: "/industries/professional-business-services/" },
    //       ],
    //     },
    //   ],
    // },

    // {
    //   name: "Solutions",
    //   path: "/solutions/",
    //   submenu: [
    //     {
    //       title: "Lead Generation & Demand Generation",
    //       items: [
    //         { label: "B2B Lead Generation", path: "/solutions/b2b-lead-generation/" },
    //         { label: "Qualified Lead Generation", path: "/solutions/qualified-lead-generation/" },
    //         { label: "Inbound Lead Generation", path: "/solutions/inbound-lead-generation/" },
    //         { label: "Outbound Lead Generation", path: "/solutions/outbound-lead-generation/" },
    //         { label: "Lead Qualification", path: "/solutions/lead-qualification/" },
    //         { label: "Lead Scoring", path: "/solutions/lead-scoring/" },
    //         { label: "B2B Demand Generation", path: "/solutions/b2b-demand-generation/" },
    //         { label: "SaaS Demand Generation", path: "/solutions/saas-demand-generation/" },
    //         { label: "Enterprise Demand Generation", path: "/solutions/enterprise-demand-generation/" },
    //         { label: "Pipeline Generation", path: "/solutions/pipeline-generation/" },
    //         { label: "Demand Capture", path: "/solutions/demand-capture/" },
    //         { label: "Lead Nurturing", path: "/solutions/lead-nurturing/" },
    //       ],
    //     },
    //     {
    //       title: "Marketing & Digital Transformation",
    //       items: [
    //         { label: "Marketing Transformation", path: "/solutions/marketing-transformation/" },
    //         { label: "Marketing Operations", path: "/solutions/marketing-operations/" },
    //         { label: "Marketing Automation", path: "/solutions/marketing-automation/" },
    //         { label: "CRM Transformation", path: "/solutions/crm-transformation/" },
    //         { label: "Digital Transformation", path: "/solutions/digital-transformation/" },
    //         { label: "AI Adoption", path: "/solutions/ai-adoption/" },
    //         { label: "Workflow Automation", path: "/solutions/workflow-automation/" },
    //         { label: "Website Growth", path: "/solutions/website-growth/" },
    //         { label: "Website Conversion Growth", path: "/solutions/website-conversion-growth/" },
    //         { label: "SEO & AI Visibility", path: "/solutions/seo-ai-visibility/" },
    //         { label: "Organic Search Growth", path: "/solutions/organic-search-growth/" },
    //         { label: "AI Search Visibility", path: "/solutions/ai-search-visibility/" },
    //         { label: "GEO & AEO", path: "/solutions/geo-aeo/" },
    //       ],
    //     },
    //     {
    //       title: "Business Growth & Revenue Optimization",
    //       items: [
    //         { label: "Sales Pipeline Growth", path: "/solutions/sales-pipeline-growth/" },
    //         { label: "Sales Intelligence", path: "/solutions/sales-intelligence/" },
    //         { label: "Customer Acquisition", path: "/solutions/customer-acquisition/" },
    //         { label: "CAC Optimization", path: "/solutions/cac-optimization/" },
    //         { label: "Multichannel Acquisition", path: "/solutions/multichannel-acquisition/" },
    //         { label: "Ecommerce Growth", path: "/solutions/ecommerce-growth/" },
    //         { label: "Ecommerce Revenue Growth", path: "/solutions/ecommerce-revenue-growth/" },
    //         { label: "Customer Retention", path: "/solutions/customer-retention/" },
    //         { label: "Product Launch Strategy", path: "/solutions/product-launch-strategy/" },
    //         { label: "International Expansion", path: "/solutions/international-expansion/" },
    //         { label: "Global Market Entry", path: "/solutions/global-market-entry/" },
    //         { label: "Brand Authority & Thought Leadership", path: "/solutions/brand-authority/" },
    //         { label: "Revenue Growth", path: "/solutions/revenue-growth/" },
    //         { label: "Business Scaling", path: "/solutions/business-scaling/" },
    //         { label: "Market Expansion", path: "/solutions/market-expansion/" },
    //         { label: "Business Development", path: "/solutions/business-development/" },
    //       ],
    //     },
    //   ],
    // },


    // {
    //   name: "Technology",
    //   path: "/technology/",
    //   submenu: [
    //     {
    //       title: "Marketing, Sales & Analytics Technology",
    //       items: [
    //         { label: "CRM Platforms", path: "/technology/crm-platforms/" },
    //         { label: "HubSpot", path: "/technology/hubspot/" },
    //         { label: "Salesforce", path: "/technology/salesforce/" },
    //         { label: "Zoho CRM", path: "/technology/zoho-crm/" },
    //         { label: "Microsoft Dynamics 365", path: "/technology/microsoft-dynamics-365/" },

    //         { label: "Sales Intelligence", path: "/technology/sales-intelligence/" },
    //         { label: "Apollo.io", path: "/technology/apollo-io/" },
    //         { label: "ZoomInfo", path: "/technology/zoominfo/" },
    //         { label: "Lusha", path: "/technology/lusha/" },

    //         { label: "Marketing Automation", path: "/technology/marketing-automation/" },
    //         { label: "HubSpot Marketing Hub", path: "/technology/hubspot-marketing-hub/" },
    //         { label: "Marketo", path: "/technology/marketo/" },
    //         { label: "Zoho Campaigns", path: "/technology/zoho-campaigns/" },

    //         { label: "Analytics", path: "/technology/analytics/" },
    //         { label: "Google Analytics 4", path: "/technology/google-analytics-4/" },
    //         { label: "Looker Studio", path: "/technology/looker-studio/" },
    //         { label: "Zoho Analytics", path: "/technology/zoho-analytics/" },

    //         { label: "SEO Platforms", path: "/technology/seo-platforms/" },
    //         { label: "SEMrush", path: "/technology/semrush/" },
    //         { label: "Search Atlas", path: "/technology/search-atlas/" },
    //         { label: "Google Search Console", path: "/technology/google-search-console/" },

    //         { label: "Advertising Platforms", path: "/technology/advertising-platforms/" },
    //         { label: "Google Ads", path: "/technology/google-ads/" },
    //         { label: "LinkedIn Ads", path: "/technology/linkedin-ads/" },
    //         { label: "Meta Ads", path: "/technology/meta-ads/" },
    //       ],
    //     },
    //     {
    //       title: "AI, Development & Integration Technology",
    //       items: [
    //         { label: "AI Technology", path: "/technology/ai-technology/" },
    //         { label: "AI Agents", path: "/technology/ai-agents/" },
    //         { label: "Large Language Models", path: "/technology/large-language-models/" },
    //         { label: "AI Workflows", path: "/technology/ai-workflows/" },
    //         { label: "AI Content Systems", path: "/technology/ai-content-systems/" },

    //         { label: "Ecommerce Platforms", path: "/technology/ecommerce-platforms/" },
    //         { label: "Shopify", path: "/technology/shopify/" },
    //         { label: "WooCommerce", path: "/technology/woocommerce/" },
    //         { label: "Magento", path: "/technology/magento/" },
    //         { label: "BigCommerce", path: "/technology/bigcommerce/" },

    //         { label: "CMS Platforms", path: "/technology/cms-platforms/" },
    //         { label: "WordPress", path: "/technology/wordpress/" },
    //         { label: "Webflow", path: "/technology/webflow/" },
    //         { label: "Headless CMS", path: "/technology/headless-cms/" },

    //         { label: "Integration & Automation", path: "/technology/integration-automation/" },
    //         { label: "API Integrations", path: "/technology/api-integrations/" },
    //         { label: "Workflow Automation", path: "/technology/workflow-automation/" },
    //         { label: "Data Synchronization", path: "/technology/data-synchronization/" },
    //         { label: "System Integration", path: "/technology/system-integration/" },
    //         { label: "Business Process Automation", path: "/technology/business-process-automation/" },
    //       ],
    //     },
    //   ],
    // },

    // {
    //   name: "Locations",
    //   path: "/locations/",
    // },

    {
        name: "Insights",
        path: "/insights/",
        submenu: [
            {
                title: "Marketing, SEO & Growth Insights",
                items: [
                    // { label: "B2B Marketing", path: "/insights/b2b-marketing/" },
                    // { label: "B2B Marketing Strategy", path: "/insights/b2b-marketing-strategy/" },
                    // { label: "B2B Marketing Trends", path: "/insights/b2b-marketing-trends/" },
                    // { label: "B2B Marketing Best Practices", path: "/insights/b2b-marketing-best-practices/" },

                    // { label: "GTM Strategy", path: "/insights/gtm-strategy/" },
                    // { label: "Go-to-Market Planning", path: "/insights/go-to-market-planning/" },
                    // { label: "Market Entry", path: "/insights/market-entry/" },
                    // { label: "Product Launch Strategy", path: "/insights/product-launch-strategy/" },

                    // { label: "Website Strategy", path: "/insights/website-strategy/" },
                    // { label: "Website UX", path: "/insights/website-ux/" },
                    // { label: "Website Conversion", path: "/insights/website-conversion/" },
                    // { label: "Website Growth", path: "/insights/website-growth/" },

                    { label: "SEO", path: "#" },
                    { label: "Technical SEO", path: "/insights/#/" },
                    { label: "On-Page SEO", path: "/insights/3/" },
                    // { label: "Off-Page SEO", path: "/insights/off-page-seo/" },
                    { label: "Programmatic SEO", path: "/insights/#/" },

                    // { label: "AI Search & GEO", path: "/insights/ai-search-geo/" },
                    // { label: "Generative Engine Optimization", path: "/insights/generative-engine-optimization/" },
                    // { label: "Answer Engine Optimization", path: "/insights/answer-engine-optimization/" },
                    // { label: "AI Search Trends", path: "/insights/ai-search-trends/" },

                    // { label: "Demand Generation", path: "/insights/demand-generation/" },
                    // { label: "Lead Generation", path: "/insights/lead-generation/" },
                    // { label: "Pipeline Development", path: "/insights/pipeline-development/" },
                    // { label: "Lead Nurturing", path: "/insights/lead-nurturing/" },

                    // { label: "Ecommerce Growth", path: "/insights/ecommerce-growth/" },
                    // { label: "Ecommerce SEO", path: "/insights/ecommerce-seo/" },
                    // { label: "Ecommerce Conversion", path: "/insights/ecommerce-conversion/" },
                    // { label: "Ecommerce Retention", path: "/insights/ecommerce-retention/" },

                    // { label: "Real Estate Marketing", path: "/insights/real-estate-marketing/" },
                    // { label: "Property Marketing", path: "/insights/property-marketing/" },
                    // { label: "Real Estate SEO", path: "/insights/real-estate-seo/" },
                    // { label: "Property Lead Generation", path: "/insights/property-lead-generation/" },
                ],
            },
            {
                title: "Technology, Sales & Business Insights",
                items: [
                    { label: "Marketing Automation", path: "/insights/#/" },
                    { label: "CRM Automation", path: "/insights/#/" },
                    { label: "Product Marketing", path: "/insights/#/" },
                    { label: "Business Growth", path: "/insights/#/" },

                    // { label: "Marketing Automation", path: "/insights/marketing-automation/" },
                    // { label: "CRM Automation", path: "/insights/crm-automation/" },
                    // { label: "Email Automation", path: "/insights/email-automation/" },
                    // { label: "Workflow Automation", path: "/insights/workflow-automation/" },

                    // { label: "ABM", path: "/insights/abm/" },
                    // { label: "ABM Strategy", path: "/insights/abm-strategy/" },
                    // { label: "Account Targeting", path: "/insights/account-targeting/" },
                    // { label: "Sales Intelligence", path: "/insights/sales-intelligence/" },

                    // { label: "CRM & MarTech", path: "/insights/crm-martech/" },
                    // { label: "CRM Strategy", path: "/insights/crm-strategy/" },
                    // { label: "CRM Integration", path: "/insights/crm-integration/" },
                    // { label: "Marketing Technology", path: "/insights/marketing-technology/" },

                    // { label: "Product Marketing", path: "/insights/product-marketing/" },
                    // { label: "Product Positioning", path: "/insights/product-positioning/" },
                    // { label: "Product Launch", path: "/insights/product-launch/" },
                    // { label: "Product Messaging", path: "/insights/product-messaging/" },

                    // { label: "Business Growth", path: "/insights/business-growth/" },
                    // { label: "Business Expansion", path: "/insights/business-expansion/" },
                    // { label: "Revenue Growth", path: "/insights/revenue-growth/" },
                    // { label: "Business Scaling", path: "/insights/business-scaling/" },

                    // { label: "International Marketing", path: "/insights/international-marketing/" },
                    // { label: "Global Marketing", path: "/insights/global-marketing/" },
                    // { label: "Market Localization", path: "/insights/market-localization/" },
                    // { label: "International GTM", path: "/insights/international-gtm/" },
                ],
            },
        ],
    },

    {
        name: "About Us",
        path: "/about",
    },

    {
        name: "Resources",
        path: "/resources",
    },

    {
        name: "Contact Us",
        path: "/contact",
    },

    // {
    //   name: "More",
    //   path: "#",
    //   submenu: [
    //     {
    //       title: "",
    //       items: [
    //         { label: "Resources", path: "#" },
    //         { label: "About Us", path: "/about" },
    //         { label: "Contact", path: "/contact" },
    //       ],
    //     },
    //   ],
    // },

];

export default menuData;














// {
//   name: "Marketing Strategy & Go-to-Market",
//   path: "/services/marketing-strategy",
//   submenu: [
//     {
//       title: "Cluster Pages",
//       items: [
//         { label: "B2B Marketing Strategy", path: "/services/marketing-strategy/b2b-marketing-strategy" },
//         { label: "Go-to-Market Strategy", path: "/services/marketing-strategy/go-to-market-strategy" },
//         { label: "Marketing Consulting", path: "/services/marketing-strategy/marketing-consulting" },
//         { label: "Market Research", path: "/services/marketing-strategy/market-research" },
//         { label: "Competitor Analysis", path: "/services/marketing-strategy/competitor-analysis" },
//         { label: "ICP Development", path: "/services/marketing-strategy/icp-development" },
//         { label: "Buyer Persona Development", path: "/services/marketing-strategy/buyer-persona-development" },
//         { label: "Positioning Strategy", path: "/services/marketing-strategy/positioning-strategy" },
//         { label: "Market Entry Strategy", path: "/services/marketing-strategy/market-entry-strategy" },
//         { label: "International GTM", path: "/services/marketing-strategy/international-gtm" },
//         { label: "Marketing Roadmap", path: "/services/marketing-strategy/marketing-roadmap" },
//         { label: "Fractional CMO", path: "/services/marketing-strategy/fractional-cmo" },
//       ],
//     },
//   ],
// },