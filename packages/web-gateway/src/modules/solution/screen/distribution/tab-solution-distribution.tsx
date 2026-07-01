import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabSolutionContainer } from "../../../../base/base-temp/base-tab-solution"
import { ContentTabSolutionDistribution } from "../../container/distribution/content-tab-solution-distribution"

export const TabSolutionDistributionScreen = () => {
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "header" })

    return <>
        <TabSolutionContainer title={t("distributed_network")} route="solution/distribution" />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentTabSolutionDistribution />
    </>


}
