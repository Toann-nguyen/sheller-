import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useMemo, useState } from "react";
import { DashboardAPI, DashboardModel } from "../../../based/servers";
import { TimeType } from "./dashboard-context";

class DashboardSaleTimeFilter {
    id?: TimeType;
    start?: number;
    end?: number;
}

export class OverviewData {
    kpi?: {
        total: number;
        value: number;
    }
    real_revenue?: {
        total_value: number;
        value: number;
        percentage: number;
    };
    order?: {
        total: number;
        value: number;
    };
    contact?: {
        total: number;
        customer: number;
        percentage: number;
    };
    call?: {
        total: number;
        value: number;
    };
}

export class RevenueData {
    date?: string;
    order_count?: number;
    revenue?: number;
    goal?: number;
}

export class RankingSaleModel {
    user_id?: number;
    fullname?: string;
    revenue?: number;
    avatar_image_id?: string;
    total_call?: number;
    total_chat?: number;
}

export class FilterDashboardSaleType {
    @observable timeDate: DashboardSaleTimeFilter = {
        id: TimeType.THIS_MONTH,
        start: moment().add(-30, 'day').valueOf(),
        end: moment().valueOf(),
    }
    @observable warehouse_id?: number = undefined
    @observable pos_id?: number = undefined
    @observable owarehouse_id?: number = undefined


    constructor() {
        makeObservable(this);
    }
}

export class DataDashboardSaleContext {
    @observable data: DashboardModel[] = [];
    @observable filter?: FilterDashboardSaleType = new FilterDashboardSaleType();
    @observable overviewData: OverviewData = new OverviewData();
    @observable revenues: RevenueData[] = [];
    @observable rankingData: RankingSaleModel[] = [];
    @observable levelPotentialsLead: number[] = [];
    @observable levelPotentialsCustomer: number[] = [];
    @observable loading: boolean = false;
    constructor() {
        makeObservable(this);
    }

}

export type DashboardSaleContextType = {
    data: DataDashboardSaleContext;
    onRefresh: () => void;
    getLevelPotentialLead: () => void;
    getLevelPotentialCustomer: () => void;
}

export const DashboardSaleContext = createContext<DashboardSaleContextType>(
    {
        data: new DataDashboardSaleContext(),
        onRefresh: () => { },
        getLevelPotentialLead: () => { },
        getLevelPotentialCustomer: () => { },
    }
)

export function useDashboardSaleContext(): DashboardSaleContextType {
    return useContext(DashboardSaleContext)
}

interface Iprop {
    children?: React.ReactNode;

}

export const DashboardSaleContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderDashboardSaleContext()

    return <DashboardSaleContext.Provider value={value}>
        {children}
    </DashboardSaleContext.Provider>
})

const useProviderDashboardSaleContext = (): DashboardSaleContextType => {
    const [data] = useState<DataDashboardSaleContext>(new DataDashboardSaleContext())

    const getOverviewData = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start).format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end).format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.getOverview(param);
        if (res.Status) {
            data.overviewData = res.Data.data;
        }
    }

    const getRevenueSale = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start).format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end).format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.getRevenueSale(param);
        if (res.Status) {
            data.revenues = res.Data.data;
        }
    }

    const getRankingSale = async () => {
        let param = {
            start_date: moment(data.filter?.timeDate.start).format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end).format('YYYY-MM-DD'),
        }
        let res = await DashboardAPI.getRanking(param);
        if (res.Status) {
            data.rankingData = res.Data.data;
        }
    }

    const getLevelPotentialLead = async () => {
        let res = await DashboardAPI.getLevelPotential({ type: "lead" });
        if (res.Status) {
            data.levelPotentialsLead = res.Data.data;
        }
    }

    const getLevelPotentialCustomer = async () => {
        let res = await DashboardAPI.getLevelPotential({ type: "customer" });
        if (res.Status) {
            data.levelPotentialsCustomer = res.Data.data;
        }
    }

    useMemo(async () => {
        data.loading = true;
        await Promise.all([
            getOverviewData(),
            getRevenueSale(),
            getRankingSale(),
            getLevelPotentialLead(),
            getLevelPotentialCustomer(),
        ]);
        data.loading = false;
    }, [data.filter?.timeDate.start, data.filter?.timeDate.end])

    const onRefresh = () => {

    }

    return {
        data: data,
        onRefresh,
        getLevelPotentialLead,
        getLevelPotentialCustomer,
    }
}