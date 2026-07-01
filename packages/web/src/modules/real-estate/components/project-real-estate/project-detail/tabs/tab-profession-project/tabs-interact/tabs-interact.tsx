import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabCallInteractProfessionProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/tab-call";
import { TabPolicyInteractProfessionProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/tab-policy";
import { TabScheduleAppointment } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/tab-schedule-appointment";
import { TabScheduleRoomInteractProfessingProject } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/tab-schedule-room";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ChatContainer } from "./chats/chat-container";
import { TabNotes } from "./tab-note";

export const TabsInteractProfessionProject = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [tabActive, setTabActive] = useState(1);
  const dataTab = [
    {
      id: 1,
      name: t("call"),
      icon: "call-outline"
    },
    {
      id: 2,
      name: t("chat"),
      icon: "chat-outline"
    },
    {
      id: 3,
      name: t("note"),
      icon: "note-outline"
    },
    {
      id: 4,
      name: t("book"),
      icon: "survey-outline"
    },
    {
      id: 5,
      name: t("check_in_schedule"),
      icon: "detail-3"
    },
    {
      id: 6,
      name: t("policy"),
      icon: "bulletedlist-outline"
    },
  ]

  const renderTab = (id) => {
    switch (id) {
      case 1:
        return <TabCallInteractProfessionProjectDetail />
      case 2:
        return < ChatContainer />
      case 3:
        return <TabNotes />
      case 4:
        return <TabScheduleAppointment />
      case 5:
        return <TabScheduleRoomInteractProfessingProject />
      case 6:
        return <TabPolicyInteractProfessionProjectDetail />
      default:
        return <TabPolicyInteractProfessionProjectDetail />
    }
  }


  return <Tabs
    hideAdd
    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 44 }}
    onChange={(index) => setTabActive(Number(index))}
    tabBarGutter={0}
    activeKey={String(tabActive)}
    destroyInactiveTabPane={true}
  >
    {dataTab.map((item, index) =>
      <Tabs.TabPane
        tab={
          <div className={classNames('flex flex-row items-center space-x-1 px-3')}>
            <IconBase icon={item.icon} size={16} color={tabActive === Number(item.id) ? Colors.blue[600] : Colors.gray[500]} />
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
