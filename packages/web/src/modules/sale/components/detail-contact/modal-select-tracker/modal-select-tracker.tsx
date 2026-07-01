import { Modal, Tooltip } from "antd";
import { useContactDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import './modal-select-tracker.css';
interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    trackerCurrent?: any;
    setTrackerCurrent?: (value: any) => void;
}

export const ModalSelectTracker = observer(({ setOpen, openModal, trackerCurrent, setTrackerCurrent }: IProps) => {

    const handleCloseModal = async (e) => {
        e.preventDefault()
        setOpen(false)
    }
    return (
        <Modal
            closable={false}
            open={openModal !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-select-tracker"
        >
            <ContentModal
                onCloseModal={setOpen}
                handleCloseModal={handleCloseModal}
                trackerCurrent={trackerCurrent}
                setTrackerCurrent={setTrackerCurrent}
            />
        </Modal>
    )
});

interface IProps2 {
    onCloseModal: (value: boolean) => void;
    handleCloseModal: (e: any) => void;
    trackerCurrent?: any;
    setTrackerCurrent?: (value: any) => void;
}

const ContentModal = observer(({ onCloseModal, handleCloseModal, trackerCurrent, setTrackerCurrent }: IProps2) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' })
    const [checked, setChecked] = useState<any>({})
    const { detail, trackers, onUpdateUserConfigs } = useContactDetailContext();
    const { sessionStore } = useCoreStores()

    useMemo(() => {
        if (trackerCurrent) {
            setChecked(trackerCurrent)
        }
    }, [trackerCurrent])


    console.log("checked", checked)

    const renderTooltip = (item: any) => {
        return (
            <div className="flex flex-col gap-2">
                {item?.map((item, index) => (
                    <div key={index} className="flex flex-row gap-1 items-start text-lmd font-normal text-white" style={{ width: '400px' }}>
                        <IconBase icon='product-outline' size={16} color={"currentColor"} />
                        <span>{item?.name}</span>
                    </div>
                ))}
            </div>
        )
    }

    const handleSubmit = async () => {
        showLoading()
        try {
            setTrackerCurrent!(checked)
            const params = {
                id: detail?.id,
                tracker_id: checked?.tracker?.id
            }

            let resApi = await onUpdateUserConfigs(params)
            if (resApi.Status) {
                Toast(resApi.Message, 'success')
                onCloseModal(false)
            } else {
                resApi.Message && Toast(resApi.Message, 'error')
            }
        } catch (error) {
            console.warn(error)
        } finally {
            hideLoading()
        }
    }

    return (
        <div className='flex flex-col w-full h-full ' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-200'>
                <span className='text-llg text-black font-medium'>{t("displays_the_status_set")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='active' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-full flex flex-col bg-white overflow-y-auto text-lmd text-gray-700 border-b border-gray-200">
                {trackers?.map((item, index) => {
                    return (
                        <div
                            onClick={() => setChecked!(item)}
                            key={index}
                            className="px-3 py-2.5 flex items-start gap-3 border-b border-gray-100 cursor-pointer hover:shadow-sm"
                        >
                            <input className="mt-0.5" type="radio" checked={Number(checked?.id) === Number(item?.id)} />
                            {/* <IconBase icon='round' size={16} color={Number(checked?.id) === Number(item?.id) ? Colors.blue[400] : Colors.gray[700]} /> */}
                            <div className="flex flex-col gap-1">
                                <span className="text-llg font-medium text-gray-900">{item?.tracker?.name}</span>
                                <span>{`${t('created_by')}: ${item?.tracker?.created_by_name}`}</span>
                                <div className="flex items-center gap-8">
                                    <span className="w-[150px] flex-none">{`${t('created_at')}: ${moment(item?.tracker?.created_at).format("DD/MM/YYYY")}`}</span>
                                    <div className="flex items-center gap-1.5">
                                        <IconBase icon='product-outline' size={16} color={Colors.blue[600]} />
                                        {item?.tracker?.product_ids && item?.tracker?.product_ids?.length > 0 ? (<>
                                            <span>{item?.tracker?.product_ids[0]?.name}</span>
                                            {item?.tracker?.product_ids?.length > 1 &&
                                                <Tooltip title={renderTooltip(item?.tracker?.product_ids?.slice(1))} placement="bottom">
                                                    <span className="text-blue-400">({item?.tracker?.product_ids?.length - 1} more)</span>
                                                </Tooltip>
                                            }
                                        </>) : <span>{t('no_product')}</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}

            </div>
            <div className="flex justify-end items-center gap-3 px-3 py-2.5">
                <ButtonBase
                    label={t("cancel")!}
                    size='xs'
                    template='ActionBase'
                    onClick={(e) => {
                        handleCloseModal(e)
                    }}
                />
                <ButtonBase
                    label={t("confirm")!}
                    iconLeft='complete'
                    size='small'
                    template='ActionBlue'
                    onClick={(e) => {
                        handleSubmit()
                    }}
                />
            </div>
        </div>
    )
})