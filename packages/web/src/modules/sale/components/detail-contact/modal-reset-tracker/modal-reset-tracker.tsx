import { Modal } from "antd"
import { TrackerModel } from "core-model"
import { useContactDetailContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { forwardRef, useEffect, useImperativeHandle, useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, ButtonIcon, IconBase, Toast } from "web-components"
import "./modal-reset-tracker.css"

interface Iprops {
}

export const ModalResetTracker = observer(forwardRef(({ }: Iprops, ref) => {
    const [close, setClose] = useState(false)
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [trackerSelect, setTrackerSelect] = useState<TrackerModel>()
    const { type, trackers, resetTrackerTolead, resetTrackerToCustomer } = useContactDetailContext();

    const onClear = () => {
        setClose(false)
    }

    useEffect(() => {
        if (trackers && trackers?.length > 0) {
            setTrackerSelect(trackers?.[0])
        }
    }, [trackers])

    const onConfirmHandler = async () => {
        try {
            let resApi;
            if (!trackerSelect?.tracker?.id) {
                Toast(t("error_select_tracker"), "error")
                throw new Error("Please chose tracker to continue")
            }
            showLoading()
            if (type === "CONTACT") {
                resApi = await resetTrackerTolead(trackerSelect?.tracker?.id)
            }
            if (type === "CUSTOMER") {
                resApi = await resetTrackerToCustomer(trackerSelect?.tracker?.id)
            }
            if (resApi.status) {
                Toast(resApi.message || "", "success")
            } else {
                Toast(resApi.message || "", "error")
            }
            hideLoading()
            onClear()
        } catch (error) {
            console.warn("error", error)
        }
    }

    const onCancelHandler = () => {
        onClear()
    }

    useImperativeHandle<any, any>(ref, () => ({
        close: () => onCancelHandler(),
        open: () => setClose(true),
    }), [])

    return (
        <Modal
            closable={false}
            open={close}
            footer={null}
            onCancel={() => onCancelHandler()}
            width={"80%"}
            className="ant-reset-tracker"
        >
            <div className="w-full h-[600px] flex flex-col">
                <div className=" flex flex-row px-3 items-center justify-between border-b border-gray-100">
                    <span>{t("reset_tracker")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={() => onCancelHandler()}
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
                                        <input className="h-[22px]" type="radio" checked={Number(trackerSelect?.id) === Number(item?.id)} />
                                        <div className='flex space-x-1 items-center'>
                                            {item.tracker?.name}
                                        </div>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-1">
                        <span>{t("current_level")}:</span>
                        <span>{trackerSelect?.current_level?.short_name} - {trackerSelect?.current_level?.name}</span>
                    </div>
                    <div className="flex flex-row space-x-1">
                        <span>{t("start_tracking_date")}:</span>
                        <span>{trackerSelect?.created_at && moment(trackerSelect?.created_at).format("DD/MM/YYYY")}</span>
                    </div>
                    <div className="flex flex-row">
                        <span>{t("notify1")}: <span className="font-medium">"{trackerSelect?.tracker?.name || " "}"</span></span>
                    </div>
                </div>
                <div className="w-full flex flex-row items-center justify-end py-2 px-3 space-x-2 border-t border-gray-100">
                    <ButtonBase
                        size="small"
                        template="ActionBase"
                        label={t('cancel') || ''}
                        onClick={() => onCancelHandler()}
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