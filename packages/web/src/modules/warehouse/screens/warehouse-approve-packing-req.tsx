import { Tabs } from "antd";
import classNames from "classnames";
import { WAREHOUSE_APPROVE_PACKING_REQ_TYPE } from "core-model";
import { ManagementPackingRequirementsWarehousesProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ApprovePackingReqWarehouseHeaderContainer } from "../containers/approve-packing-req-warehouse/approve-packing-req-header-warehouse";
import { ListApprovePackingReqWarehouse } from "../containers/approve-packing-req-warehouse/approve-packing-req-list-warehouse";
export const ApprovePackingReqSreen = observer(() => {
    return <ManagementPackingRequirementsWarehousesProvider>
        <ListData />
    </ManagementPackingRequirementsWarehousesProvider>
})
export const ListData = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: WAREHOUSE_APPROVE_PACKING_REQ_TYPE.ALL,
            name: t("all"),
        },
        {
            id: WAREHOUSE_APPROVE_PACKING_REQ_TYPE.NEW_PRODUCT,
            name: t("new_product"),
        },
        {
            id: WAREHOUSE_APPROVE_PACKING_REQ_TYPE.COMBO,
            name: t("combo"),
        },
        {
            id: WAREHOUSE_APPROVE_PACKING_REQ_TYPE.WAIT_APPROVE,
            name: t("wait_approve"),
        }
    ]
    const renderTab = (type: WAREHOUSE_APPROVE_PACKING_REQ_TYPE) => {
        return <ListApprovePackingReqWarehouse type={type} />
    }


    return <div className={classNames("w-full h-full flex flex-col ")}>
        <ApprovePackingReqWarehouseHeaderContainer />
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
