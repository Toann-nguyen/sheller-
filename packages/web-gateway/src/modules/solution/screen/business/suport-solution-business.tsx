import { useTranslation } from "react-i18next"
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen"

export const SuportSolutionBusinessScreen = () => {
    const [t,] = useTranslation("tab-solution-business", { keyPrefix: "header" })

    return <SuportScreenContainer solution={true} app={t("business")} route="solution/business" title={t("business")} />
} 