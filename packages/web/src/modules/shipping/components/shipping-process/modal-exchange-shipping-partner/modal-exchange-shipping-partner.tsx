import { Modal } from 'antd';
import { currencyFormat, isNullOrEmpty } from 'core-common';
import { ShippingPartnerModel } from 'core-model';
import { useManagementShippingProcessContext } from 'core-modules';
import { PackageTransportModelExtend } from 'core-server';
import { observer } from "mobx-react";
import { useCallback } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, IconBase, ImageView, Toast } from 'web-components';
import { TypeUpdateACtion } from '../item-package-infor';
import { ListShippingPartnerToExChange } from './list-shipping-partner-to-exchange';
import "./modal-exchange-shipping-partner.css";

interface IProps {
    openModal: boolean
    onCloseModal: (value: TypeUpdateACtion) => void;
    item: PackageTransportModelExtend
}

export const ModalExchangeSHippingPartner = observer(({ openModal, onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { onUpdatePackageShipVendor, onRefresh } = useManagementShippingProcessContext()
    const onSelectShipVendor = useCallback((shippartner: ShippingPartnerModel) => {
        item.new_ship_vendor = shippartner
        item.new_fee = shippartner?.shipping_fee
        item.new_transport_code = shippartner?.transport_code
    }, [])

    const onUpdateTransportShipingVendor = async () => {
        let userSelectShipvendor = isNullOrEmpty(item.new_ship_vendor)
        if (!userSelectShipvendor) {
            showLoading()
            let res = await onUpdatePackageShipVendor(item)
            if (res.status) {
                Toast(res.message || "", "success")
                onRefresh()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } else {
            Toast(t("error_select_shipvendor") || "", "error")
        }
    }

    return (
        <Modal
            className='anto-exchange-shipping-partner'
            closable={false}
            width={"900px"}
            footer={null}
            open={openModal} >
            <div className='w-full flex flex-col'>
                <div className='h-[52px] w-full flex-none flex items-center justify-between border-b border-gray-100 px-4'>
                    <span className='text-llg font-medium'>{t("exchange_shipping_partner")}</span>
                    <ButtonIcon
                        onClick={() => onCloseModal(undefined)}
                        icon='close-outline'
                        size='small'
                    />
                </div>
                <div className="flex flex-col">
                    <div className='flex flex-row px-4 bg-gray-50 space-x-3 py-2'>
                        <Barcode
                            value={item.package_code!}
                            width={1}
                            margin={0}
                            displayValue={false}
                            height={36}
                        />
                        <div className='flex-1 flex flex-col space-y-1'>
                            <span className='text-llg font-medium'>{item?.package_code}</span>
                            <div className='w-full flex flex-row items-center space-x-1'>
                                <IconBase icon='product-outline' size={16} />
                                <span className='text-lmd text-gray-500 '>{item?.specification_name}, {item?.template_name}, {Number(item?.long)}x{Number(item?.width)}x{Number(item?.height)}</span>
                            </div>
                            <div className='w-full flex flex-row items-center space-x-1'>
                                <IconBase icon='scales-outline' size={16} />
                                <span className='text-lmd text-gray-500 '>{Number(item?.weight)} g</span>
                            </div>
                        </div>
                        <div className='flex-[2] flex flex-col space-y-1'>
                            <span className='text-llg font-medium'>#{item?.order_info?.code} (COD)</span>
                            <div className='w-full flex flex-row items-center space-x-1'>
                                <IconBase icon='profile-outline' size={16} />
                                <span className='text-lmd text-gray-500 '>{item?.shipping_address?.name} - {item?.shipping_address?.phone_number}</span>
                            </div>
                            <div className='w-full flex flex-row items-center space-x-1'>
                                <IconBase icon='profile-outline' size={16} />
                                <span className='text-lmd text-gray-500 '>{item?.shipping_address?.address}, {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</span>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-row'>
                        <div className='w-1/2 flex flex-col space-y-2.5'>
                            <div className='bg-blue-50 h-[32px] items-center flex flex-row px-4'>
                                <span className='text-llg font-medium bg-blue'>{t("current_shipping_partner")}</span>
                            </div>
                            <div className='flex flex-row w-full space-x-2 px-4'>
                                {item.ship_vendor?.image_ids && item.ship_vendor.image_ids.length > 0 ?
                                    <ImageView id={item.ship_vendor.image_ids[0]} className='object-contain w-[144px] h-[48px]' />
                                    :
                                    <img src={'/images/logo.png'} className='w-[144px] h-[48px] object-contain' />
                                }
                                <div className='flex flex-col space-y-2'>
                                    <div className='w-full flex flex-row items-center space-x-1'>
                                        <IconBase icon='shippingcost-outline' size={16} />
                                        <span className='text-lmd'>{t("tranport")}:</span>
                                        <span>{currencyFormat(Number(item.real_fee))}</span>
                                    </div>
                                    {false && <div className='w-full flex flex-row items-center space-x-1'>
                                        <IconBase icon='cashondelivery-outline' size={16} />
                                        <span className='text-lmd'> {t("colection")}: {currencyFormat(item.order_info?.total_bill_done_amount)}</span>
                                    </div>}
                                </div>
                            </div>
                        </div>
                        <div className='w-1/2 flex flex-col'>
                            <div className='bg-blue-50 h-[32px] items-center flex-none flex flex-row px-4'>
                                <span className='text-llg font-medium'>{t("change_to_shipping_partner")}:</span>
                            </div>
                            <div className='flex-1 flex flex-col border-l border-gray-100'>
                                <ListShippingPartnerToExChange onSelectShipVendor={onSelectShipVendor} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full h-[52px] flex-none px-4 border-t border-gray-100 flex flex-row items-center justify-end'>
                    <ButtonBase
                        onClick={() => onCloseModal(undefined)}
                        label={t('cancel_button') || ''}
                        size='small'
                    />
                    <ButtonBase
                        onClick={() => { onUpdateTransportShipingVendor() }}
                        iconLeft='save'
                        template='ActionBlue'
                        size='small'
                        label={t('complete') || ''}
                    />
                </div>
            </div>
        </Modal >
    )
})