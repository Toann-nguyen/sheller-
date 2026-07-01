import { useTranslation } from "react-i18next"
import { BaseProductSolutionScreen } from "../../../../base/base-temp/base-product-solution-screen"

export const ProductSolutionHealthScreen = () => {
    const { t, } = useTranslation("tab-solution-health-facilities", { keyPrefix: "header" })

    return <BaseProductSolutionScreen description={t("desc_prod")!} route='solution/health' title={t("medical")} />
}