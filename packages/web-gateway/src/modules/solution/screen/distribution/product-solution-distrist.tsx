import { useTranslation } from "react-i18next"
import { BaseProductSolutionScreen } from "../../../../base/base-temp/base-product-solution-screen"

export const ProductSolutionDistristScreen = () => {
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "features" })

    return <BaseProductSolutionScreen description={t("desc")!} route='solution/distribution' title={t("header")} />
}