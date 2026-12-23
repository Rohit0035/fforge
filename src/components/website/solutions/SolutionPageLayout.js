
"use client";

import React from "react";

import SolutionHero from "./sections/SolutionHero";
import SolutionOverview from "./sections/SolutionOverview";
import SolutionOutcomes from "./sections/SolutionOutcomes";
import SolutionCapabilities from "./sections/SolutionCapabilities";
import SolutionProcess from "./sections/SolutionProcess";
import SolutionFAQ from "./sections/SolutionFAQ";
import SolutionCTA from "./sections/SolutionCTA";

const SolutionPageLayout = ({ solution }) => {
    return (
        <>
            <SolutionHero data={solution.hero} />

            <SolutionOverview data={solution.overview} />

            <SolutionOutcomes data={solution.outcomes} />

            <SolutionCapabilities data={solution.capabilities} />

            <SolutionProcess data={solution.process} />

            <SolutionFAQ data={solution.faqs} />

            <SolutionCTA title={solution.title} />
        </>
    );
};

export default SolutionPageLayout;
