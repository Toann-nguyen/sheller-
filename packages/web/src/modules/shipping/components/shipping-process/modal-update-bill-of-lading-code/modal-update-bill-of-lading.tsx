import { Modal } from 'antd';
import { ShippingProcessContext, ShippingProcessContextType, useManagementShippingProcessContext } from 'core-modules';
import { PackageTransportModelExtend } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon } from 'web-components';
import { TypeUpdateACtion } from '../item-package-infor';
import { BillInforAndUpdate } from './bill-info-and-update';
import "./modal-update-bill-of-lading.css";
import { NotifyUpdateSucess } from './notify-update-success';

interface IProps {
    openModal: boolean
    onCloseModal: (value: TypeUpdateACtion) => void;
    item: PackageTransportModelExtend
}

export const ModalUpdateBillOflading = observer(({ openModal, onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [updateSucess, setUpdateSucess] = useState(false)
    const { onRefresh } = useContext(ShippingProcessContext) as ShippingProcessContextType
    const { updateSingleBillOfLading } = useManagementShippingProcessContext()

    const onUpdate = async () => {
        try {
            showLoading()
            let resApi = await updateSingleBillOfLading(item)
            if (resApi.status) {
                setUpdateSucess(resApi.status)
                onRefresh()
            }
            hideLoading()
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <Modal
            className='ant-update-shipping-bill-of-lading'
            closable={false}
            width={"900px"}
            footer={null}
            open={openModal} >
            <div className='w-full flex flex-col min-h-[400px]'>
                <div className='h-[52px] w-full flex items-center justify-between border-b border-gray-100 px-4'>
                    <span className='text-llg font-medium'>{t("update_transport_code")}</span>
                    <ButtonIcon
                        onClick={() => onCloseModal(undefined)}
                        icon='close-outline'
                        size='small'
                    />
                </div>
                {
                    !updateSucess
                        ?
                        <BillInforAndUpdate item={item} />
                        :
                        <NotifyUpdateSucess />
                }
                <div className='w-full h-[52px] px-4 border-t border-gray-100 flex flex-row items-center justify-end'>
                    <ButtonBase
                        onClick={() => onCloseModal(undefined)}
                        label={t('cancel_button') || ''}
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
