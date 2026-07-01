import { Dropdown } from 'antd';
import classNames from 'classnames';
import { useCreateContactStatusLevelSetContext } from 'core-modules';
import { CONTACT_LEVEL_STATUS, LeadLevelStatusHandleModel, ROOT_PARENT_ID } from 'core-server';
import type { Identifier } from 'dnd-core';
import update from 'immutability-helper';
import { observer } from 'mobx-react';
import { FC, useCallback, useRef, useState } from "react";
import { XYCoord, useDrag, useDrop } from 'react-dnd';
import { useTranslation } from 'react-i18next';
import { CheckBoxRadius, CollapseExtend, IconBase } from 'web-components';
import { ModalAddStatusLevel } from '../../containers/contact-status-level/modal-add-new-status-level/modal-add-status-level';
import { DragableSubLevel } from './dragable-sub-level-row';

interface LevelProps {
    id: any
    item: LeadLevelStatusHandleModel
    index: number
    moveLevel: (dragIndex: number, hoverIndex: number, isChild?: boolean, childIndex?: number) => void
}

export const ItemTypes = {
    PARENT: 'parent',
    CHILD: "child"
}

interface DragItem {
    index: number
    id: string
    type: string
}

export const DragableMainLevel: FC<LevelProps> = observer(({ id, index, moveLevel, item }: LevelProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isActiveColape, setActiveColape] = useState(true)
    const { data, onUpdateLevel } = useCreateContactStatusLevelSetContext()
    const [t, i18n, ready] = useTranslation("contact-status-level");

    const [{ isDragging }, drag] = useDrag({
        type: ItemTypes.PARENT,
        item: () => {
            return { id, index }
        },
        collect: (monitor: any) => ({
            isDragging: monitor.isDragging(),
        }
        ),
    })

    const [{ handlerId }, drop] = useDrop<
        DragItem,
        void,
        { handlerId: Identifier | null }
    >({
        accept: ItemTypes.PARENT,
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
            moveLevel(dragIndex, hoverIndex)
            item.index = hoverIndex
        },
    })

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

    const toggleColape = () => {
        setActiveColape(!isActiveColape)
    }

    const isChild = (item) => {
        return Boolean(item.lead_level_parent_id)
    }

    const onUpdateLevelState = async (newLevel: LeadLevelStatusHandleModel) => {
        console.log(newLevel, "newLevel")
        if (newLevel.lead_level_parent_id == ROOT_PARENT_ID || newLevel.lead_level_parent_id == undefined) {
            console.log(newLevel, "newLevel1")

            newLevel.lead_level_parent_id = undefined
            data.levels = data.levels.map((el, index) => {
                if (el.id == newLevel.id) {
                    el = newLevel
                }
                return el
            })
        }
        if (Boolean(newLevel.lead_level_parent_id) != false && newLevel.lead_level_parent_id != ROOT_PARENT_ID) {
            console.log(newLevel, "newLevel2")

            data.levels = data.levels.filter(el => el.id != newLevel.id)
            data.levels = data.levels.map((el, index) => {
                if (el.id == newLevel.lead_level_parent_id) {
                    el.subLevel = [...el.subLevel, newLevel]
                }
                return el
            })
        }
    }

    const handleChangeCheckDefault = (value: boolean, level) => {
        if (value == true) {
            data.levels = data.levels.map(el => {
                if (el.id != level.id) {
                    el.is_default = 0
                }
                el.subLevel.map(subElement => {
                    subElement.is_default = 0
                })
                return el
            })

        }
    }
    const moveSublevel = useCallback((dragIndex: number, hoverIndex: number) => {
        if (!item.subLevel[dragIndex]) return
        const updatedCards = update(item.subLevel, {
            $splice: [
                [dragIndex, 1],
                [hoverIndex, 0, item.subLevel![dragIndex]],
            ],
        });
        item.subLevel = updatedCards.slice()
        // item.subLevel = item.subLevel.map((el, index) => {
        //     el.sort_order = index
        //     return el
        // })
    }, [])

    const handleChangCheckingStatus = (value: boolean) => {
        if (value == true) {
            data.levels = data.levels.map(el => {
                el.subLevel.map(el => {
                    el.is_test = 0
                    el.meta_data.test_cancel_level = undefined
                    el.meta_data.test_not_engaged_level = undefined
                    el.meta_data.test_success_level = undefined
                })
                return el
            })
        }
    }

    const handleActionClick = (key) => {
        if (key == 1) {
            setIsModalOpen(true)
        }
        if (key == 2) {
            data.levels = data.levels.filter(el => el.id != item.id)
        }
    }


    return (
        <div className='w-full'>
            <div ref={ref}
                // onMouseLeave={() => console.log("12123123")}
                data-handler-id={handlerId}
                onClick={() => {
                    toggleColape()
                }
                }
                className={classNames("flex fex-row py-1.5 px-3 cursor-pointer hover:bg-blue-50 items-center border-t border-gray-100", {
                    "bg-gray-50": isChild(item)
                })}>
                <div className="w-[20%]">
                    <span className='text-lmd pl-2 line-clamp-1'>{item?.short_name} - {item?.name}</span>
                </div>
                {checkBoxList.map((box, index) => (
                    <div className='flex-1 text-start' key={index}>
                        {
                            box.id == CONTACT_LEVEL_STATUS.DEFAULT
                            && <CheckBoxRadius
                                checked={Boolean(item.is_default)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_default = value ? 1 : 0
                                    handleChangeCheckDefault(value, item)

                                }
                                }
                                primary
                            />
                        }
                        {/* {
                            box.id == CONTACT_LEVEL_STATUS.CROSS_CHECK
                            && <CheckMark
                                checked={Boolean(item.is_crossing_close_able)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_crossing_close_able = value ? 1 : 0
                                }
                                }
                                primary
                            />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.SELLING && <CheckBoxSellingPercent
                                checked={Boolean(item.is_able_to_close_deal)}
                                onChange={(value, e) => {
                                    e?.stopPropagation()
                                    item.is_able_to_close_deal = 0
                                    item.is_able_to_close_deal = value.action ? 1 : 0
                                    item.meta_data.paid_percent = value.percent
                                }
                                }
                                percentage={item.meta_data.paid_percent}
                                primary />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.DEPOSIT
                            && <CheckMark
                                checked={Boolean(item.is_order_deposit_able)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_order_deposit_able = value ? 1 : 0
                                }
                                }
                                primary
                            />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.CUSTOMER
                            && <CheckMark
                                checked={Boolean(item.is_customer_convert_able)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_customer_convert_able = value ? 1 : 0
                                }
                                }
                                primary
                            />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.CONTACT
                            && <CheckMark
                                checked={Boolean(item.is_dead_lead)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_dead_lead = value ? 1 : 0
                                }
                                }
                                primary
                            />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.PASS
                            && <CheckMark
                                checked={Boolean(item.is_jumped_level)}
                                onChange={(value, e) => {
                                    e.stopPropagation()
                                    item.is_jumped_level = value ? 1 : 0
                                }
                                }
                                primary
                            />
                        }
                        {
                            box.id == CONTACT_LEVEL_STATUS.CHECK && <CheckBoxCheckingAction
                                checked={Boolean(item.is_test)}
                                onChange={(metadata, e) => {
                                    e?.stopPropagation()
                                    handleChangCheckingStatus(metadata.isFullFillMent)
                                    item.is_test = metadata.isFullFillMent ? 1 : 0
                                    item.meta_data.test_cancel_level = metadata.test_cancel_level
                                    item.meta_data.test_not_engaged_level = metadata.test_not_engaged_level
                                    item.meta_data.test_success_level = metadata.test_success_level
                                }}
                                metaData={item?.meta_data}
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
                                domEvent.stopPropagation()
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
            </div>
            <CollapseExtend isOpen={isActiveColape}>
                {item.subLevel?.map((sub, index) => (
                    <DragableSubLevel key={index}
                        parentIsDraging={isDragging}
                        index={index} item={sub} parent={item}
                        moveSublevel={moveSublevel}
                    />
                ))}
            </CollapseExtend>
            <ModalAddStatusLevel
                type='update'
                itemUpdate={item}
                excludeIds={[item.id!]}
                onSubmit={level => onUpdateLevelState(level)}
                parent_level={[data.root_level, ...data.levels]}
                isOpenModal={isModalOpen}
                onCloseModal={setIsModalOpen}
            />
        </div>
    )
})