"use client";

import React from "react";

import IndustryHero from "./sections/IndustryHero";
import IndustryOverview from "./sections/IndustryOverview";
import IndustryChallenges from "./sections/IndustryChallenges";
import IndustrySolutions from "./sections/IndustrySolutions";
import IndustryOpportunities from "./sections/IndustryOpportunities";
import IndustryProcess from "./sections/IndustryProcess";
import IndustryWhyChooseUs from "./sections/IndustryWhyChooseUs";
import IndustryFAQ from "./sections/IndustryFAQ";
import IndustryCTA from "./sections/IndustryCTA";

const IndustryPageLayout = ({ industry }) => {
    return (
        <>
            <IndustryHero data={industry} />
            <IndustryOverview data={industry} />
            <IndustryChallenges data={industry} />
            <IndustrySolutions data={industry} />
            <IndustryOpportunities data={industry} />
            <IndustryProcess data={industry} />
            <IndustryWhyChooseUs data={industry} />
            <IndustryFAQ data={industry} />
            <IndustryCTA data={industry} />
        </>
    );
};

export default IndustryPageLayout;