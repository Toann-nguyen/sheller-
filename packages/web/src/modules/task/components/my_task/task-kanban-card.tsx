


import { mdiAccountOutline, mdiCalendarOutline, mdiCheckCircleOutline, mdiCircleOutline, mdiFileTreeOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Tooltip } from 'antd';
import classNames from 'classnames';
import { TYPE_TASK, TYPE_TASK_SCREEN, TaskCategoryModel, TaskModel } from 'core-model';
import { useMyTasksContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { IconBase, ImageView, Toast } from 'web-components';
import { ItemTypes } from '../../containers/my_task/list-task';
import { SelectDateCustomTime } from './select-date-custom-time';
import { SelectUserSupportContainer } from './select-user-support';

interface IProps {
    task: TaskModel;
    group: TaskCategoryModel;
    moveTask: (fromTaskId: number, fromCategoryId?: number, toTaskId?: number, toCategoryId?: number) => void;
    index: number;
}
export const TaskKanbanCard = observer(({ task, group, index, moveTask }: IProps) => {
    const { config, updateTask } = useMyTasksContext();

    const onUpdateTask = async () => {
        showLoading();
        let res = await updateTask(task);
        hideLoading();
        if (!res?.Status) {
            Toast(res.Message, "error")
        }

    }

    const [{ isDragging }, drag] = useDrag({
        type: ItemTypes.TASK,
        item: { type: ItemTypes.TASK, id: task.id, index, category_id: group.id, category_in_all: group.id },
        collect: monitor => ({
            isDragging: monitor.isDragging(),
            canDrop: monitor.canDrag(),

        }),

    });

    const [, drop] = useDrop({
        accept: ItemTypes.TASK,
        async drop(item: any, monitor) {
            config!.isDragging = true;
            console.log('itemKanbanCard', item)
            const hoverIndex = task.id;
            const fromTaskId = item.id;
            let fromCategoryId = undefined;
            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                fromCategoryId = item.category_in_all;
            }
            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                fromCategoryId = item.category_id;
            }
            const toTaskId = task.id;
            const toCategoryId = group.id;
            if (fromTaskId === toTaskId) {
                return;
            }
            await moveTask(fromTaskId, fromCategoryId, toTaskId as any, toCategoryId as any);
            config!.isDragging = true;
            item.index = index;
        },
    });



    const dragRef = useRef(null);
    drag(drop(dragRef));
    return (
        <div ref={dragRef}
            style={{
                opacity: isDragging ? 0.5 : 1,
                // backgroundColor: isOver ? 'rgba(0, 0, 0, 0.1)' : 'transparent',
            }}
            onClick={() => {
                config!.isShowDetail = true
                config!.taskDetail = task;
            }}
            className='w-full hover:border-gray-400 group2 cursor-pointer bg-white border rounded mb-2 px-2 pt-2'>
            {task.project &&
                <div style={{ backgroundColor: task.project?.color }}
                    className='h-2 w-[50px] rounded mb-1'
                />
            }
            <div className='flex flex-row items-start space-x-1'>
                <button className='mt-[1px]'
                    onClick={() => {
                        task.is_done = task.is_done == 1 ? 0 : 1;
                    }}>
                    {task.is_milestone === 1 ?
                        <>
                            {!task.is_done ?
                                <IconBase icon="milestone-outline" size={19} color={Colors.green[400]} />
                                :
                                <IconBase icon="donemilestone-outline" size={19} color={Colors.green[400]} />
                            }
                        </>
                        :
                        <>
                            {!task.is_done ?
                                <Icon path={mdiCircleOutline} size={"20px"} color={Colors.gray[500]} />
                                :
                                <Icon path={mdiCheckCircleOutline} size={"20px"} color={Colors.green[400]} />
                            }
                        </>
                    }
                </button>
                <div className={classNames("break-words max-w-[234px]",
                    { "text-orange-400": task.type === TYPE_TASK.PLANNING },
                    { "text-gray-700": task.type === TYPE_TASK.IMMEDIATELY },)}>{task.subject}</div>
            </div>
            <div className="flex flex-row justify-between items-center mt-2 flex-none pb-1">
                <div className='flex flex-row space-x-1 items-center'>
                    {task?.total_children != undefined && task?.total_children > 0 &&
                        <div>
                            <Icon path={mdiFileTreeOutline} size={"16px"} color={Colors.gray[500]} />
                        </div>
                    }
                    <div onClick={(e) => e.stopPropagation()} className="flex-none flex items-center border-transparent hover:border-gray-400">
                        <SelectUserSupportContainer onSelect={(item) => {
                            if (config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK) {
                                task.assigned = item;
                            }
                            if (config?.type_screen === TYPE_TASK_SCREEN.MY_TASK) {
                                task.supporter = item;
                            }
                            onUpdateTask()
                        }}>
                            <div>
                                {config?.type_screen === TYPE_TASK_SCREEN.ALL_TASK &&
                                    <div>
                                        {!task.assigned ?
                                            <div className="group2-hover:visible invisible flex-none border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                                <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                            </div>
                                            :
                                            <Tooltip title={task.assigned?.fullname}>
                                                <div>
                                                    {task.assigned?.avatar_image_id ?
                                                        <ImageView id={task.assigned.avatar_image_id} className="w-7 h-7 flex-none object-cover rounded-full" />
                                                        :
                                                        <div className=" w-7 h-7 rounded-full bg-gray-50 flex-none flex justify-center items-center">
                                                            <IconBase icon="profile-outline" size={12} color={Colors.gray[700]} />
                                                        </div>
                                                    }
                                                </div>
                                            </Tooltip>
                                        }
                                    </div>
                                }
                                {config?.type_screen === TYPE_TASK_SCREEN.MY_TASK &&
                                    <div>
                                        {!task.supporter ?
                                            <div className="group2-hover:visible invisible flex-none border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                                <Icon path={mdiAccountOutline} size={"18px"} color={Colors.gray[500]} />
                                            </div>
                                            :
                                            <Tooltip title={task.supporter?.fullname}>
                                                <div>
                                                    {task.supporter?.avatar_image_id ?
                                                        <ImageView id={task.supporter.avatar_image_id} className="w-7 h-7 flex-none object-cover rounded-full" />
                                                        :
                                                        <div className=" w-7 h-7 rounded-full bg-gray-50 flex-none flex justify-center items-center">
                                                            <IconBase icon="profile-outline" size={12} color={Colors.gray[700]} />
                                                        </div>
                                                    }
                                                </div>
                                            </Tooltip>
                                        }
                                    </div>
                                }
                            </div>
                        </SelectUserSupportContainer>
                    </div>
                </div>
                <div className='flex flex-row space-x-1 items-center justify-end w-full'>
                    <SelectDateCustomTime
                        date={moment(task.start_date || new Date())}
                        onChange={(value) => {
                            task.start_date = value;
                            onUpdateTask()
                        }}
                    >
                        <div className="justify-start flex-none w-full  flex  items-center">
                            {!task.start_date ?
                                <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex flex-none">
                                    <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <div className='flex flex-row flex-none'>
                                    {moment(task.start_date).format("HH:mm") == "00:00" ?
                                        <span className="text-lxs text-gray-700">{moment(task.start_date).format("DD/MM")}</span>
                                        :
                                        <span className="text-lxs text-gray-700">{moment(task.start_date).format("HH:mm DD/MM")}</span>
                                    }
                                </div>
                            }
                        </div>
                    </SelectDateCustomTime>
                    {task.start_date &&
                        <span>-</span>
                    }
                    <SelectDateCustomTime
                        date={moment(task.due_date || new Date())}
                        onChange={(value) => {
                            task.due_date = value;
                            onUpdateTask()
                        }}
                    >
                        <div className="justify-center flex items-center">
                            {!task.due_date ?
                                <div className="group2-hover:visible invisible border rounded-full border-dashed w-7 h-7 justify-center items-center flex">
                                    <Icon path={mdiCalendarOutline} size={"18px"} color={Colors.gray[500]} />
                                </div>
                                :
                                <div className='flex flex-row'>
                                    {moment(task.due_date).format("HH:mm") == "00:00" ?
                                        <span className="text-lxs text-gray-700">{moment(task.due_date).format("DD/MM")}</span>
                                        :
                                        <span className="text-lxs text-gray-700">{moment(task.due_date).format("HH:mm DD/MM")}</span>
                                    }
                                </div>

                            }
                        </div>
                    </SelectDateCustomTime>
                </div>

            </div>
        </div>
    );
});
