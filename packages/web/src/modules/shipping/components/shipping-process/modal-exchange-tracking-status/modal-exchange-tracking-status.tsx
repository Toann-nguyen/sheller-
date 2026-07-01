import { Modal } from 'antd';
import classNames from 'classnames';
import { SHIPPING_PROCESSING_TYPE } from 'core-model';
import { ShippingProcessContext, ShippingProcessContextType, useManagementShippingProcessContext } from 'core-modules';
import { AddvanceSettingAPI, PackageTransportModelExtend, SystemShippingStatus } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon } from 'web-components';
import { TypeUpdateACtion } from '../item-package-infor';
import "./modal-exchange-tracking-status.css";

interface IProps {
    openModal: boolean
    onCloseModal: (value: TypeUpdateACtion) => void;
    item: PackageTransportModelExtend
}

export const ModalUpdateTrackingStatus = observer(({ openModal, onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [updateSucess, setUpdateSucess] = useState(false)
    const { onRefresh } = useContext(ShippingProcessContext) as ShippingProcessContextType
    const { onUpDatePackageTrackingStatus } = useManagementShippingProcessContext()
    const [listStatus, setListStatus] = useState<SystemShippingStatus[]>([])

    const onUpdate = async () => {
        try {
            showLoading()
            let resApi = await onUpDatePackageTrackingStatus(item)
            if (resApi.status) {
                setUpdateSucess(resApi.status)
                onCancel()
                onRefresh()
            }
            hideLoading()
        } catch (e) {
            console.log(e)
        }
    }

    useMemo(async () => {
        let resApi = await AddvanceSettingAPI.listTrackingCodeStatus()
        if (resApi.Status) {
            setListStatus(resApi.Data.data)
        }
    }, [])

    const onCancel = () => {
        onCloseModal(undefined)
        item.new_status = undefined
    }


    return (
        <Modal
            className='ant-modal-exchange-tracking-statuses'
            closable={false}
            width={"400px"}
            footer={null}
            open={openModal} >
            <div className='w-full flex flex-col min-h-[300px]'>
                <div className='h-[52px] w-full flex items-center justify-between border-b border-gray-100 px-4'>
                    <span className='text-llg font-medium'>{t("update_transport_status")}</span>
                    <ButtonIcon
                        onClick={onCancel}
                        icon='close-outline'
                        size='small'
                    />
                </div>
                <div className='flex-1 px-4 py-2 space-y-3'>
                    <div className='flex flex-col'>
                        <span className='text-blue-400'>{t("original_status")}:</span>
                        {item.status == SHIPPING_PROCESSING_TYPE.WAITING_PICK && <span className=''>{t("wait_pick_cargo")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING && <span className=''>{t("had_bill_of_lading")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.SHIPPING && <span className=''>{t("Shipping")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER && <span className=''>{t("ship_to_customer")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.ERROR && <span className=''>{t("error")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED && <span className=''>{t("shipped")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.OUT_OF_DATE && <span className=''>{t("over_date")}</span>}
                        {item.status == SHIPPING_PROCESSING_TYPE.ROLLBACK && <span className=''>{t("roll_back")}</span>}
                    </div>
                    <div className='flex flex-col space-y-1'>
                        <span className='text-blue-400'>{t("new_status")}:</span>
                        <div className='flex flex-row flex-wrap gap-2'>
                            {listStatus?.map((el, index) => (
                                <button
                                    key={index}
                                    onClick={() => item.new_status = el}
                                    className={classNames("border border-gray-100 py-1 px-2 rounded-lg",
                                        { "bg-green-100": item.new_status?.id == el.id }
                                    )}
                                >
                                    {el.name}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
                <div className='w-full h-[52px] px-4 border-t border-gray-100 flex flex-row items-center justify-end'>
                    <ButtonBase
                        label={t('cancel_button') || ''}
                        onClick={onCancel}
                        size='small'
                    />
                    <ButtonBase
                        onClick={() => onUpdate()}
                        iconLeft='save'
                        template='ActionBlue'
                        size='small'
                        label={t('complete') || ''}
                    />
                </div>
            </div>
        </Modal >
    )
});
