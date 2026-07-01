import { Tabs } from "antd";
import classNames from "classnames";
import { MiningApprosalModel } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabHistoryApprovalMining } from "src/modules/real-estate/components/mining-approsal/common/tab-history-approval-mining";
import { TabNewProposeMiningDetail } from "src/modules/real-estate/components/mining-approsal/common/tab-new-propose-mining-detail";


interface IProps {
  data?: MiningApprosalModel
}

export const TabsApprovalMiningContent = observer(({ data }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [tabActive, setTabActive] = useState(1);
  const dataTab = [
    {
      id: 1,
      name: t("new_propose"),
    },
    {
      id: 2,
      name: t("mining_history"),
    }
  ]

  const renderTab = (id) => {
    switch (id) {
      case 1:
        return <TabNewProposeMiningDetail item={data} />
      case 2:
        return <TabHistoryApprovalMining id={data?.project_id} />
      default:
        return undefined
    }
  }


  return <Tabs
    hideAdd
    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
    onChange={(index) => setTabActive(Number(index))}
    tabBarGutter={0}
    activeKey={String(tabActive)}
    destroyInactiveTabPane={true}
  >
    {dataTab.map((item, index) =>
      <Tabs.TabPane
        tab={
          <div className={classNames('flex flex-row items-center space-x-1 px-4 ')}>
            <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
          </div>
        }
        key={String(item.id)}

      >
        {renderTab(item.id)}
      </Tabs.TabPane>
    )}
  </Tabs>
})
