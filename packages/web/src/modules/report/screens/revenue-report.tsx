import { isNullOrUndefined } from "core-common";
import { RevenueReportContextProvider, useRevenueReportContext } from "core-modules";
import { REVENUE_REPORT_CHART_VIEW_TYPE } from "core-server";
import { observer } from "mobx-react";
import { ChartRevenueByCustomer } from "../containers/revenua-report/chart/chart-revenue-by-customer";
import { ChartRevenueByCustomerGroup } from "../containers/revenua-report/chart/chart-revenue-by-customer-group";
import { ChartRevenueByTime } from "../containers/revenua-report/chart/chart-revenue-by-time";
import { ChartRevenueByUser } from "../containers/revenua-report/chart/chart-revenue-by-user";
import { RevenueChartFilter } from "../containers/revenua-report/filter-rrevenue-chart";
import { HeaderRevenua } from "../containers/revenua-report/header";
import { TableRevenueByCustomer } from "../containers/revenua-report/table/table-revenue-by-customer";
import { TableRevenueByCustomerGroup } from "../containers/revenua-report/table/table-revenue-by-customer-group";
import { TableRevenueByTime } from "../containers/revenua-report/table/table-revenue-by-time";
import { TableRevenueByUser } from "../containers/revenua-report/table/table-revenue-by-user";

export const RevenuaReportScreen = observer(() => {

    return <RevenueReportContextProvider>
        <ListData />
    </RevenueReportContextProvider>

})

const ListData = observer(() => {
    const { data } = useRevenueReportContext()

    return <div className="flex flex-col w-full h-full overflow-y-auto">
        <HeaderRevenua />
        <RevenueChartFilter />
        <div className="w-full px-5 pt-5 pb-3">
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME &&
                <ChartRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id &&
                <ChartRevenueByUser />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id &&
                <ChartRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer &&
                <ChartRevenueByCustomer />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer &&
                <ChartRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id) &&
                <ChartRevenueByCustomerGroup />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id) &&
                <ChartRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT &&
                1
            }

        </div>
        <div className="w-full">
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME &&
                <TableRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id &&
                <TableRevenueByUser />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id &&
                <TableRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer &&
                <TableRevenueByCustomer />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer &&
                <TableRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id) &&
                <TableRevenueByCustomerGroup />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id) &&
                <TableRevenueByTime />
            }
            {data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT &&
                1
            }
        </div>
    </div>
})