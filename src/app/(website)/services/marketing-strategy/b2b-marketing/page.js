"use client";

import ServiceHero from "@/components/website/servicessections/ServiceHero";
import SerheroIm from "@/assets/images/services/ser-hero-1.png"
import SerSolutionImg from "@/assets/images/services/ser-bs-1.jpg"

import ServiceOverview from "@/components/website/servicessections/ServiceOverview";
import {
    FaLightbulb,
    FaSearch,
    FaBullseye,
    FaCogs,
    FaChartLine,
    FaRocket,
    FaChartBar,
} from "react-icons/fa";
import ServiceBenefits from "@/components/website/servicessections/ServiceBenefits";
import ServiceProcess from "@/components/website/servicessections/ServiceProcess";
import ServiceSolutions from "@/components/website/servicessections/ServiceSolutions";
import ServiceFAQ from "@/components/website/servicessections/ServiceFAQ";
import ServiceCTA from "@/components/website/servicessections/ServiceCTA";

const ServicePage = () => {
    return (
        <>
            <ServiceHero
                breadcrumb={[
                    { label: "Home", link: "/" },
                    { label: "Services", link: "/services/" },
                    { label: "B2B Marketing Strategy" },
                ]}

                // badge="B2B MARKETING STRATEGY"

                title="B2B Marketing Strategy That Drives Business Growth"

                description="We help businesses build effective B2B marketing strategies, generate qualified leads, strengthen brand positioning and drive sustainable business growth."
                buttonText="Get Started"

                buttonLink="/contact/"

                features={[
                    "Lead Generation",
                    "Market Positioning",
                    "Revenue Growth",
                ]}

                image={SerheroIm}
                imageAlt="B2B Marketing Strategy"
            />


            <ServiceOverview
                label="B2B Marketing Strategy"
                title="Build Strong B2B Marketing Strategies That Drive Revenue"
                description="A successful B2B marketing strategy connects your business with the right decision-makers. We help businesses identify target audiences, understand buying journeys, strengthen brand positioning and develop data-driven marketing plans that generate qualified leads and accelerate business growth."
                cards={[
                    {
                        icon: FaBullseye,
                        title: "Target the Right Audience",
                        description: "Identify ideal customer profiles, understand business needs and connect with high-value decision-makers."
                    },
                    {
                        icon: FaLightbulb,
                        title: "Strategic Market Positioning",
                        description: "Differentiate your brand with compelling messaging, competitive insights and a clear go-to-market strategy."
                    },
                    {
                        icon: FaChartLine,
                        title: "Lead Generation & Revenue Growth",
                        description: "Build effective lead generation strategies, nurture prospects and turn business opportunities into long-term customers."
                    }
                ]}
            />


            <ServiceBenefits
                label="B2B Marketing Benefits"
                title="Why Choose Our B2B Marketing Strategy Services?"
                description="Build stronger business relationships, attract qualified prospects and create a marketing strategy focused on sustainable revenue growth."
                benefits={[
                    {
                        title: "Targeted Lead Generation",
                        description: "Reach the right businesses and decision-makers with targeted strategies that attract high-quality leads."
                    },
                    {
                        title: "Stronger Brand Positioning",
                        description: "Differentiate your business from competitors with clear messaging and a compelling value proposition."
                    },
                    {
                        title: "Better Customer Engagement",
                        description: "Build meaningful relationships with potential clients through relevant content and strategic communication."
                    },
                    {
                        title: "Improved Marketing ROI",
                        description: "Focus marketing investments on effective channels and campaigns that support measurable business goals."
                    },
                    {
                        title: "Sales & Marketing Alignment",
                        description: "Connect marketing activities with sales objectives to improve lead quality and conversion opportunities."
                    },
                    {
                        title: "Long-Term Business Growth",
                        description: "Develop scalable marketing strategies that strengthen customer relationships and support sustainable growth."
                    }
                ]}
            />

            <ServiceSolutions
                label="B2B Marketing Solutions"
                title="Our B2B Marketing Strategy Solutions"
                description="Explore our specialised B2B marketing solutions designed to help businesses reach decision-makers, generate qualified leads and build sustainable growth."
                image={SerSolutionImg}
                imageAlt="B2B marketing strategy solutions"
                solutions={[
                    {
                        icon: FaBullseye,
                        title: "B2B Audience Targeting",
                        description: "Identify ideal customer profiles, target key decision-makers and connect with businesses that match your offerings.",
                    },
                    {
                        icon: FaRocket,
                        title: "Go-to-Market Strategy",
                        description: "Develop effective market entry plans, product positioning and customer acquisition strategies.",
                    },
                    {
                        icon: FaChartBar,
                        title: "B2B Lead Generation",
                        description: "Attract potential business customers through targeted campaigns and effective lead generation strategies.",
                    }
                ]}
            />


            <ServiceProcess
                label="Our B2B Process"
                title="Our Strategic Approach to B2B Marketing Success"
                description="We follow a structured approach to help businesses reach the right audience, generate qualified leads and achieve measurable marketing results."
                steps={[
                    {
                        icon: FaSearch,
                        title: "Research & Analysis",
                        description: "Analyse your industry, competitors, ideal customer profiles and target market to identify growth opportunities."
                    },
                    {
                        icon: FaBullseye,
                        title: "Strategy Development",
                        description: "Create a focused B2B marketing strategy with clear positioning, messaging, objectives and channel selection."
                    },
                    {
                        icon: FaCogs,
                        title: "Implementation",
                        description: "Execute targeted marketing campaigns, lead generation initiatives and customer engagement activities."
                    },
                    {
                        icon: FaChartLine,
                        title: "Measure & Optimise",
                        description: "Track campaign performance, analyse results and continuously improve marketing strategies for better ROI."
                    }
                ]}
            />



            <ServiceFAQ
                label="HAVE QUESTIONS?"
                title="Frequently Asked Questions"
                description="Everything you need to know about our services, process, and how we help your business grow."
                faqs={[
                    {
                        question: "What services do you provide?",
                        answer: "We provide comprehensive digital marketing, website development, SEO, and business growth solutions tailored to your goals.",
                    },
                    {
                        question: "How long does it take to see results?",
                        answer: "The timeline depends on your project requirements and goals. We focus on building sustainable results through a structured approach.",
                    },
                    {
                        question: "Do you offer customized packages?",
                        answer: "Yes, we create customized service packages based on your business requirements, budget, and growth objectives.",
                    },
                    {
                        question: "How can I get started?",
                        answer: "Simply contact our team. We will understand your requirements and recommend the right solution for your business.",
                    },
                    {
                        question: "Do you provide ongoing support?",
                        answer: "Yes, we offer ongoing support and assistance to help maintain and improve your digital presence.",
                    },
                ]}
            />


            <ServiceCTA
                label="Grow Your Business"
                title="Ready to Accelerate Your B2B Business Growth?"
                description="Partner with FFORGE360 to build effective B2B marketing strategies, connect with the right decision-makers, generate qualified leads and turn business opportunities into long-term growth."
                buttonText="Discuss Your Project"
                buttonLink="/contact/"
            />

        </>
    );
};

export default ServicePage;