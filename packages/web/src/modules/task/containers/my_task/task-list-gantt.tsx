

import { useMyTasksContext } from 'core-modules';
import Gantt, {
  Column,
  ContextMenu,
  Editing,
  Tasks
} from 'devextreme-react/gantt';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

export const TaskListGantt = observer(({ }) => {
  const [t] = useTranslation("task");
  const { config, filter } = useMyTasksContext();
  const ganttRef = useRef<any>(null);
  let tasks = useMemo(() => {
    const dataList: any = [];
    let idTemp = Math.random();
    // Thêm danh sách categories
    for (let i = 0; i < config!.listTask.length; i++) {
      dataList.push({
        id: config?.listTask[i].id === null ? idTemp : Number(String(config?.listTask[i].id) + "9999999"),
        parentId: -1,
        title: config?.listTask[i]?.name || t("category_unknow")!,
        start: null,
        end: null,
        progress: 0,
      });
    }
    for (let i = 0; i < config!.tasks.length; i++) {
      dataList.push({
        id: config!.tasks[i].id,
        parentId: config!.tasks[i].category_id ? Number(String(config?.tasks[i].category_id) + "9999999") : idTemp,
        title: config!.tasks[i].subject,
        start: config!.tasks[i].start_date ? new Date(moment(config!.tasks[i].start_date).valueOf()) : null,
        end: config!.tasks[i].due_date ? new Date(moment(config!.tasks[i].due_date).valueOf()) : null,
        progress: 0,
      });
    }

    return dataList;
  }, [config?.tasks, config?.listTask]);
  return (
    <div className='w-full h-full'>
      <Gantt
        taskListWidth={500}
        scaleType="days"
        height={"100%"}
        startDateRange={new Date(filter!.startTime.valueOf())}
        endDateRange={new Date(filter!.endTime.valueOf())}
        onTaskDblClick={(e) => e.cancel = true}
        rootValue={-1}
      >
        <Tasks
          dataSource={tasks}
          parentIdExpr={"parentId"}
          keyExpr={"id"}
        />
        <Column dataField="title" caption={t("name")!} />
        <Column dataField="start" caption={t("start_time")!} dataType="datetime" format={"dd/MM/yyyy"} width={120} />
        <Column dataField="end" caption={t("end_time")!} dataType="datetime" format={"dd/MM/yyyy"} width={120} />
        <Editing enabled={false} />
        <ContextMenu enabled={false} />
      </Gantt>
    </div>
  );
});
