

import { useMyTasksContext } from 'core-modules';
import { Scheduler } from 'devextreme-react';
import { Editing, SchedulerTypes } from 'devextreme-react/cjs/scheduler';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
const views: SchedulerTypes.ViewType[] = ['day', 'week', 'workWeek', 'month'];

export const CalendarTask = observer(({ }) => {
    const [t] = useTranslation("task");
    const { config, filter } = useMyTasksContext();
    // let [tasks, setTasks] = useState();
    let tasks = useMemo(() => {
        const dataList = config?.tasks.map((task, index) => {
            return {
                ...task,
                id: task.id,
                category_id: task.category_id,
                text: task.subject,
                startDate: task.start_date ? new Date(moment(task.start_date).valueOf()) : undefined,
                endDate: task.due_date ? new Date(moment(task.due_date).valueOf()) : undefined,
            }
        });
        return dataList;
    }, [config?.tasks]);
    return (
   <>
            <Scheduler
                // timeZone="America/Los_Angeles"
                dataSource={tasks}
                views={views}
                
                defaultCurrentView="month"
                defaultCurrentDate={new Date()}
                height={"100%"}
                onAppointmentClick={(e) => { e.component.showAppointmentPopup({}) }}
            // startDayHour={9} 
            >
                <Editing
                    allowAdding={false}
                    allowDeleting={false}
                    allowResizing={false}
                    allowDragging={false}
                    allowUpdating={false}
                />
            </Scheduler>

   </>

    );
});
