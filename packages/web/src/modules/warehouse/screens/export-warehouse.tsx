import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { REASON_EXPORT_TYPE } from 'core-model';
import { ManagementExportWarehousesProvider, useManagementExportWarehousesContext } from 'core-modules';
import { useState } from 'react';
import { ExportWarehouseHeaderContainer } from '../containers/export-warehouse/export-warehouse-header';
import { ListingExportWarehouse } from '../containers/export-warehouse/listing-export-warehouse';

export const ExportWarehouseScreen = observer(() => {

    return (
        <ManagementExportWarehousesProvider>
            <ListData />
        </ManagementExportWarehousesProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'export_list' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementExportWarehousesContext()
    const dataTab = [
        {
            id: [REASON_EXPORT_TYPE.ALL],
            name: t("all"),
        },
        {
            id: [REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER],
            name: t("transition"),
        },
        {
            id: [REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER, REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR],
            name: t("export_customer"),
        },
        {
            id: [REASON_EXPORT_TYPE.REASON_TYPE_PACKING],
            name: t("packing"),
        },
        {
            id: [REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING],
            name: t("fix_error_other"),
        },
        {
            id: [REASON_EXPORT_TYPE.REASON_TYPE_OTHER],
            name: t("other"),
        }
    ]
    const renderTab = (types) => {
        return <ListingExportWarehouse types={types} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ExportWarehouseHeaderContainer />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})