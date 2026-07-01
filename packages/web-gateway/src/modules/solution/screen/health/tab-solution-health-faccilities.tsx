import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabSolutionContainer } from "../../../../base/base-temp/base-tab-solution"
import { ContentTabSolutionHealthFac } from "../../container/health/content-tab-solution-health-facilities"

export const TabSolutionHealthFacilitiesScreen = () => {
    const { t, } = useTranslation("tab-solution-health-facilities", { keyPrefix: "header" })

    return <>
        <TabSolutionContainer route="solution/health" title={t("medical")} />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentTabSolutionHealthFac />
    </>
}