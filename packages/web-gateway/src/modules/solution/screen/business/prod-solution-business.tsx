import { useTranslation } from "react-i18next"
import { BaseProductSolutionScreen } from "../../../../base/base-temp/base-product-solution-screen"

export const ProductSolutionBusniessScreen = () => {
    const [t,] = useTranslation("tab-solution-business", { keyPrefix: "header" })

    return <BaseProductSolutionScreen description={t("business_desc")!} route='solution/business' title={t("business")} />
}