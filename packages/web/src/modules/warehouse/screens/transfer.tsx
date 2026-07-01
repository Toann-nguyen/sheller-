import { Tabs } from "antd";
import classNames from "classnames";
import { TRANSFER_TYPE } from "core-model";
import { ManagementTransferWarehouseWarehousesProvider, useManagementTransferWarehouseWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListDataTransfer } from "../containers/transfer/list-data-transfer";
import { TransferWarehouseHeaderContainer } from "../containers/transfer/transfer-warehouse-header";
export const TransferScreen = observer(() => {
    return <ManagementTransferWarehouseWarehousesProvider>
        <ListData />
    </ManagementTransferWarehouseWarehousesProvider>
})
export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('transfer');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementTransferWarehouseWarehousesContext()
    const dataTab = [
        {
            id: TRANSFER_TYPE.ALL,
            name: t("all"),
        },
        {
            id: TRANSFER_TYPE.PRODUCT,
            name: t("product"),
        },
        {
            id: TRANSFER_TYPE.PACKAGE,
            name: t("package"),
        },
    ]
    const renderTab = (type) => {
        return <ListDataTransfer type={type} />
    }
    const handleCChangeActiveIndex = (index) => {
        setActiveIndex(index);
    };

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <TransferWarehouseHeaderContainer />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => handleCChangeActiveIndex(Number(index))}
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
