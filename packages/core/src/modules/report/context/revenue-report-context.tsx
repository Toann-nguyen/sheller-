
import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { isNullOrUndefined } from "../../../based/common";
import { DataRevenueChartModel, REVENUE_REPORT_CHART_VIEW_TYPE, ReportAPI, RevenueReportChartDataModel } from "../../../based/servers";

export type RevenueReportContextType = {
    data: RevenueReportChartDataModel;
    onRefresh: () => void
}

export const RevenueReportContext = createContext<RevenueReportContextType>({
    data: new RevenueReportChartDataModel(),
    onRefresh: () => { }
});

export function useRevenueReportContext(): RevenueReportContextType {
    return useContext(RevenueReportContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const RevenueReportContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderRevenueContext();

    return <RevenueReportContext.Provider value={value}>
        {children}
    </RevenueReportContext.Provider>;
});

const useProviderRevenueContext = (): RevenueReportContextType => {
    const [data, setData] = useState<RevenueReportChartDataModel>(new RevenueReportChartDataModel());

    useEffect(() => {
        initData();
    }, []);

    const initData = async () => {
        let param: any = {
            start_date: data.filter?.start?.format('YYYY-MM-DD'),
            end_date: data.filter?.end?.format('YYYY-MM-DD'),
            view_mode: undefined,
            pos_id: undefined,
            user_id: undefined,
            customer_id: undefined,
            customer_group_id: undefined
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME
            param.pos_id = data.filter?.pos_id
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME
            param.customer_id = data.filter?.customer.id
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id)) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id)) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME
            param.customer_group_id = data.filter?.customer_group_id
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME
            param.user_id = data.filter.user_id
        }
        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            param.view_mode = REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT
        }

        let res = await ReportAPI.listSaleReport(param);
        if (res.Status) {
            data.dataRevenueChart = res.Data.data.map(item => {
                let p = new DataRevenueChartModel();
                p.order_date = item.order_date
                p.user_id = item.user_id
                p.customer_id = item.customer_id
                p.customer_group_id = item.customer_group_id

                p.order_count = Math.round(Number(item.order_count))
                p.product_price_amount = Math.round(Number(item.product_price_amount))
                p.total_cost = Math.round(Number(item.total_cost))
                p.tax_amount = Math.round(Number(item.tax_amount))
                p.shipping_fee_amount = Math.round(Number(item.shipping_fee_amount))
                p.total_revenue = Math.round(Number(item.total_revenue))
                p.gross_profit = Math.round(Number(item.gross_profit))

                p.user_name = item.user_name
                p.customer_name = item.customer_name
                p.customer_group_name = item.customer_group_name
                return p
            })
        }
    }

    return {
        data: data,
        onRefresh: initData
    };
}
