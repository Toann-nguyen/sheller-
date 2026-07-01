import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementProjectRealEstateProvider, useManagementProjectRealEstateContext } from "core-modules";
import { PROJECT_REAL_ESTATE_STATUS } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ProjectRealEstateHeader } from "src/modules/real-estate/components/project-real-estate/header";
import { ListProjectRealEstate } from "src/modules/real-estate/containers/project-real-estate/list-project";
interface IProps {
}

export const ProjectRealEstateScreen = observer(() => {
  return <ManagementProjectRealEstateProvider>
    <ProjectRealEstateContainer />
  </ManagementProjectRealEstateProvider>
})
export const ProjectRealEstateContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { tabActive, setTabActive } = useManagementProjectRealEstateContext();
  const dataTab = [
    {
      id: PROJECT_REAL_ESTATE_STATUS.NEW,
      name: t("new"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.SURVEYED,
      name: t("survey"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.APPROVING,
      name: t("wait_for_approval"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.APPROVED,
      name: t("approved"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.SIGNING,
      name: t("exploiting"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.SIGNED,
      name: t("exploit"),
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.ALL,
      name: t("all"),
    },
  ]

  const renderTab = (key) => {
    switch (key) {
      case PROJECT_REAL_ESTATE_STATUS.ALL:
        return tabActive == key && <ListProjectRealEstate status={key} />
      case PROJECT_REAL_ESTATE_STATUS.ALL:
        return tabActive == key && <ListProjectRealEstate status={key} />
      default:
        return <ListProjectRealEstate status={key} />
    }
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <ProjectRealEstateHeader />
      <div style={{ minHeight: 0 }} className="w-full h-full flex flex-col">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
          onChange={(index) => setTabActive(Number(index) as PROJECT_REAL_ESTATE_STATUS)}
          tabBarGutter={0}
          activeKey={String(tabActive)}
          className="h-full"
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                  <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name} (339)</span>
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
