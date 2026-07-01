import { useTranslation } from "react-i18next"
import { BaseProductSolutionScreen } from "../../../../base/base-temp/base-product-solution-screen"

export const ProductSolutionDigitalConvScreen = () => {
    const [tH,] = useTranslation("tab-solution-health-facilities", { keyPrefix: "header" })
    const [t,] = useTranslation("tab-solution-digital-conversition", { keyPrefix: "header" })

    return <BaseProductSolutionScreen description={tH("desc_prod")!} route='solution/digital' title={t("digital_conversition")} />
}