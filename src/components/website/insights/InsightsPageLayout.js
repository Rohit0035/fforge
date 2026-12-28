import InsightsHero from "./sections/InsightsHero";
import InsightsOverview from "./sections/InsightsOverview";
import InsightsContent from "./sections/InsightsContent";
import InsightsCTA from "./sections/InsightsCTA";

const InsightsPageLayout = ({ insight }) => {
    if (!insight) return null;

    return (
        <>
            <InsightsHero data={insight} />

            <InsightsOverview data={insight.introduction} />

            <InsightsContent
                sections={insight.sections}
                conclusion={insight.conclusion}
            />

            <InsightsCTA data={insight.cta} />
        </>
    );
};

export default InsightsPageLayout;