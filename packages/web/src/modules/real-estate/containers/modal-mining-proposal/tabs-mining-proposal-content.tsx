import { Tabs } from "antd";
import classNames from "classnames";
import { MiningApprosalModel } from "core-model";
import { useCreateMiningApprosalContext } from "core-modules";
import { STEP_CREATE_MINING } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { TabApproverSurvey } from "src/modules/real-estate/containers/modal-mining-proposal/tab-approver-survey";
import { TabNewPropose } from "src/modules/real-estate/containers/modal-mining-proposal/tab-new-propose";
import { TabMiningHistory } from "../../components/mining-approsal/common/tab-mining-history";

interface IProps {
  data?: MiningApprosalModel;
}

enum TAB_CREATE_MINING {
  NEW_PROPOSE = 1,
  APPROVER = 2,
  MINING_HISTORY = 3
}

export const TabsMiningProposalContent = observer(({ data }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const { stepCreate } = useCreateMiningApprosalContext();
  const [tabActive, setTabActive] = useState(() => (
    stepCreate === STEP_CREATE_MINING.MAKE_BILL ? TAB_CREATE_MINING.NEW_PROPOSE : TAB_CREATE_MINING.APPROVER
  ));

  useEffect(() => {
    setTabActive(stepCreate === STEP_CREATE_MINING.MAKE_BILL ? TAB_CREATE_MINING.NEW_PROPOSE : TAB_CREATE_MINING.APPROVER)
  }, [stepCreate])
  const dataTab = [
    {
      id: TAB_CREATE_MINING.NEW_PROPOSE,
      name: t("new_propose"),
      display: [STEP_CREATE_MINING.MAKE_BILL]
    },
    {
      id: TAB_CREATE_MINING.APPROVER,
      name: t("approver"),
      display: [STEP_CREATE_MINING.APPROVAL]
    },
    {
      id: TAB_CREATE_MINING.MINING_HISTORY,
      name: t("mining_history"),
      display: [STEP_CREATE_MINING.MAKE_BILL, STEP_CREATE_MINING.APPROVAL]
    }
  ]

  const renderTab = (id) => {
    switch (id) {
      case TAB_CREATE_MINING.NEW_PROPOSE:
        return <TabNewPropose />
      case TAB_CREATE_MINING.APPROVER:
        return <TabApproverSurvey />
      case TAB_CREATE_MINING.MINING_HISTORY:
        return <TabMiningHistory />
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
    {dataTab?.filter(tab => tab.display?.includes(stepCreate)).map((item, index) =>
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
