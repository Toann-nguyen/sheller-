import { useTranslation } from "react-i18next"
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen"

export const SuportSolutionDigitalCOnversition = () => {
    const [t,] = useTranslation("tab-solution-digital-conversition", { keyPrefix: "header" })

    return <SuportScreenContainer solution={true} app={t("digital_conversition")} route="solution/digital" title={t("digital_conversition")} />
} 