import { Spin, Tabs, Tooltip } from "antd"
import classNames from "classnames"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat, formatMoney } from "core-common"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useEffect, useReducer, useState } from "react"
import { useTranslation } from "react-i18next"
import { ChartContactDashboard } from "./chart-contact-dashboard"
import { ChartCustomerDashboard } from "./chart-customer-dashboard"
import { ChartOrderDashboard } from "./chart-order-dashboard"
import { ChartRevenueDashboard } from "./chart-revenue-dashboard"
import { ReveueSlider } from "./sale-report/carousel-card-revenue"

export const ChartViewSaleDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        {
            key: 0,
        },
        {
            key: 1,
            label: t("revenue"),
            img: '/images/revenue.png'
        },
        {
            key: 2,
            label: t('total_order'),
            img: '/images/totalbag.png'

        },
        {
            key: 3,
            label: t('new_contact'),
            img: '/images/operator.png'
        },
        {
            key: 4,
            label: t('new_customer'),
            img: '/images/customer.png'
        },
    ]

    useEffect(() => {
        forceUpdate();
    }, [data.orderTotal, data.revenueTotal, data.contactTotal, data.customerTotal])

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ChartRevenueDashboard />
            case 2:
                return <ChartOrderDashboard />
            case 3:
                return <ChartContactDashboard />
            case 4:
                return <ChartCustomerDashboard />
            default:
                return null;
        }
    };

    return <div className="relative w-full min-w-0 px-3 h-[454px] border rounded flex flex-col space-y-3">
        <Tabs
            style={{ width: '100%' }}
            tabBarStyle={{ marginBottom: '0' }}
            activeKey={String(indexTab)}
            onChange={(value) => setActiveIndex(Number(value))}
            tabBarGutter={0}
            renderTabBar={() =>
                <div className="flex flex-row gap-x-3 items-center border-b text-gray-500">
                    {dataTab.map((item, index) =>
                        <div className="w-1/5" key={index}>
                            {item.key == 0 &&
                                <ReveueSlider />
                            }
                            {item.key != 0 && <button
                                key={index}
                                className={classNames("w-full flex flex-col justify-start py-2.5 border-b-[2px] ",
                                    { " border-green-400": item.key === indexTab },
                                    { " border-transparent": item.key !== indexTab }
                                )}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
                                    e.stopPropagation()
                                }}>
                                <div className={classNames("p-4 flex w-full h-[86px] justify-start relative font-medium text-lmd  space-x-2",
                                    { "bg-green-50": item.key === indexTab },
                                    { "bg-gray-50": item.key !== indexTab }
                                )}>
                                    <img src={item.img} className="w-[44px] h-[44px]" />
                                    <div className="w-full flex-1 flex flex-col justify-start items-start">
                                        <span>  {item.label} </span>
                                        {item.key == 1 &&
                                            <Tooltip title={currencyFormat(data.revenueTotal) + " " + CURRENCY_MONEY.VND}>
                                                <span className="text-xl font-medium text-black">{formatMoney(data.revenueTotal)}</span>
                                            </Tooltip>
                                        }
                                        {item.key == 2 &&
                                            <span className="text-xl font-medium text-black">{data.orderTotal}</span>
                                        }
                                        {item.key == 3 &&
                                            <span className="text-xl font-medium text-black">{data.contactTotal}</span>
                                        }
                                        {item.key == 4 &&
                                            <span className="text-xl font-medium text-black">{data.customerTotal}</span>
                                        }
                                    </div>
                                    {item.key == 3 &&
                                        <div className="absolute right-1 bottom-1">
                                            <Tooltip placement="topLeft" title={t("total_current_contact")}>
                                                <span className="text-xl font-medium text-gray-400">{data.totalCurrenLead}</span>
                                            </Tooltip>
                                        </div>
                                    }
                                    {item.key == 4 &&
                                        <div className="absolute right-1 bottom-1">
                                            <Tooltip placement="topLeft" title={t("total_current_customer")}>
                                                <span className="text-xl font-medium text-gray-400">{data.totalCurrenCustomer}</span>
                                            </Tooltip>
                                        </div>
                                    }
                                </div>
                            </button>}
                        </div>
                    )}
                </div>
            }
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    tab={item.label}
                    key={String(item.key)}
                >
                    {renderTab(item.key)}
                </Tabs.TabPane>
            )}
        </Tabs>
        {data.loadingAmount &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>
})