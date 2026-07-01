import { mdiFormatListBulleted } from "@mdi/js";
import Icon from "@mdi/react";
import { Tabs } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { CalendarView } from "../../components/create-meetup/calendar-view";
import { ListPlan } from "./list-plan";

export const TabCalendarPlan = observer(({ }) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });

    return <Tabs
        tabBarStyle={{ height: 35, margin: 0 }}
        tabBarGutter={0}
        style={{ paddingTop: 0, width: "100%", height: "100%" }}
    >
        <Tabs.TabPane tab={
            <div className="space-x-2 px-3 flex flex-row items-center">
                <IconBase icon="detail-3" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("calendar")}</span>
            </div>
        }
            key="1">
            <div className="p-4 pt-0 flex flex-col">
                <CalendarView />
            </div>
        </Tabs.TabPane>
        <Tabs.TabPane tab={
            <div className="space-x-2 px-3 flex flex-row items-center">
                <Icon path={mdiFormatListBulleted} size={"16px"} />
                <span className="text-lmd">{t("plan")}</span>
            </div>
        }
            key="2">
            <div className="flex flex-col h-full w-full" style={{ minHeight: 0, maxHeight: 330 }}>
                <ListPlan />
            </div>
        </Tabs.TabPane>
    </Tabs>
})