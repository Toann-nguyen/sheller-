import { Dropdown } from "antd";
import { useCreateContactStatusLevelSetContext } from "core-modules";
import { CONTACT_LEVEL_STATUS, LeadLevelStatusHandleModel, ROOT_PARENT_ID } from "core-server";
import type { Identifier, XYCoord } from 'dnd-core';
import { observer } from "mobx-react";
import { FC, useRef, useState } from "react";
import { useDrag, useDrop } from 'react-dnd';
import { useTranslation } from "react-i18next";
import { CheckBoxRadius, IconBase } from "web-components";
import { ModalAddStatusLevel } from "../../containers/contact-status-level/modal-add-new-status-level/modal-add-status-level";
import { ItemTypes } from "./dragable-mian-level-row";

interface LevelProps {
    id?: any
    text?: string
    item: LeadLevelStatusHandleModel
    parent: LeadLevelStatusHandleModel
    index: number
    parentIsDraging: boolean
    moveSublevel: (dragIndex: number, hoverIndex: number) => void
}

interface DragItem {
    index: number
    id: string
    type: string
}

export const DragableSubLevel: FC<LevelProps> = observer(({ id, parent, item, index, parentIsDraging, moveSublevel }: LevelProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { data, onUpdateLevel } = useCreateContactStatusLevelSetContext()
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [{ handlerId }, drop] = useDrop<
        DragItem,
        void,
        { handlerId: Identifier | null }
    >({
        accept: ItemTypes.CHILD,
        collect(monitor) {
            return {
                handlerId: monitor.getHandlerId(),
            }
        },
        hover(item: DragItem, monitor) {
            if (!ref.current) {
                return
            }
            const dragIndex = item.index
            const hoverIndex = index
            if (dragIndex === hoverIndex) {
                return
            }
            const hoverBoundingRect = ref.current?.getBoundingClientRect()
            const hoverMiddleY =
                (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2
            const clientOffset = monitor.getClientOffset()
            const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top
            if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
                return
            }
            if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
                return
            }
            moveSublevel(dragIndex, hoverIndex)
            item.index = hoverIndex
        },
    })

    const [{ isDragging }, drag] = useDrag({
        type: ItemTypes.CHILD,
        item: () => {
            return { id, index }
        },
        collect: (monitor: any) => ({
            isDragging: monitor.isDragging(),
        }),
    })

    const handleChangeCheckDefault = (value: boolean) => {
        if (value == true) {
            parent.is_default = 0
            parent.subLevel?.map(el => {
                if (el.id != item.id) {
                    el.is_default = 0
                }
                return el
            })
            data.levels = data.levels.map(el => {
                el.is_default = 0
                return el
            })
        }
    }

    const handleChangCheckingStatus = (value: boolean) => {
        if (value == true) {
            parent.meta_data.test_cancel_level = undefined
            parent.meta_data.test_not_engaged_level = undefined
            parent.meta_data.test_success_level = undefined
            parent.is_test = 0
            parent.subLevel?.map(el => {
                if (el.id != item.id) {
                    el.is_test = 0
                    el.meta_data.test_cancel_level = undefined
                    el.meta_data.test_not_engaged_level = undefined
                    el.meta_data.test_success_level = undefined
                }
                return el
            })
        }
    }

    drag(drop(ref))



    const checkBoxList = [
        {
            id: CONTACT_LEVEL_STATUS.DEFAULT
        },
        {
            id: CONTACT_LEVEL_STATUS.CROSS_CHECK
        },
        {
            id: CONTACT_LEVEL_STATUS.SELLING
        },
        {
            id: CONTACT_LEVEL_STATUS.DEPOSIT
        },
        {
            id: CONTACT_LEVEL_STATUS.CUSTOMER
        },
        {
            id: CONTACT_LEVEL_STATUS.CONTACT
        },
        {
            id: CONTACT_LEVEL_STATUS.PASS
        },
        {
            id: CONTACT_LEVEL_STATUS.CHECK
        },
    ]
    const dataDropdown = [
        {
            key: 1,
            label: t("update")
        },
        {
            key: 2,
            label: t("delete")
        },
    ]

    const handleActionClick = (key) => {
        if (key == 1) {
            setIsModalOpen(true)
        }
        if (key == 2) {
            data.levels = data.levels.map(el => {
                el.subLevel = el.subLevel?.filter(obj => obj.id != item.id)
                return el
            })
        }
    }

    const onUpdateLevelSate = (newLevel) => {
        if (item.lead_level_parent_id == newLevel.lead_level_parent_id) {
            parent.subLevel = parent.subLevel.map(el => {
                if (el.id == newLevel.id) {
                    let updateLevel = Object.assign(new LeadLevelStatusHandleModel(), newLevel)
                    return updateLevel
                }
                return el
            })
        }
        if (item.lead_level_parent_id != newLevel.lead_level_parent_id && newLevel.lead_level_parent_id == ROOT_PARENT_ID) {
            item.subLevel = item.subLevel.filter(obj => obj.id != newLevel.id)
            newLevel.lead_level_parent_id = undefined
            let updateLevel = Object.assign(new LeadLevelStatusHandleModel(), newLevel)
            data.levels?.push(updateLevel)
        }
        if (item.lead_level_parent_id != newLevel.lead_level_parent_id && newLevel.lead_level_parent_id != ROOT_PARENT_ID) {
            data.levels = data.levels.map(el => {
                if (el.id == newLevel.lead_level_parent_id) {
                    let updateLevel = Object.assign(new LeadLevelStatusHandleModel(), newLevel)
                    // el.sort_order = el.subLevel.length
                    el.subLevel?.push(updateLevel)
                } else {
                    el.subLevel = el.subLevel?.filter(obj => obj.id != item.id).map((el, index) => {
                        // el.sort_order = index
                        return el
                    })

                }
                return el
            })
        }
    }

    return (
        <div ref={ref} data-handler-id={handlerId} className="flex flex-row px-3 py-1.5 items-center bg-gray-50 border-b">
            <div className="w-[20%]">
                <span className='text-lmd pl-5 line-clamp-1'>{item?.short_name} - {item?.name}</span>
            </div>
            {checkBoxList.map((box, index) => (
                <div className='flex-1 text-start' key={index}>
                    {
                        box.id == CONTACT_LEVEL_STATUS.DEFAULT
                        && <CheckBoxRadius
                            checked={Boolean(item?.is_default)}
                            onChange={(value, e) => {
                                item.is_default = value ? 1 : 0
                                handleChangeCheckDefault(value)
                            }
                            }
                            primary
                        />
                    }
                    {/* {
                        box.id == CONTACT_LEVEL_STATUS.CROSS_CHECK
                        && <CheckMark
                            checked={Boolean(item?.is_crossing_close_able)}
                            onChange={(value, e) => {
                                item.is_crossing_close_able = value ? 1 : 0
                            }
                            }
                            primary
                        />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.SELLING && <CheckBoxSellingPercent
                            checked={Boolean(item?.is_able_to_close_deal)}
                            onChange={(value) => {
                                item.is_able_to_close_deal = value.action ? 1 : 0
                                item.meta_data.paid_percent = value.percent
                            }
                            }
                            percentage={Boolean(item?.is_able_to_close_deal) ? item.meta_data.paid_percent : undefined}
                            primary />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.DEPOSIT
                        && <CheckMark
                            checked={Boolean(item?.is_order_deposit_able)}
                            onChange={(value, e) => {
                                item.is_order_deposit_able = value ? 1 : 0
                            }
                            }
                            primary
                        />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.CUSTOMER
                        && <CheckMark
                            checked={Boolean(item?.is_customer_convert_able)}
                            onChange={(value, e) => {
                                item.is_customer_convert_able = value ? 1 : 0
                            }
                            }
                            primary
                        />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.CONTACT
                        && <CheckMark
                            checked={Boolean(item?.is_dead_lead)}
                            onChange={(value, e) => {
                                item.is_dead_lead = value ? 1 : 0
                            }
                            }
                            primary
                        />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.PASS
                        && <CheckMark
                            checked={Boolean(item?.is_jumped_level)}
                            onChange={(value, e) => {
                                item.is_jumped_level = value ? 1 : 0
                            }
                            }
                            primary
                        />
                    }
                    {
                        box.id == CONTACT_LEVEL_STATUS.CHECK && <CheckBoxCheckingAction
                            checked={Boolean(item?.is_test)}
                            onChange={(metadata) => {
                                handleChangCheckingStatus(metadata.isFullFillMent)
                                item.is_test = metadata.isFullFillMent ? 1 : 0
                                item.meta_data.test_cancel_level = metadata.test_cancel_level
                                item.meta_data.test_not_engaged_level = metadata.test_not_engaged_level
                                item.meta_data.test_success_level = metadata.test_success_level
                            }}
                            metaData={item?.meta_data ? item?.meta_data : undefined}
                            primary
                        />
                    } */}
                </div>
            ))}
            <div className='flex-none'>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        style: { minWidth: 136 },
                        items: dataDropdown,
                        onClick: ({ key, domEvent }) => {
                            handleActionClick(key)
                        }
                    }}
                >
                    <button
                        onClick={(e) => e.stopPropagation()}
                    >
                        <IconBase icon='more-21' size={16} />
                    </button>
                </Dropdown>

            </div>
            <ModalAddStatusLevel
                type="update"
                itemUpdate={item}
                parent_level={[data.root_level, ...data.levels]}
                onSubmit={level => onUpdateLevelSate(level)}
                isOpenModal={isModalOpen}
                onCloseModal={setIsModalOpen}
            />
        </div>
    )
})