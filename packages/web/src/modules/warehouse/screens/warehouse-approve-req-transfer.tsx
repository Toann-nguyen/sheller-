import { Tabs } from "antd";
import classNames from "classnames";
import { WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE } from "core-model";
import { ManagementTransferRequirementsWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ApproveReqTransferWarehouseHeaderContainer } from "../containers/approve-req-transfer-warehouse/header-approve-req-transfer-warehouse";
import { ListApproveReqTransferWarehouse } from "../containers/approve-req-transfer-warehouse/list-approve-req-transfer-warehouse";
export const ApproveReqTransferSreen = observer(() => {
    return <ManagementTransferRequirementsWarehousesProvider>
        <ListData />
    </ManagementTransferRequirementsWarehousesProvider>
})
export const ListData = observer(() => {
    const [t] = useTranslation('approve-request-transfer');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.ALL,
            name: t("all"),
        },
        {
            id: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.PRODUCT,
            name: t("product"),
        },
        {
            id: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.PACKAGE,
            name: t("package"),
        },
        {
            id: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.WAIT_APPROVE,
            name: t("wait_approve"),
        }

    ]
    const renderTab = (type) => {
        return <ListApproveReqTransferWarehouse type={type} />
    }


    return <div className={classNames("w-full h-full flex flex-col ")}>
        <ApproveReqTransferWarehouseHeaderContainer />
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
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})
