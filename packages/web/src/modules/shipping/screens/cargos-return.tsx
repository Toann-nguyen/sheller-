import { Tabs } from 'antd';
import classNames from 'classnames';
import { INVENTORY_IMPORT_STATUS } from 'core-model';
import { ManagementImportWarehousesProvider, useManagementImportWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GoodsReturnScreenHeader } from '../containers/cargo-return/goods-returns-screen-header';
import { ListImportBillForGoodsReturn } from '../containers/cargo-return/listing-import-bill';

export const CargoReturnScreen = observer(() => {

    return (
        <ManagementImportWarehousesProvider>
            <ListData />
        </ ManagementImportWarehousesProvider>
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementImportWarehousesContext()
    const dataTab = [
        {
            id: INVENTORY_IMPORT_STATUS.ALL,
            name: t("all"),
        },
        {
            id: INVENTORY_IMPORT_STATUS.STATUS_NEW,
            name: t("bill_new"),
        },
        {
            id: INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS,
            name: t("bill_inprogress"),
        },
        {
            id: INVENTORY_IMPORT_STATUS.STATUS_FINISHED,
            name: t("bill_complete"),
        },
        {
            id: INVENTORY_IMPORT_STATUS.STATUS_CANCELED,
            name: t("bill_cancel"),
        },
        {
            id: INVENTORY_IMPORT_STATUS.STATUS_DRAFT,
            name: t("darft"),
        },
    ]

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <GoodsReturnScreenHeader />
        <div className="w-full h-full flex flex-col">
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
                        {/* {renderTab(item.id)} */}
                        {/* {activeIndex === item.id && <ListImportBillForGoodsReturn status={item.id} />} */}
                        <ListImportBillForGoodsReturn status={item.id} />
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})