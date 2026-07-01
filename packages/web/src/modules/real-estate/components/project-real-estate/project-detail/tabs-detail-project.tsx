import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabProfessionProject } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tab-profession-project";
import { ModalUpdateFromProjectSurvey } from "src/modules/real-estate/containers/project-real-estate/modal-update-from-project-survey/modal-update-from-project-survey";
import { TabExploitationProjectContainer } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/tab-exploitation-project/tab-exploitation-project-container";
import { TabInformationProjectContainer } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/tab-information-project/tab-information-project-container";
import { TabPaymentProjectContainer } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/tab-payment-project/tab-payment-project-container";
import { TabPolicyProjectContainer } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/tab-policy-project/tab-policy-project-container";

export const TabsDetailProject = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [tabActive, setTabActive] = useState(1);
  const [isOpenModalUpdateProject, setOpenModalUpdateProject] = useState(false);
  const dataTab = [
    {
      id: 1,
      name: t("profession"),
    },
    {
      id: 2,
      name: t("project_information"),
    },
    {
      id: 3,
      name: t("exploit"),
    },
    {
      id: 4,
      name: t("policy"),
    },
    {
      id: 5,
      name: t("pay"),
    }
  ]

  const renderTab = (id) => {
    switch (id) {
      case 1:
        return <TabProfessionProject />
      case 2:
        return <TabInformationProjectContainer />
      case 3:
        return <TabExploitationProjectContainer />
      case 4:
        return <TabPolicyProjectContainer />
      case 5:
        return <TabPaymentProjectContainer />
      default:
        return <TabProfessionProject />
    }
  }


  return <>
    <Tabs
      hideAdd
      tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
      onChange={(index) => setTabActive(Number(index))}
      tabBarGutter={0}
      activeKey={String(tabActive)}
      destroyInactiveTabPane={true}
      renderTabBar={(props, DefaultTabBar) =>
        <div className="relative flex flex-row items-center w-full ">
          <DefaultTabBar {...props} className={classNames({ "w-[85%]": tabActive === 2 }, {"w-full": tabActive !== 2})} style={{ height: 36, padding: 0, margin: 0 }} />
          {tabActive === 2 && <button
            onClick={() => { setOpenModalUpdateProject(true) }}
            className={classNames('flex flex-row flex-none items-center w-[15%] h-[36px] justify-end space-x-2 px-3 py-0 border-b border-gray-100')}>
            <span className='font-normal text-blue-400'>{t("update_from_survey")}</span>
          </button>}
        </div>

      }
    >
      {dataTab.map((item, index) =>
        <Tabs.TabPane
          tab={
            <div className={classNames('flex flex-row items-center space-x-1 px-3')}>
              <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
            </div>
          }
          key={String(item.id)}
        >
          {renderTab(item.id)}
        </Tabs.TabPane>
      )}
    </Tabs>
    {isOpenModalUpdateProject &&
      <ModalUpdateFromProjectSurvey
        isOpenModal={isOpenModalUpdateProject}
        setOpenModal={setOpenModalUpdateProject}
      />}
  </>
})
