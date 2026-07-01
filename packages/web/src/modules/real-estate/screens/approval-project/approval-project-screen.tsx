import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementApprovalProjectProvider, useManagementApprovalProjectContext } from "core-modules";
import { APPROVAL_PROJECT_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ApprovalProjectHeader } from "src/modules/real-estate/components/approval-project/approval-project-header";
import { ListApprovalProjectContainer } from "src/modules/real-estate/containers/approval-project/list-approval-project-container";
interface IProps {
}

export const ApprovalProjectScreen = observer(() => {
  return <ManagementApprovalProjectProvider>
    <ApprovalProjectContainer />
  </ManagementApprovalProjectProvider>
})
const ApprovalProjectContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { tabActive, setTabActive } = useManagementApprovalProjectContext();
  const dataTab = [
    {
      id: APPROVAL_PROJECT_SCREEN.ALL,
      name: t("all"),
    },
    {
      id: APPROVAL_PROJECT_SCREEN.WAIT_FOR_APPROVAL,
      name: t("wait_for_approval"),
    },
    {
      id: APPROVAL_PROJECT_SCREEN.APPROVED,
      name: t("approved"),
    },
    {
      id: APPROVAL_PROJECT_SCREEN.REFUSED,
      name: t("refused"),
    },
    {
      id: APPROVAL_PROJECT_SCREEN.CANCELED,
      name: t("canceled"),
    },
  ]

  const renderTab = (key) => {
    switch (key) {
      case APPROVAL_PROJECT_SCREEN.ALL:
        return tabActive == key && <ListApprovalProjectContainer tab={key} />
      case APPROVAL_PROJECT_SCREEN.ALL:
        return tabActive == key && <ListApprovalProjectContainer tab={key} />
      default:
        return <ListApprovalProjectContainer tab={key} />
    }
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <ApprovalProjectHeader />
      <div style={{ minHeight: 0 }} className="w-full h-full flex flex-col">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
          onChange={(index) => setTabActive(Number(index) as APPROVAL_PROJECT_SCREEN)}
          tabBarGutter={0}
          activeKey={String(tabActive)}
          className="h-full"
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                  <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
                </div>
              }
              key={String(item.id)}
            >
              {renderTab(item.id)}
            </Tabs.TabPane>
          )}
        </Tabs>
      </div>
    </div>
  );
})
