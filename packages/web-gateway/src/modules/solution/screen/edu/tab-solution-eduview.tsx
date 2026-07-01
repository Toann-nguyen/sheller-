import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabSolutionContainer } from "src/base/base-temp/base-tab-solution"
import { ContentTabSolutionEduView } from "../../container/edu/content-tab-solution-eduview"

export const TabSolutionEduViewScreen = () => {
    const { t, } = useTranslation("tab-solution-edu-view", { keyPrefix: "header" });

    return <>
        <TabSolutionContainer route="solution/edu" title={t("edu_overview")} />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentTabSolutionEduView />
    </>
}