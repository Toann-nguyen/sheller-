import { useTranslation } from "react-i18next"
import { BaseProductSolutionScreen } from "../../../../base/base-temp/base-product-solution-screen"

export const ProductSolutionOveviewScreen = () => {
    const { t, } = useTranslation("tab-solution-edu-view", { keyPrefix: "header" })

    return <BaseProductSolutionScreen description={t("desc")!} route='solution/edu' title={t("edu_overview")} />
}