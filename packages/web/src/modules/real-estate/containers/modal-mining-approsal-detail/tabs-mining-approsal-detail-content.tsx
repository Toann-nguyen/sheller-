import { Tabs } from "antd";
import classNames from "classnames";
import { MiningApprosalModel } from "core-model";
import { useCreateMiningApprosalContext } from "core-modules";
import { STEP_CREATE_MINING } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabHistoryApprovalMining } from "../../components/mining-approsal/common/tab-history-approval-mining";
import { TabNewProposeMiningDetail } from "../../components/mining-approsal/common/tab-new-propose-mining-detail";

interface IProps {
    data?: MiningApprosalModel;
}

enum TAB_CREATE_MINING {
    NEW_PROPOSE = 1,
    MINING_HISTORY = 2
}

export const TabsMiningApprosalDetailContent = observer(({ data }: IProps) => {
    const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { stepCreate } = useCreateMiningApprosalContext();
    const [tabActive, setTabActive] = useState(TAB_CREATE_MINING.NEW_PROPOSE);


    const dataTab = [
        {
            id: TAB_CREATE_MINING.NEW_PROPOSE,
            name: t("new_propose"),
            display: [STEP_CREATE_MINING.MAKE_BILL]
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
                return <TabNewProposeMiningDetail item={data} />
            case TAB_CREATE_MINING.MINING_HISTORY:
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
