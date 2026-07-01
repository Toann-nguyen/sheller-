import { Tabs } from "antd";
import classNames from "classnames";
import { WAREHOUSE_PACKING_REQUIREMENTS_TYPE } from "core-model";
import { ManagementPackingRequirementsWarehousesProvider, useManagementPackingRequirementsWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PackingRequirementsWarehouseHeaderContainer } from "../containers/packing-requirements-warehouse/packing-requirements-header-warehouse";
import { ListPackingRequirementsWarehouse } from "../containers/packing-requirements-warehouse/packing-requirements-list-warehouse";
export const PackingRequirementsSreen = observer(() => {
    return <ManagementPackingRequirementsWarehousesProvider>
        <ListData />
    </ManagementPackingRequirementsWarehousesProvider>
})
export const ListData = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementPackingRequirementsWarehousesContext()
    const dataTab = [
        {
            id: WAREHOUSE_PACKING_REQUIREMENTS_TYPE.ALL,
            name: t("all"),
        },
        {
            id: WAREHOUSE_PACKING_REQUIREMENTS_TYPE.NEW_PRODUCT,
            name: t("new_product"),
        },
        {
            id: WAREHOUSE_PACKING_REQUIREMENTS_TYPE.COMBO,
            name: t("combo"),
        },
        {
            id: WAREHOUSE_PACKING_REQUIREMENTS_TYPE.WAIT_APPROVE,
            name: t("wait_approve"),
        },

    ]
    const renderTab = (type) => {
        return <ListPackingRequirementsWarehouse type={type} />
    }
    const handleCChangeActiveIndex = (index) => {
        setActiveIndex(index);
    };

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <PackingRequirementsWarehouseHeaderContainer />
        <div className="w-full h-full flex flex-col">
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
