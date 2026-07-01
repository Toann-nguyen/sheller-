import { Tabs } from "antd";
import classNames from "classnames";
import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { ManagementPackingWarehousesProvider, useManagementPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListPackingWarehouse } from "../containers/warehouse-packing/list/packing-list-warehouse";
import { PackingWarehouseHeaderContainer } from "../containers/warehouse-packing/list/packing-warehouse-header";
export const WarehousePackingScreen = observer(() => {
  return <ManagementPackingWarehousesProvider>
    <ListData />
  </ManagementPackingWarehousesProvider>
})
export const ListData = observer(() => {
  const [t] = useTranslation('warehouse-packing', { keyPrefix: "list" });
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const { isCreateOrUpdate } = useManagementPackingWarehousesContext()
  const dataTab = [
    {
      id: WAREHOUSE_PACKING_TYPE.ALL,
      name: t("all"),
    },
    {
      id: WAREHOUSE_PACKING_TYPE.ORDER,
      name: t("order"),
    },
    {
      id: WAREHOUSE_PACKING_TYPE.COMBO,
      name: t("combo"),
    },
    {
      id: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT,
      name: t("new_product"),
    },
    {
      id: WAREHOUSE_PACKING_TYPE.OTHER,
      name: t("other"),
    },
  ]
  const renderTab = (type) => {
    return <ListPackingWarehouse type={type} />
  }

  return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
    <PackingWarehouseHeaderContainer />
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
