import { Modal, Spin, Tooltip } from "antd";
import { LeadLevelSetModel } from "core-model";
import { AddvanceSettingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, CheckBoxRadius, IconBase } from "web-components";
import './modal-select-tracker.css';

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    trackerCurrent?: any;
    setTrackerCurrent?: (value: any) => void;
    autoSelect?: boolean;
}

export const ModalSelectTracker = observer(({ setOpen, openModal, trackerCurrent, setTrackerCurrent, autoSelect }: IProps) => {

    const handleCloseModal = async (e) => {
        e.preventDefault()
        setOpen(false)
    }

    return (
        <Modal
            closable={false}
            open={openModal}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="contact-modal-select-tracker"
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
    const [isFetchData, setIsFetchData] = useState<boolean>(false)
    const [trackers, setTrackers] = useState<any[]>([])

    useMemo(async () => {
        setIsFetchData(true)
        let param = {
            pageSize: 200,
            is_active: 1
        }
        let resApi = await AddvanceSettingAPI.getListLevelSet(param)
        if (resApi.Status) {
            setTrackers(resApi.Data.data)
        } else {
            setTrackers([])
        }
        setIsFetchData(false)

    }, [])

    useEffect(() => {
        trackerCurrent && setChecked(trackerCurrent)
    }, [trackerCurrent])

    const renderTooltip = (item: any) => {
        return (
            <div className="flex flex-col gap-2">
                {item?.map((item, index) => (
                    <div key={index} className="flex flex-row gap-1 items-start text-lmd font-normal text-gray-700" style={{ width: '400px' }}>
                        <IconBase icon='product-outline' size={16} color={"currentColor"} />
                        <span>{item?.name}</span>
                    </div>
                ))}
            </div>
        )
    }

    const handleSubmit = async () => {
        setTrackerCurrent && setTrackerCurrent(checked)
        onCloseModal(false)
    }

    return (
        <div className='flex flex-col w-full h-full ' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("displays_the_status_set")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='active' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-full flex flex-col bg-white overflow-y-auto text-lmd text-gray-700">
                {!isFetchData && trackers.length > 0 && trackers?.map((item: LeadLevelSetModel, index) => {
                    return (
                        <div
                            key={index}
                            className="px-3 py-2.5 flex items-start gap-3 border-b border-gray-100 hover:shadow-md"
                        >
                            <CheckBoxRadius
                                size="xs"
                                primary
                                className="-translate-y-1"
                                onChange={() =>
                                    setChecked(item)
                                }
                                checked={Number(checked?.id) === Number(item?.id)}
                            />
                            <div className="flex flex-col gap-1">
                                <span className="text-llg font-medium text-gray-900">{item.name}</span>
                                <span>{`${t('created_by')}: ${item?.created_by_name}`}</span>
                                <div className="flex items-center gap-8">
                                    <span className="w-[150px] flex-none">{`${t('created_at')}: ${moment(item?.created_at).format("DD/MM/YYYY")}`}</span>
                                    <div className="flex items-center gap-1.5">
                                        <IconBase icon='product-outline' size={16} color={Colors.blue[600]} />
                                        {item?.product_ids && item?.product_ids?.length > 0 ? (<>
                                            <span>{item?.product_ids[0]?.name}</span>
                                            {item?.product_ids?.length > 1 &&
                                                <Tooltip
                                                    color="white"
                                                    dropdownRender={()=>renderTooltip(item?.product_ids?.slice(1))} placement="bottom">
                                                    <span className="text-blue-400">({item?.product_ids?.length - 1} more)</span>
                                                </Tooltip>
                                            }
                                        </>) : <span>{t('no_product')}</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
                {
                    isFetchData && <div className="w-full h-full flex justify-center items-center">
                        <Spin />
                    </div>
                }
                {
                    !isFetchData && trackers.length == 0 && <div className="w-full h-full flex justify-center items-center">
                        <span>{t("emty_tracker")}</span>
                    </div>
                }

            </div>
            <div className="flex justify-end items-center gap-3 px-3 py-2.5 border-t border-gray-100">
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