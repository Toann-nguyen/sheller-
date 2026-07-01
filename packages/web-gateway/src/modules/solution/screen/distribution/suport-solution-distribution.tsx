import { useTranslation } from "react-i18next"
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen"

export const SuportSolutionDistribution = () => {
    const [t,] = useTranslation("tab-solution-distribution", { keyPrefix: "header" })

    return <SuportScreenContainer solution={true} route={"solution/distribution"} app={t("distributed_network")} title={t("distributed_network")} />
} 