import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js"
import Icon from "@mdi/react"
import { Modal } from "antd"
import { LeadLevelSetModel, TrackerModel } from "core-model"
import { useContactDetailContext } from "core-modules"
import { observer } from "mobx-react"
import { forwardRef, useEffect, useImperativeHandle, useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, ButtonIcon, Toast } from "web-components"
import { DropdownSelectLevelSet } from "web-container"
import "./modal-change-tracker.css"

interface Iprops {
}

export const ModalChangeTracker = observer(forwardRef(({ }: Iprops, ref) => {
    const [close, setClose] = useState(false)
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [levelSet, setNewLevel] = useState<LeadLevelSetModel>()
    const { changeTracker, trackers } = useContactDetailContext()
    const [trackerSelect, setTrackerSelect] = useState<TrackerModel | undefined>()

    const onClear = () => {
        setNewLevel(undefined)
        setClose(false)
    }

    useEffect(() => {
        if (trackers && trackers?.length > 0) {
            setTrackerSelect(trackers?.[0])
        }
    }, [trackers])

    const onConfirmHandler = async () => {
        let pass = true
        if (trackerSelect?.tracker?.id == levelSet?.id) {
            pass = false
        }
        if (pass) {
            showLoading()
            let resApi = await changeTracker({
                from_tracker_id: trackerSelect?.tracker?.id!,
                to_tracker_id: levelSet?.id!
            })
            if (resApi.status) {
                Toast(resApi.message || "", "success")
            }
            else {
                Toast(resApi.message || "", "error")
            }
            onClear()
            hideLoading()
        } else {
            Toast(t("error_duplicate_tracker"), "error")
        }
    }

    const onCnacelHandler = () => {
        onClear()
    }

    useImperativeHandle<any, any>(ref, () => ({
        close: () => onCnacelHandler(),
        open: () => setClose(true),
    }), [])

    const handleSelectLevelSet = (levelset: LeadLevelSetModel) => {
        setNewLevel(levelset)
    }

    return (
        <Modal
            closable={false}
            open={close}
            footer={null}
            onCancel={() => onCnacelHandler()}
            width={"80%"}
            className="ant-reset-tracker"
        >
            <div className="w-full h-[600px] flex flex-col">
                <div className=" flex flex-row px-3 items-center justify-between border-b border-gray-100">
                    <span>{t("change_tracker")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={() => onCnacelHandler()}
                    />
                </div>
                {/* <div className="flex flex-row items-center justify-center">
                    <IconBase icon="warning" size="70px" color={Colors.red[300]} />
                </div> */}
                <div className="flex flex-col p-3 space-y-3 overflow-y-auto flex-1">
                    <div className="flex flex-row space-x-2">
                        <span>{t("wished_change_tracker")}:</span>
                        <div className="flex flex-col space-y-1">
                            {trackers?.map((item, index) =>
                                <div key={index}>
                                    <button onClick={(e) => {
                                        setTrackerSelect(item)
                                        e.stopPropagation()
                                    }}
                                        className="flex items-center space-x-1 justify-start" key={index}>
                                        <div className='w-5 h-5 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                            {trackerSelect?.tracker?.id !== item.tracker?.id ?
                                                <Icon path={mdiRadioboxBlank}
                                                    size={12} color={Colors.gray[800]}
                                                />
                                                :
                                                <Icon path={mdiRadioboxMarked}
                                                    size={12} color={Colors.blue[600]}
                                                />
                                            }
                                        </div>
                                        <div className='flex space-x-1 items-center'>
                                            {item.tracker?.name}
                                        </div>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-1">
                        <span>{t("new_tracker_to_convert")}:</span>
                        <DropdownSelectLevelSet
                            template="select"
                            exclude={trackers?.map(el => el.tracker?.id!) || []}
                            levelSetId={levelSet?.id}
                            onSelect={(levelset) => {
                                handleSelectLevelSet(levelset)
                            }}
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-center justify-end py-2 px-3 space-x-2 border-t border-gray-100">
                    <ButtonBase
                        size="small"
                        template="ActionBase"
                        label={t('cancel') || ''}
                        onClick={() => onCnacelHandler()}
                    />
                    <ButtonBase
                        size="small"
                        template="ActionBlue"
                        label={t('confirm') || ''}
                        onClick={() => onConfirmHandler()}
                    />
                </div>
            </div>
        </Modal>
    )
}))