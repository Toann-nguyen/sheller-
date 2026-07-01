import { isNullOrUndefined } from "core-common";
import { useRevenueReportContext } from "core-modules";
import { REVENUE_REPORT_CHART_VIEW_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownButtonSelectCustomer, DropdownSelectCustomerGroup, DropdownSelectDatetimeType, DropdownSelectEmployeeDetailInfor, DropdownSelectFilterByDataInput, DropdownSelectPos } from "web-container";

type FilterList = "user" | "customer" | "pos" | "dateTime" | "customer_group" | "product"

export const RevenueChartFilter = observer(() => {
    const { t, } = useTranslation("revenue-report");
    const { data, onRefresh } = useRevenueReportContext()
    const [listFilter, setShowFilterList] = useState<FilterList[]>(
        [
            "pos",
            "dateTime",
        ]
    )

    const dataTypeReport = [
        {
            key: REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME,
            label: t('in_time')
        },
        {
            key: REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER,
            label: t('in_employee')
        },
        {
            key: REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER,
            label: t('in_customer')
        },
        {
            key: REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP,
            label: t('in_group_customer')
        },
        // {
        //     key: REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT,
        //     label: t('in_product')
        // },
    ]

    const onChangeFilter = (key) => {
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME) {
            setShowFilterList([
                "pos",
                "dateTime",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id) {
            setShowFilterList([
                "user",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id) {
            setShowFilterList([
                "user",
                "dateTime",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer) {
            setShowFilterList([
                "customer",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer) {
            setShowFilterList([
                "customer",
                "dateTime",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id)) {
            setShowFilterList([
                "customer_group",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id)) {
            setShowFilterList([
                "customer_group",
                "dateTime",
            ])
        }
        if (key == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            setShowFilterList([
                "product",
            ])
        }
    }

    const reFresher = () => {
        onChangeFilter(data.swithMode)
        onRefresh()
    }

    const matchSetShow = (setList: FilterList) => {
        let match = false
        match = listFilter.some(item => item == setList)
        return match
    }

    const showFilter = (setList) => {
        let show = false
        if (matchSetShow(setList)) {
            show = true
        }
        return show
    }

    return (
        <div className="flex w-full h-[52px] justify-between items-center p-3 border-b border-gray-100">
            <div className="space-x-1 flex font-medium">
                {showFilter("pos") && <DropdownSelectPos
                    onSelect={pos => {
                        data.filter!.pos_id = pos.id
                        reFresher()
                    }}
                    posId={data.filter!.pos_id}
                    clear={() => {
                        data.filter.pos_id = undefined
                        reFresher()
                    }}
                />}
                {showFilter("user") && <DropdownSelectEmployeeDetailInfor
                    onSelect={user => {
                        data.filter!.user_id = user.id
                        reFresher()
                    }}
                    userId={data.filter!.user_id}
                    clear={() => {
                        data.filter.user_id = undefined
                        reFresher()
                    }}
                />}
                {showFilter("customer") && <DropdownButtonSelectCustomer
                    onSelect={customer => {
                        data.filter!.customer = customer
                        reFresher()
                    }}
                    customer={data.filter!.customer}
                    clear={() => {
                        data.filter.customer = undefined
                        reFresher()
                    }}
                />}
                {showFilter("customer_group") && <DropdownSelectCustomerGroup
                    onSelect={customer_group => {
                        data.filter!.customer_group_id = customer_group.id;
                        reFresher()
                    }}
                    customerGroupId={data.filter!.customer_group_id}
                    clear={() => {
                        data.filter.customer_group_id = undefined
                        reFresher()
                    }}
                />}
            </div>
            <div className="flex space-x-10">
                {showFilter("dateTime") && <DropdownSelectDatetimeType
                    type={data.dateTimeType}
                    onSelectTypeFilter={type => data.dateTimeType = type}
                />}
                <div className="flex space-x-3 items-center">
                    <span className="text-gray-500">{t("type_report")}</span>
                    <DropdownSelectFilterByDataInput
                        menus={dataTypeReport}
                        onSelect={key => {
                            data.swithMode = key as REVENUE_REPORT_CHART_VIEW_TYPE
                            onChangeFilter(key)
                            reFresher()
                        }}
                        defaultSelectedKeys={data.swithMode}
                        keySelected={data.swithMode}
                    />
                </div>
            </div>
        </div>
    )
})