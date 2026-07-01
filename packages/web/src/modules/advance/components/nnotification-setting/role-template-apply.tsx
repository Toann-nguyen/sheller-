import { Modal } from "antd";
import { IRole, NotificationTemplateModel } from "core-model";
import { useNotificationSettingContext } from "core-modules";
import { NotificationDataEvent, NotifySettingEventList } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { CheckBox, IconBase, Toast } from "web-components";
import { DropdownSelectNotifyTemplate } from "./dropdown-select-notify-template";
import { ModalTimeReminder } from "./modal-time-reminder/modal-time-reminder";
const { confirm } = Modal

interface IProps {
    item: IRole
    group: NotifySettingEventList
}

export const RoleTemplateApply = observer(({ item, group }: IProps) => {
    const { createDataEvent, updateDataEvent, onRefresh, deleteDataEvent } = useNotificationSettingContext()
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });
    const modalTimeRef = useRef<any>(null)

    const isActiveConfig = useMemo(() => {
        return !!group.dataEventList.find(el => el.role_id == item.id)
    }, [group.dataEventList])

    let itemConfig = useMemo(() => {
        let findItem = group.dataEventList.find(el => el.role_id == item.id)
        if (findItem) {
            return findItem
        } else {
            return new NotificationDataEvent()
        }
    }, [group.dataEventList])

    const onToggleCheck = () => {
        if (isActiveConfig) {
            if (itemConfig.id) {
                onDeleteItem(itemConfig)
            }
            if (!itemConfig.id) {
                group.dataEventList = group.dataEventList.filter(el => el.role_id != item.id)
            }
        } else {
            let newDataEvent = new NotificationDataEvent()
            newDataEvent.role_id = item.id
            newDataEvent.notification_event_id = group.id
            newDataEvent.title = group.title
            newDataEvent.is_remid_before = group.is_remid_befor
            group.dataEventList = [...group.dataEventList, newDataEvent]
        }
    }

    const onDeleteItem = async (item) => {
        confirm({
            title: t("warning"),
            content: t("warning_content_delete"),
            async onOk() {
                onDeleteDadtaEvent(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }
    const onConfirmUpdateDataEvent = async (item) => {
        confirm({
            title: t("warning"),
            content: t("warning_content_update"),
            async onOk() {
                onUpdateDataEvent(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const handleCreateDateEvent = async (item) => {
        try {
            showLoading()
            let res = await createDataEvent(item)
            if (res.status) {
                Toast(res.message || "", "success")
                onRefresh()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }
    const onUpdateDataEvent = async (item) => {
        try {
            showLoading()
            let res = await updateDataEvent(item)
            if (res.status) {
                Toast(res.message || "", "success")
                onRefresh()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }
    const onDeleteDadtaEvent = async (item) => {
        try {
            showLoading()
            let res = await deleteDataEvent(item)
            if (res.status) {
                Toast(res.message || "", "success")
                onRefresh()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const handleSelectNotifyTemplate = (item: NotificationTemplateModel) => {
        itemConfig!.notification_template_id = item.id
        if (itemConfig.id) {
            onConfirmUpdateDataEvent(itemConfig)
        }
        if (!itemConfig.id) {
            handleCreateDateEvent(itemConfig)
        }
    }

    return (
        <div className='flex flex-row items-center'>
            <div className="w-1/3">
                <CheckBox
                    primary
                    size="xs"
                    label={item.name || ""}
                    checked={isActiveConfig}
                    onChange={(e) => { onToggleCheck() }}
                />
            </div>
            {isActiveConfig && <div className="w-2/3 flex flex-row space-x-5 items-center">
                <div className="w-1/2">
                    <DropdownSelectNotifyTemplate
                        notifyTemplateId={itemConfig?.notification_template_id}
                        placeholder={t("select_notify_template") || ""}
                        onSelect={(item: NotificationTemplateModel) => handleSelectNotifyTemplate(item)}
                        template={"select"}
                    />
                </div>
                {Boolean(itemConfig.is_remid_before) && <button
                    onClick={() => { modalTimeRef.current.open() }}
                    className="p-2 rounded-full hover:bg-gray-100">
                    <IconBase
                        icon="settings-outline"
                        size={16}
                    />
                </button>}
            </div>}
            <ModalTimeReminder
                onConfirm={item => handleCreateDateEvent(item)}
                item={itemConfig}
                ref={modalTimeRef}
            />
        </div>
    )
})

