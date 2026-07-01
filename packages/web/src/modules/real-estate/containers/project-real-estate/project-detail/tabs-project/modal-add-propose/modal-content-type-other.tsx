import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CurrentPolicies } from "./common/current-policies";
import { ListProposeForOther } from "./list-propose-for-other";

export const ModalAddProposeContentTypeOther = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [tabActive, setTabActive] = useState(1);
  const dataTab1 = [
    {
      id: 1,
      name: t("current_policy"),
    },
    {
      id: 2,
      name: t("new_propose"),
    }
  ]

  const renderTab = (id) => {
    switch (id) {
      case 1:
        return <CurrentPolicies />
      case 2:
        return <ListProposeForOther />
      default:
        return undefined
    }
  }

  return (
    <>
       <Tabs
        hideAdd
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
        onChange={(index) => setTabActive(Number(index))}
        tabBarGutter={0}
        activeKey={String(tabActive)}
        destroyInactiveTabPane={true}
      >
        {dataTab1.map((item, index) =>
          <Tabs.TabPane
            tab={
              <div className={classNames('flex flex-row items-center space-x-1 px-4')}>
                <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
              </div>
            }
            key={String(item.id)}
          >
            {renderTab(item.id)}
          </Tabs.TabPane>
        )}
      </Tabs>
    </>
  )
})
