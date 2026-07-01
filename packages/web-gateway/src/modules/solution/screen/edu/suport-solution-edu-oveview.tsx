import { useTranslation } from "react-i18next"
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen"

export const SuportSolutionEduOverview = () => {
    const [t,] = useTranslation("tab-solution-edu-view", { keyPrefix: "header" })

    return <SuportScreenContainer solution={true} route={"solution/edu"} app={t("edu_overview")} title={t("edu_overview")} />
} 