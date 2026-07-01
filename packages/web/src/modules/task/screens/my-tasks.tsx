import { Tabs } from "antd"
import { TYPE_TASK_ADD, TYPE_TASK_SCREEN } from "core-model"
import { MyTaskProvider, useMyTasksContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { TasksHeader } from "../components/my_task/task-header"
import { TaskListKanban } from "../containers/my_task/board-task"
import { CalendarTask } from "../containers/my_task/calendar-task"
import { DetailTask } from "../containers/my_task/detail-task"
import { ListTask } from "../containers/my_task/list-task"
import { TaskListGantt } from "../containers/my_task/task-list-gantt"
export const MyTasks = observer(() => {
    return <MyTaskProvider
        type_screen={TYPE_TASK_SCREEN.MY_TASK}
        type={TYPE_TASK_ADD.MY_TASK}>
        <MyTasksContainer />
    </MyTaskProvider>
})
const MyTasksContainer = observer(() => {
    const [t] = useTranslation("task")
    const { config, } = useMyTasksContext();
    return <div className="w-full h-full flex flex-col" onClick={() => {
        window.eventEmiter.emit('hide_menu')
        config!.itemSelectTask = undefined;
        config!.itemSelectGroup = undefined;
        config!.itemSelectSubTask = undefined;
    }}>

        <TasksHeader title="my_task" />
        <Tabs
            style={{ minHeight: 0, width: '100%' }}
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
            tabBarGutter={0}
        >
            <Tabs.TabPane tab={<span className="px-3">{t("list")}</span>} key={"0"}>
                <ListTask />
            </Tabs.TabPane>
            <Tabs.TabPane tab={<span className="px-3">{t("feed")}</span>} key={"1"}>
                <TaskListKanban />
            </Tabs.TabPane>
            <Tabs.TabPane tab={<span className="px-3">{t("timeline")}</span>} key={"2"}>
                <TaskListGantt />
            </Tabs.TabPane>
            <Tabs.TabPane tab={<span className="px-3">{t("calendar")}</span>} key={"3"}>
                <CalendarTask />
            </Tabs.TabPane>
            <Tabs.TabPane tab={<span className="px-3">{t("file")}</span>} key={"4"}>

            </Tabs.TabPane>
        </Tabs>
        <DetailTask />
    </div>
})