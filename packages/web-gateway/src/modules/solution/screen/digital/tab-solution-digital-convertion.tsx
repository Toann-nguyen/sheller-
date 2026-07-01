import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "../../../../base/base-temp/base-banner-tab"
import { TabSolutionContainer } from "../../../../base/base-temp/base-tab-solution"
import { ContentTabSolutionDigiTalConversion } from "../../container/digital/content-tab-solution-digital-conversion"

export const TabSolutionDigitalConvertionScreen = () => {
    const [t,] = useTranslation("tab-solution-digital-conversition", { keyPrefix: "header" })

    return <>
        <TabSolutionContainer route="solution/digital" title={t("digital_conversition")} />
        <BaseContentBannerTab header={t("header")} header2={t("header1")!} description={t("desc")} />
        <ContentTabSolutionDigiTalConversion />
    </>

}