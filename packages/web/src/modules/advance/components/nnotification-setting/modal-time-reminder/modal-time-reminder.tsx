import { Dropdown, Modal } from "antd";
import { NOTIFICATION_TIME_REMINDER_TYPE } from "core-model";
import { NotificationDataEvent, NotificationTimeReminder } from "core/src/based/servers";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import "./modal-timme-reminder.css";

interface IProps {
    item: NotificationDataEvent
    onConfirm: (value: NotificationDataEvent) => void
}

export const ModalTimeReminder = observer(forwardRef(({ item, onConfirm }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });

    const [open, setOpen] = useState(false);

    const onCloseModal = () => {
        setOpen(false);
    }

    const onOpenModal = () => {
        setOpen(true);
    }

    useImperativeHandle(ref, () => ({
        open: () => {
            onOpenModal()
        },
        close: () => {
            onCloseModal()
        }

    }));

    const dataDropDonwTimeSelect = [
        {
            key: NOTIFICATION_TIME_REMINDER_TYPE.TYPE_MINUTE,
            label: t("minutes")
        },
        {
            key: NOTIFICATION_TIME_REMINDER_TYPE.TYPE_HOUR,
            label: t("hours")
        },
        {
            key: NOTIFICATION_TIME_REMINDER_TYPE.TYPE_DAY,
            label: t("days")
        }
    ]

    const handleClickAddReminderBefore = () => {
        item?.send_reminder_befores.push(new NotificationTimeReminder())
    }
    const removeTimeReminder = (reminder) => {
        item!.send_reminder_befores = item?.send_reminder_befores.filter((el, i) => el.uuid != reminder.uuid)
    }

    const onChangeQty = (value) => {
        if (isNaN(value)) {
            return "0"
        } else {
            return value
        }

    }



    return (
        <Modal
            className='print-bill-modal'
            closable={false}
            width={"700px"}
            onCancel={onCloseModal}
            footer={null}
            open={open} >
            <div className="flex flex-col">
                <div className="flex flex-row justify-between p-2 border-b border-gray-100 items-center">
                    <span className="font-medium text-lg">{t("notification_schedule_setting")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={onCloseModal}
                    />
                </div>
                <div className="h-40 flex flex-row space-x-2 p-2">
                    <span>{t("send_reminder_before")}</span>
                    <div className="flex flex-col items-start space-x-2">
                        <div className="flex flex-col space-y-1">
                            {item?.send_reminder_befores?.map((reminder, index) => (
                                <div key={index} className="flex flex-row items-center space-x-1">
                                    <input
                                        className="w-20 text-right border-b border-gray-100 outline-none"
                                        value={reminder.value}
                                        onChange={(e) => { reminder.value = onChangeQty(e.target.value) }}
                                    />
                                    <Dropdown
                                        trigger={['click']}
                                        menu={{
                                            items: dataDropDonwTimeSelect,
                                            onClick: ({ key }) => {
                                                reminder.type = Number(key)
                                            }
                                        }}
                                    >
                                        <div className="flex flex-row space-x-1 items-center">
                                            <span>{dataDropDonwTimeSelect.find(el => el.key == reminder.type)?.label}</span>
                                            <IconBase icon="arrowdown" size={16} />
                                        </div>
                                    </Dropdown>
                                    <button
                                        onClick={() => {
                                            removeTimeReminder(reminder)
                                        }}
                                    >
                                        <IconBase icon="delete-outline" size={16} color={Colors.red[300]} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => {
                                handleClickAddReminderBefore()
                            }}
                        >
                            <IconBase icon="add-outline" size={16} color={Colors.blue[300]} />
                        </button>
                    </div>
                </div>
                <div className="flex flex-row p-2 border-t border-gray-100 justify-end">
                    <ButtonBase
                        size="small"
                        template="ActionBase"
                        onClick={onCloseModal}
                        label={t("cancel") || ""}
                    />
                    <ButtonBase
                        iconLeft="save-outline"
                        size="small"
                        template="ActionBlue"
                        onClick={() => onConfirm(item)}
                        label={t("apply") || ""}
                    />
                </div>
            </div>
        </Modal >
    )
}))
