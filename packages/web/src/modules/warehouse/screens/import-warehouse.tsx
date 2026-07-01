import { Tabs } from 'antd';
import classNames from 'classnames';
import { REASON_IMPORT_TYPE } from 'core-model';
import { ManagementImportWarehousesProvider, useManagementImportWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImportWarehouseHeaderContainer } from '../containers/import-warehouse/import-warehouse-header';
import { ListImport } from '../containers/import-warehouse/list-import';

export const ImportWarehouseScreen = observer(() => {

    return (
        <ManagementImportWarehousesProvider>
            <ListData />
        </ManagementImportWarehousesProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementImportWarehousesContext()
    const dataTab = [
        {
            id: [REASON_IMPORT_TYPE.ALL],
            name: t("all"),
        },
        {
            id: [REASON_IMPORT_TYPE.REASON_TYPE_DEFAULT],
            name: t("plan"),
        },
        {
            id: [REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT],
            name: t("transition"),
        },
        {
            id: [REASON_IMPORT_TYPE.REASON_TYPE_RETURN_PRODUCT],
            name: t("import_rollback"),
        },
        {
            id: [REASON_IMPORT_TYPE.REASON_TYPE_PACKING],
            name: t("import_pack"),
        },
        {
            id: [REASON_IMPORT_TYPE.REASON_TYPE_OTHER],
            name: t("other"),
        }
    ]
    const renderTab = (types) => {
        return <ListImport types={types} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ImportWarehouseHeaderContainer />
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
});
