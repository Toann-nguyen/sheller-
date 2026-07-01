import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js"
import Icon from "@mdi/react"
import { Modal } from "antd"
import { LeadLevelStatus, TrackerModel } from "core-model"
import { useContactDetailContext } from "core-modules"
import { observer } from "mobx-react"
import { forwardRef, useEffect, useImperativeHandle, useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, ButtonIcon, IconBase, Toast } from "web-components"
import "./modal-pause-tracker.css"

interface Iprops {
}

export const ModalPauseTracker = observer(forwardRef(({ }: Iprops, ref) => {
    const [close, setClose] = useState(false)
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [trackerSelect, setTrackerSelect] = useState<TrackerModel>()
    const [level, setLevel] = useState<LeadLevelStatus>()
    const { trackers, pauseTrackerToLead } = useContactDetailContext();

    const onClear = () => {
        setLevel(undefined)
        setClose(false)
    }

    useEffect(() => {
        if (trackers && trackers?.length > 0) {
            setTrackerSelect(trackers?.[0])
        }
    }, [trackers])


    const onConfirmHandler = async () => {
        try {
            if (!trackerSelect?.tracker?.id) {
                Toast(t("error_select_tracker"), "error")
                throw new Error("Please chose tracker to continue")
            }
            showLoading()
            let resApi = await pauseTrackerToLead(trackerSelect.tracker?.id)
            if (resApi.status) {
                Toast(resApi.message || "", "success")
                onClear()
            } else {
                Toast(resApi.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn("error", error)
        }
    }

    const onCnacelHandler = () => {
        onClear()
    }

    useImperativeHandle<any, any>(ref, () => ({
        close: () => onCnacelHandler(),
        open: () => setClose(true),
    }), [])

    useEffect(() => {
        if (trackerSelect) {
            let finđefault = trackerSelect?.tracker?.levels?.find(item => item.is_default == 1)
            setLevel(finđefault)
        }
    }, [trackerSelect])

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
                    <span>{t("reset_tracker")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={() => onCnacelHandler()}
                    />
                </div>
                <div className="flex flex-col p-3 space-y-3 overflow-y-auto flex-1">
                    <div className="flex flex-row items-center justify-center">
                        <IconBase icon="warning" size="70px" color={Colors.red[300]} />

                    </div>
                    <div className="flex flex-row space-x-2">
                        <span>{t("wisshed_reset_tracker")}:</span>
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
                    <div className="flex flex-row">
                        <span className="text-red-300">{t("warning_message1")}</span>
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