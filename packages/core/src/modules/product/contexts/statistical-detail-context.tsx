import { computed, makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useState } from "react";
import { ProductAPI, SellingOutputModel, VendorImportProportionModel } from "../../../based/servers";

export enum TimeTypeProductDetail {
    TODAY = "TODAY",
    YESTERDAY = "YESTERDAY",
    THIS_WEEK = "THIS_WEEK",
    LAST_WEEK = "LAST_WEEK",
    THIS_MONTH = "THIS_MONTH",
    LAST_30_DAYS = "LAST_30_DAYS",
    LAST_60_DAYS = "LAST_60_DAYS",
    OTHER = "OTHER"
}
class StatisticalProductDetailTimeFilter {
    id?: TimeTypeProductDetail;
    start?: number;
    end?: number;
}

export class FilterStatisticalProductDetailType {
    @observable timeDate: StatisticalProductDetailTimeFilter = {
        id: TimeTypeProductDetail.THIS_MONTH,
        start: moment().startOf('month').valueOf(),
        end: moment().endOf('month').valueOf(),
    }
    @observable product_id?: number = undefined

    @computed get timeDayRangeRecentAmount() {
        const startDate = moment(this.timeDate.start)
        const endDate = moment(this.timeDate.end)
        return endDate.diff(startDate, 'days');
    }
    constructor() {
        makeObservable(this);
    }
}

class ValueModel {
    date!: string;
    value!: number
}



export class DataStatisticalProductDetailContext {
    @observable data: any[] = [];

    @observable filter?: FilterStatisticalProductDetailType = new FilterStatisticalProductDetailType();
    @observable periodConvertion: number[] = []
    @observable importProportion: VendorImportProportionModel[] = []
    @observable sellingOutput: SellingOutputModel[] = []
    constructor() {
        makeObservable(this);
    }
}

export type StatisticalProductDetailContextType = {
    data: DataStatisticalProductDetailContext;
    onRefresh: () => void;
    getDataImportProportion: () => Promise<any>
    getDataSellingOutput: () => Promise<any>
}

export const StatisticalProductDetailContext = createContext<StatisticalProductDetailContextType>(
    {
        data: new DataStatisticalProductDetailContext(),
        onRefresh: () => { },
        getDataImportProportion: async () => { },
        getDataSellingOutput: async () => { }
    }
)

export function useStatisticalProductDetailContext(): StatisticalProductDetailContextType {
    return useContext(StatisticalProductDetailContext)
}

interface Iprop {
    children?: React.ReactNode;
    product_id?: number
}

export const StatisticalProductDetailContextProvider = observer(({ children, product_id }: Iprop) => {
    const value = useProviderStatisticalProductDetailContext({ product_id })

    return <StatisticalProductDetailContext.Provider value={value}>
        {children}
    </StatisticalProductDetailContext.Provider>
})

const useProviderStatisticalProductDetailContext = ({ product_id }): StatisticalProductDetailContextType => {
    const [data] = useState<DataStatisticalProductDetailContext>(new DataStatisticalProductDetailContext())
    const getDataImportProportion = async () => {
        let res = {
            data: [],
            message: "",
            status: false
        }
        let params = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
            product_id: product_id
        }
        let resApi = await ProductAPI.getImportProportion(params);
        if (resApi.Status) {
            res.data = resApi.Data.data;
            res.status = true;
            res.message = resApi.Message;
        }
        return res;
    }

    const getDataSellingOutput = async () => {
        let res = {
            data: [],
            message: "",
            status: false
        }
        let params = {
            start_date: moment(data.filter?.timeDate.start)?.format('YYYY-MM-DD'),
            end_date: moment(data.filter?.timeDate.end)?.format('YYYY-MM-DD'),
        }
        let resApi = await ProductAPI.getSellingOutput(product_id, params);
        if (resApi.Status) {
            res.data = resApi.Data.data;
            res.status = true;
            res.message = resApi.Message;
        }
        return res;
    }
    
    const onRefresh = () => {

    }

    return {
        data: data,
        onRefresh,
        getDataImportProportion,
        getDataSellingOutput,
    }
}