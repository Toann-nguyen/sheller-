import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "../../../../base/base-temp/base-banner-tab"
import { TabSolutionContainer } from "../../../../base/base-temp/base-tab-solution"
import { ContentsSolutionBusiness } from "../../container/business/contents"

export const TabSolutionBusinessScreen = () => {
    const [t,] = useTranslation("tab-solution-business", { keyPrefix: "header" })

    return <>
        <TabSolutionContainer route="solution/business" title={t("business")} />
        <BaseContentBannerTab header={t("header")} description={t("desc")} />
        <ContentsSolutionBusiness />
    </>


}