import { Modal } from "antd";
import classNames from "classnames";
import { isNullOrEmpty } from "core-common";
import { LeadLevelStatusHandleModel, ROOT_PARENT_ID } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, ButtonIcon, InputEditing } from "web-components";
import { SelectStatusLevel } from "../../../components/contact-status-level/select-status-level";
import "./modal-add-status-level.css";
const { confirm } = Modal
interface IProps {
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void;
    onSubmit?: (value: LeadLevelStatusHandleModel) => void
    type: "update" | "create"
    itemUpdate?: LeadLevelStatusHandleModel
    excludeIds?: number[]
    parent_level: Partial<LeadLevelStatusHandleModel>[]
}

type ErrorLevel = {
    name?: boolean
    short_name?: boolean
    level_warnning?: boolean
}

export const ModalAddStatusLevel = observer(({ isOpenModal, onCloseModal, type, itemUpdate, parent_level, onSubmit, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const [provider, setDatProvider] = useState(new LeadLevelStatusHandleModel())
    const [error, setError] = useState<ErrorLevel>({})
    const onClose = () => {
        onClear()
    }

    const checkUserInput = (obj: LeadLevelStatusHandleModel) => {
        let pass = true
        setError({})
        if (isNullOrEmpty(obj.short_name)) {
            pass = false
            setError((value) => {
                return {
                    ...value,
                    short_name: true
                }
            })
        }
        if (isNullOrEmpty(obj.name)) {
            pass = false
            setError((value) => {
                return {
                    ...value,
                    name: true
                }
            })
        }

        if (type == "update") {
            if (provider.subLevel && provider.subLevel.length > 0) {
                if (provider.lead_level_parent_id != ROOT_PARENT_ID) {
                    pass = false
                    setError((value) => {
                        return {
                            ...value,
                            level_warnning: true
                        }
                    })
                } else {
                    pass = true
                }
            } else {
                pass = true
            }

        }

        return pass
    }

    useEffect(() => {
        itemUpdate && setDatProvider(JSON.parse(JSON.stringify(itemUpdate)))

    }, [itemUpdate, isOpenModal])

    const onClear = () => {
        setError({})
        onCloseModal(false)
        setDatProvider(new LeadLevelStatusHandleModel())
    }


    const onSubmitData = () => {
        let pass = checkUserInput(provider)
        if (pass) {
            onSubmit && onSubmit(provider)
            onClear()
        }
    }

    return (
        <Modal
            className='ant-modal-add-status-level'
            width={600}
            footer={null}
            open={isOpenModal}
            closable={false}
        >
            <div className="flex flex-col w-full">
                <div className="w-full flex h-[52px] border-b border-gray-100 flex-row items-center justify-between px-4">
                    <span className="text-md">{type == "create" ? t("add_new_status") : t("update_status")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={() => onClose()}
                    />
                </div>
                <div className="w-full flex flex-col space-y-2 px-4 pt-3 pb-5">
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right">{t("abbreviations")}:</span>
                        <InputEditing
                            className={classNames("", {
                                "border-red-400 border-b": error.short_name
                            })}
                            placeholder={t("enter_abbreviations") || ""}
                            value={provider.short_name}
                            onChange={(value) => { setDatProvider({ ...provider, short_name: value }) }}
                        />
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right">{t("fullname")}:</span>
                        <InputEditing
                            className={classNames("", {
                                "border-red-400 border-b": error.name
                            })}
                            placeholder={t("enter_fullname") || ""}
                            value={provider.name}
                            onChange={(value) => { setDatProvider({ ...provider, name: value }) }}

                        />
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right">{t("parent_status")}:</span>
                        <SelectStatusLevel
                            excludeIds={excludeIds}
                            levels={parent_level as any}
                            id={provider.lead_level_parent_id}
                            onSelect={(value) => {
                                if (value) {
                                    setDatProvider({ ...provider, lead_level_parent_id: value.id })
                                } else {
                                    setDatProvider({ ...provider, lead_level_parent_id: undefined })
                                }
                            }
                            }
                        />
                    </div>
                    {error.level_warnning && <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right"></span>
                        {error.level_warnning && <span className="text-red-400 text-xs">{t("change_level_warnning")}</span>}
                    </div>}
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right">{t("alias")}:</span>
                        <InputEditing
                            placeholder={t("enter_alias") || ""}
                            value={provider.alias}
                            onChange={(value) => { setDatProvider({ ...provider, alias: value }) }}
                        />
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md w-[100px] flex-none text-right">{t("describe")}:</span>
                        <div className="w-full"></div>
                    </div>
                    <div className="flex flex-row w-full justify-end">
                        <textarea
                            placeholder={t('enter_desciption') || ''}
                            className="w-[516px] h-[77px] px-3 py-1 border border-gray-200 placeholder:text-gray-400 focus:outline-none"
                            style={{ resize: 'none' }}
                            value={provider.description}
                            onChange={(e) => { setDatProvider({ ...provider, description: e.target.value }) }}
                        />
                    </div>

                </div>
                <div className="flex flex-row justify-end border-t border-gray-100 w-full px-4 py-2">
                    <ButtonBase
                        template="ActionBase"
                        size="small"
                        label={t("cancel") || ""}
                        onClick={() => onClose()}
                    />
                    <ButtonBase
                        iconLeft="save-outline"
                        template="ActionBlue"
                        size="small"
                        label={(type == "create" ? t("create_new") : t("update")) || ""}
                        onClick={() => { onSubmitData() }}
                    />
                </div>
            </div>
        </Modal>
    )
})