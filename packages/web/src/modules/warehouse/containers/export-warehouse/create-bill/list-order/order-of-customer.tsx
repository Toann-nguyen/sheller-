import { Dropdown, Tabs } from "antd"
import classNames from "classnames"
import { currencyFormat } from "core-common"
import { INVENTORY_EXPORT_STATUS } from "core-model"
import { OrderOfCustomerUsecase, useCreateExportWarehousesContext } from "core-modules"
import { ExportOrderExtends, ExtenSaleOrderItem, IOrder } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import React, { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { OrderOfCustomerItem } from "src/modules/warehouse/components/export-warehouse/create-items/order-of-customer-item"
import { ButtonIcon, IconBase, Loading } from "web-components"

interface Iprop {
    customerType?: "lead" | "customer"
}


export const OrderOfCustomer = observer((props: Iprop) => {
    const { data } = useCreateExportWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [filterTextDefault, setFilterTextDefault] = useState<number>(1)
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [indexTab, setActiveIndex] = useState(1)
    const [indexPage, setIndexPage] = useState(1)
    const pageSizeRef = React.useRef<number>(3);
    const totalRef = React.useRef<number>(0)

    let pageSizeTemp = pageSizeRef.current * indexPage;
    if (pageSizeRef.current * indexPage >= totalRef.current) {
        pageSizeTemp = totalRef.current;
    }

    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSizeRef.current - pageSizeRef.current;
    }
    const onPrev = React.useCallback(async () => {
        if (indexPage === 1) return
        setIndexPage((indexPage) => indexPage - 1)
        onFetchData(true)
    }, [indexPage])

    const onNext = React.useCallback(async () => {
        if (totalRef.current <= indexPage * pageSizeRef.current) return
        setIndexPage((indexPage) => indexPage + 1)
        onFetchData(true)
    }, [indexPage])

    useMemo(async () => {
        if (!data.customer?.id) {
            data.orders = [];
            return;
        }
        let start_date = moment().add(-1, 'month').format('DD-MM-YYYY');
        let end_date = moment().format('DD-MM-YYYY');
        if (filterTextDefault) {
            start_date = moment().add(-filterTextDefault, 'month').format('DD-MM-YYYY');
            end_date = moment().format('DD-MM-YYYY');
        }
        let filter = {
            start_date,
            end_date,
            page: indexPage,
            page_size: pageSizeRef.current,
            lead_id: props.customerType === "lead" ? data.customer?.id : undefined,
            customer_id: props.customerType === "customer" ? data.customer?.id : undefined

        }
        const uc = new OrderOfCustomerUsecase()
        const res = await uc.getOrderOfCustomerById(filter)
        if (res.Status) {
            data.orders = res.Data.data;
            totalRef.current = res.Data.total_by_filter;
            onFetchData(false)
        } else {
            onFetchData(false)
        }
    }, [data.customer?.id, filterTextDefault, indexPage, props.customerType])

    const items: any = [
        {
            key: 6,
            label: `6 ${t("recent_month")}`
        },
        {
            key: 3,
            label: `3 ${t("recent_month")}`
        },
        {
            key: 1,
            label: `1 ${t("recent_month")}`
        },
    ];

    const handClickFilter = (value) => {
        setFilterTextDefault(Number(value.key))
        onFetchData(true)
    }

    const onToggleSelect = (item: IOrder) => {
        let newItem = Object.assign(new ExportOrderExtends(),
            {
                ...item, sales_order_items: item.sales_order_items?.map(sale =>
                    Object.assign(new ExtenSaleOrderItem(), sale
                    ))
            })
        if (data.orders_selected.find(x => x.id === item.id)) {
            data.orders_selected = data.orders_selected.filter(x => x.id !== item.id);
        } else {
            data.orders_selected = [...data.orders_selected, newItem];
        }
    }

    const handleSelectAll = () => {
        if (data.orders_selected.length > 0) {
            data.orders_selected = [];
        } else {
            data.orders_selected = data.orders.map(item => {
                let newItem = Object.assign(new ExportOrderExtends(),
                    {
                        ...item, sales_order_items: item.sales_order_items?.map(sale =>
                            Object.assign(new ExtenSaleOrderItem(), sale
                            ))
                    })
                return newItem
            });
        }
    }

    const dataTab = [
        {
            key: 1,
            label: t('export_orders'),
        },
        {
            key: 2,
            label: t('selected'),
        },
    ]

    const renderTab = (key) => {
        if (key === 1) {
            return <div className=" w-full">
                <div className="bg-gray-50 w-full px-3 h-[32px] flex flex-row justify-between items-center">
                    <button
                        disabled={data.step != INVENTORY_EXPORT_STATUS.STATUS_NEW}
                        onClick={() => handleSelectAll()}
                        className="text-blue-400 text-lxs underline cursor-pointer">{data.orders_selected.length == 0 ? t("select_all") : t("cancel_choose_all")}</button>
                    <div className="flex flex-row items-center">
                        <span className="text-lxs">{showIndexTemp} - {pageSizeTemp} {t("of")} {totalRef.current} {"order"}</span>
                        <ButtonIcon onClick={onPrev} icon="arrowleft" size={"xxs"} />
                        <ButtonIcon onClick={onNext} icon="arrowright" size={"xxs"} />
                    </div>
                </div>
                {!isFetchData ?
                    <>
                        {data?.orders?.length > 0 ?
                            data.orders.map((item, index) => (
                                <div className="border-b h-[48px]" key={index}>
                                    <OrderOfCustomerItem item={item}
                                        disabled={data.step != 1}
                                        isChecked={!!data.orders_selected.find(x => x.id === item.id)}
                                        onToggle={() => onToggleSelect(item)}
                                    />
                                </div>
                            ))
                            :
                            <div className="h-[calc(47px*3)] flex flex-col justify-center items-center" >
                                <span>{t("product_not_found")}</span>
                            </div>
                        }
                    </>
                    :
                    <div className="h-[calc(47px*3)] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                }
            </div>
        }
        if (key === 2) {
            return <div className="overflow-y-auto max-h-[calc(47px*3)] w-full">
                {data?.orders_selected?.length > 0 && data.orders_selected.map((item, index) => (
                    <OrderOfCustomerItem key={index} item={item}
                        disabled={data.step != 1}
                        isChecked={!!data.orders_selected.find(x => x.id === item.id)}
                        onToggle={() => onToggleSelect(item)}
                    />
                ))}
            </div>
        }
        return null
    }

    return (
        <div className="w-full">

            <div className="w-full p-2 flex flex-row justify-between items-center">
                <span className="text-lmd">{t("orders")}</span>
                <div className="flex flex-row justify-between items-center gap-2">
                    <IconBase icon="detail-3" size={"12px"} />
                    <Dropdown
                        disabled={data.step != INVENTORY_EXPORT_STATUS.STATUS_NEW}
                        menu={{
                            items,
                            onClick: (value) => handClickFilter(value)
                        }}>
                        <button className="border-none p-0">
                            <span>{items.find(x => x?.key === filterTextDefault)?.label}</span>
                            <IconBase icon="arrowdown" size={"12px"} />
                        </button>
                    </Dropdown>
                </div>
            </div>
            {(data.step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS || data.step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) &&
                <div className="overflow-y-auto max-h-[calc(47px*3)] w-full">
                    {data?.orders_selected?.length > 0 && data.orders_selected.map((item, index) => (
                        <div className={classNames(
                            "w-full p-2 flex flex-row items-center justify-between"
                        )}>
                            <div className="flex flex-row space-x-2">
                                <div className="flex flex-col justify-center">
                                    <span className="text-medium font-medium text-lmd">{item.code}</span>
                                    <span className="text-lxs font-normal">{t("order_create_at")}:{moment(item.created_at).format('DD/MM/YYYY')}</span>
                                </div>
                            </div>
                            <span className="text-lmd font-normal pr-2"> {currencyFormat(item.value_total)}</span>
                            <span className="text-lxs font-normal">{item.status || "check"}</span>
                        </div>
                    ))}
                </div>
            }
            {(data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW || data.step == INVENTORY_EXPORT_STATUS.STATUS_DRAFT) &&
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: '0', height: 25 }}
                    activeKey={String(indexTab)}
                    onChange={(value) => setActiveIndex(Number(value))}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <span className={classNames('font-medium px-3', { "text-blue-600": item.key === indexTab })}>{item.label} {item.key === 2 ? `(${data.orders_selected.length})` : ""}</span>
                            }
                            key={String(item.key)}
                        >
                            <div className="min-h-[100px]">
                                {renderTab(item.key)}
                            </div>
                        </Tabs.TabPane>
                    )}
                </Tabs>
            }
        </div>

    )
})