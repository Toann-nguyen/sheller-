import { Tabs } from "antd";
import classNames from "classnames";
import { WarehouseProductContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectWarehouseProductDetail } from "./dropdown-select-warehouse-product-detail/dropdown-select-warehouse-product-detail";
import { TableWareHouseHistoryProductDetail } from "./table-ware-house-history-product-detail";
import { TableWareHouseInProductDetail } from "./table-ware-house-in-product-detail";

interface Iprops {
    context: any
}

export const TabsWareHouseProductDetail = observer(({ context }: Iprops) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    const { data, filter, onRefresh } = useContext(context) as WarehouseProductContextType;

    const dataTab = [
        {
            key: 0,
            label: t('inventory'),
        },
        {
            key: 1,
            label: t('warehouse_history'),
        }
    ]
    const renderTab = (index: number) => {
        if (index === 0) {
            return <TableWareHouseInProductDetail context={context} />
        }
        if (index === 1) {
            return <TableWareHouseHistoryProductDetail />


        }
        return null
    }


    return (
        <div className="mx-3 py-2 border border-gray-100 ">
            <div className="w-full min-h-[200px] flex flex-col">
                <Tabs
                    hideAdd
                    style={{ minHeight: 0 }}
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => {
                        setActiveIndex(Number(index));
                    }}
                    renderTabBar={() =>
                        <div className="flex flex-row items-center justify-between">
                            <div className="flex flex-row items-center">
                                {dataTab.map((item, index) =>
                                    <button
                                        key={String(item.key)}
                                        className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                                        onClick={(e) => {
                                            setActiveIndex(item.key)
                                            e.stopPropagation()
                                        }}>
                                        <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-lmd", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                                            <span className="w-full  flex flex-col justify-center">{item.label}</span>
                                        </div>
                                    </button>
                                )}
                            </div>
                            {
                                activeIndex === 1 && <DropdownSelectWarehouseProductDetail
                                    onSelect={warehouse => {
                                        filter.warehouse_id = warehouse.id
                                        onRefresh()
                                    }}
                                    warehouseId={filter.warehouse_id}
                                    clear={() => {
                                        filter.warehouse_id = undefined
                                        onRefresh()
                                    }}
                                />
                            }
                        </div>
                    }
                    activeKey={String(activeIndex)}
                    moreIcon={false}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane tab={t('list')} key={String(item.key)}>
                            <div className="h-full w-full">
                                {renderTab(item.key)}
                            </div>
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>

        </div >
    )

})

const EmptyDataWarehouseProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    return (
        <div className="flex items-center justify-center text-gray-500 h-[116px]">
            {t('no_information')}
        </div>
    )
}
)