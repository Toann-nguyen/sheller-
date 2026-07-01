import { ManagementInventoryWarehousesProvider, useManagementInventoryWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { INVENTORY_REASON_TYPE } from 'core-model';
import { useState } from 'react';
import { InventoryWarehouseHeaderContainer } from '../containers/inventory/inventory-warehouse-header';
import { ListtingInventory } from '../containers/inventory/listing-inventory-warehouse';

export const InventoryScreen = observer(() => {

    return (
        <ManagementInventoryWarehousesProvider>
            <ListData />
        </ManagementInventoryWarehousesProvider >
    );
});
export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate, filter } = useManagementInventoryWarehousesContext()
    const dataTab = [
        {
            id: INVENTORY_REASON_TYPE.ALL,
            name: t("all"),
        },
        {
            id: INVENTORY_REASON_TYPE.REASON_PODUCT,
            name: t("check_by_product"),
        },
        {
            id: INVENTORY_REASON_TYPE.REASON_POSITION,
            name: t("check_by_position"),
        },
        {
            id: INVENTORY_REASON_TYPE.REASON_ORDER,
            name: t("check_by_order"),
        },
        {
            id: INVENTORY_REASON_TYPE.REASON_TRANSFER,
            name: t("check_by_transit_require"),
        },
    ]
    const renderTab = (type) => {
        return <ListtingInventory type={type} />
    }

    const handleCChangeActiveIndex = (index) => {
        setActiveIndex(index);
    };



    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <InventoryWarehouseHeaderContainer />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => {
                    handleCChangeActiveIndex(Number(index));
                }}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center space-x-1 h-2 px-2'>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})

