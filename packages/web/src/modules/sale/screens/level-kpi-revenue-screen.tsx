import { LevelKPIProvider } from "core-modules";
import { observer } from "mobx-react";
import { HeaderLevelKPIRevenue } from "../components/level-kpi-revenue/header-level-kpi-revenue";
import { LevelKPIRevenueContainer } from "../containers/level-kpi-revenue/level-kpi-revenue-container";

interface IProps {
}

export const LevelKPIRevenueScreen = observer(({ }: IProps) => {
    return <LevelKPIProvider>
        <div className="w-full h-full flex flex-col">
            <HeaderLevelKPIRevenue />
            <LevelKPIRevenueContainer />
        </div>
    </LevelKPIProvider>
})