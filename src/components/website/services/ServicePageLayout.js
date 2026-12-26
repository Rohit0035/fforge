"use client";

import SerheroIm from "@/assets/images/services/ser-hero-1.png";
import SerSolutionImg from "@/assets/images/services/ser-bs-1.jpg";

import ServiceHero from "./sections/ServiceHero";
import ServiceOverview from "./sections/ServiceOverview";
import ServiceBenefits from "./sections/ServiceBenefits";
import ServiceSolutions from "./sections/ServiceSolutions";
import ServiceProcess from "./sections/ServiceProcess";
import ServiceFAQ from "./sections/ServiceFAQ";
import ServiceCTA from "./sections/ServiceCTA";

const ServicePageLayout = ({ service }) => {
    if (!service) return null;

    return (
        <>
            <ServiceHero
                breadcrumb={`Services / ${service.category} / ${service.name}`}
                title={service.hero.title}
                description={service.hero.description}
                buttonText="Let's Talk"
                buttonLink="/contact/"
                features={service.hero.features}
                image={SerheroIm}
                imageAlt={service.name}
            />

            <ServiceOverview
                label={service.overview.label}
                title={service.overview.title}
                description={service.overview.description}
                cards={service.overview.cards}
            />

            <ServiceBenefits
                label={service.benefits.label}
                title={service.benefits.title}
                description={service.benefits.description}
                benefits={service.benefits.benefits}
            />

            <ServiceSolutions
                label={service.solutions.label}
                title={service.solutions.title}
                description={service.solutions.description}
                image={SerSolutionImg}
                imageAlt={`${service.name} solutions`}
                solutions={service.solutions.solutions}
            />

            <ServiceProcess
                label={service.process.label}
                title={service.process.title}
                description={service.process.description}
                steps={service.process.steps}
            />

            <ServiceFAQ
                label={service.faqs.label}
                title={service.faqs.title}
                description={service.faqs.description}
                faqs={service.faqs.faqs}
            />

            <ServiceCTA
                label={service.cta.label}
                title={service.cta.title}
                description={service.cta.description}
                buttonText={service.cta.buttonText}
                buttonLink={service.cta.buttonLink}
            />
        </>
    );
};

export default ServicePageLayout;