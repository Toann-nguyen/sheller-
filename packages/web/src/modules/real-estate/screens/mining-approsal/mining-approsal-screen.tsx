import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementMiningApprosalProvider, useManagementMiningApprosalContext } from "core-modules";
import { PROPS_MINING_APPROSAL_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { MiningApprosalHeader } from "src/modules/real-estate/components/mining-approsal/mining-approsal-header";
import { ListMiningApprosalContainer } from "src/modules/real-estate/containers/mining-approsal/list-mining-approsal-container";
interface IProps {
}

export const PropsMiningApprosalScreen = observer(() => {
  return <ManagementMiningApprosalProvider>
    <PropsMiningApprosalContainer />
  </ManagementMiningApprosalProvider>
})
export const PropsMiningApprosalContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { tabActive, setTabActive } = useManagementMiningApprosalContext();
  const dataTab = [
    {
      id: PROPS_MINING_APPROSAL_SCREEN.ALL,
      name: t("all"),
    },
    {
      id: PROPS_MINING_APPROSAL_SCREEN.WAITING,
      name: t("wait_for_approval"),
    },
    {
      id: PROPS_MINING_APPROSAL_SCREEN.AGREE,
      name: t("agree"),
    },
    {
      id: PROPS_MINING_APPROSAL_SCREEN.REFUSE,
      name: t("refuse"),
    },
    {
      id: PROPS_MINING_APPROSAL_SCREEN.CANCEL,
      name: t("cancel"),
    },
  ]

  const renderTab = (key) => {
    if (key == PROPS_MINING_APPROSAL_SCREEN.ALL) {
      return tabActive == key && <ListMiningApprosalContainer />
    }
    if (key === PROPS_MINING_APPROSAL_SCREEN.WAITING) {
      return tabActive == key && <ListMiningApprosalContainer tab={key} />
    }
    if (key === PROPS_MINING_APPROSAL_SCREEN.AGREE) {
      return tabActive == key && <ListMiningApprosalContainer tab={key} />
    }
    if (key === PROPS_MINING_APPROSAL_SCREEN.REFUSE) {
      return tabActive == key && <ListMiningApprosalContainer tab={key} />
    }
    if (key === PROPS_MINING_APPROSAL_SCREEN.CANCEL) {
      return tabActive == key && <ListMiningApprosalContainer tab={key} />
    }
    return undefined;
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <MiningApprosalHeader />
      <div className="w-full h-full flex flex-col overflow-y-auto">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
          onChange={(index) => setTabActive(Number(index) as PROPS_MINING_APPROSAL_SCREEN)}
          tabBarGutter={0}
          activeKey={String(tabActive)}
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === item.id })}>
                  <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
                </div>
              }
              key={String(item.id)}
            >
              <div className="flex flex-col h-full w-full">
                {renderTab(item.id)}
              </div>
            </Tabs.TabPane>
          )}
        </Tabs>
      </div>
    </div>
  );
})
