import { useTranslation } from "react-i18next"
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen"

export const SuportSolutionHealthFacilities = () => {
    const [t,] = useTranslation("tab-solution-health-facilities", { keyPrefix: "header" })

    return <SuportScreenContainer solution={true} route={"solution/health"} app={t("medical")} title={t("medical")} />
} 