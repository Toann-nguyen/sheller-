import classNames from 'classnames';
import { currencyFormat, currencyFormatToInt, isNullOrEmpty } from 'core-common';
import { SHIPPING_PROCESSING_TYPE } from 'core-model';
import { useManagementShippingProcessContext } from 'core-modules';
import { PackageTransportModelExtend } from 'core-server';
import { observer } from "mobx-react";
import { useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { CheckBox, IconBase, ImageView, Toast } from 'web-components';
import { DropdownSelectAction } from './dropdown-select-action';
import { ModalExchangeSHippingPartner } from './modal-exchange-shipping-partner/modal-exchange-shipping-partner';
import { ModalUpdateBillOflading } from './modal-update-bill-of-lading-code/modal-update-bill-of-lading';

interface Iprops {
    item: PackageTransportModelExtend
}
export type TypeUpdateACtion = "update_fee" | "update_status" | "update_tracking_code" | "update_shipvendor" | "cancel" | undefined

export const ItemPackageInfor = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [action, setAction] = useState<TypeUpdateACtion>()
    const { onUpdateTransportShippingFee, onRefresh } = useManagementShippingProcessContext()
    const onModifyPrice = (price) => {
        if (!isNaN(price)) {
            return price
        } else {
            return ""
        }
    }

    const handleBlurUpdate = async () => {
        let userInput = isNullOrEmpty(item.new_fee)
        if (!userInput) {
            showLoading()
            let res = await onUpdateTransportShippingFee(item)
            if (res.status) {
                Toast(res.message || "", "success")
                onRefresh()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } else {
            setAction(undefined)
        }
    }

    return (
        <div className="w-full flex flex-col">
            <div className={classNames('flex flex-row w-full px-3 py-2 space-x-3 items-start border-b border-gray-100',
                { "bg-blue-50": item.isCheck }
            )}>
                <CheckBox
                    onChange={() => item.isCheck = !item.isCheck}
                    checked={item.isCheck}
                    className='w-8'
                    size='md'
                    primary
                />
                <div className='flex flex-row space-x-2 flex-[2]' >
                    {item.package_code ?
                        <Barcode value={item.package_code} width={1} height={36} displayValue={false} margin={0} />
                        :
                        <span></span>
                    }
                    <div className='flex flex-col flex-1'>
                        <div className='flex flex-row space-x-1 items-center'>
                            <span className='text-lmd font-medium'>{item.package_code}</span>
                            <span className='text-white inline-block px-1 skew-x-[350deg] bg-blue-600'>COD</span>
                        </div>
                        <div className='flex flex-col'>
                            <div className='flex flex-row space-x-2 items-center'>
                                <IconBase icon='product-outline' size={12} color={Colors.gray[500]} />
                                <span className='text-xs text-gray-500 break-all block'>{item.specification_name}, {item.material_name}, {Number(item.long)}x{(Number(item.width))}x{Number(item.height)}</span>
                            </div>
                            <div className='flex flex-row space-x-2 items-center'>
                                <IconBase icon='scales-outline' size={12} color={Colors.gray[500]} />
                                <span className='text-xs text-gray-500'>{item.weight} g</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex-1 flex flex-col'>
                    <div className='flex flex-row space-x-2 items-center'>
                        {item.ship_vendor?.image_ids && item.ship_vendor.image_ids.length > 0 ?
                            <ImageView id={item.ship_vendor.image_ids[0]} className='object-contain w-[96px] h-[28px]' />
                            :
                            <img src={'/images/logo.png'} className='w-[96px] h-[28px] object-contain' />
                        }
                        {item.ship_vendor?.is_integrated == 0 && <IconBase icon='integration-outline' size={15} color={Colors.green[600]} />}
                    </div>
                    <span className='text-lmd'>{item.transport_code ? item.transport_code : "..."}</span>
                </div>
                <div className='flex-1 flex flex-col space-y-2'>
                    <div className='flex flex-row items-center space-x-2'>
                        <IconBase icon='shippingcost-outline' size={17} color={Colors.gray[500]} />
                        <span className='text-lmd font-medium flex-none'>{t("tranport")}:</span>
                        {
                            action == "update_fee" ?
                                <input
                                    onBlur={() => handleBlurUpdate()}
                                    autoFocus={true}
                                    onChange={(e) => item.new_fee = onModifyPrice(currencyFormatToInt(e.target.value))}
                                    className='outline-none w-full border-b border-blue-300'
                                    value={currencyFormat(Number(item.new_fee))}
                                />
                                :
                                <span className='text-lmd font-medium'>{currencyFormat(Number(item.real_fee))}</span>
                        }

                    </div>
                    {false && <div className='flex flex-row space-x-2'>
                        <IconBase icon='cashondelivery-outline' size={17} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500'>{t('colection')}: {currencyFormat(item.order_info?.total_bill_done_amount)}</span>
                    </div>}
                </div>
                <div className='flex-1 flex flex-row justify-end'>
                    <div className='text-lmd font-medium flex flex-row items-center flex-[0.5]'>
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.WAITING_PICK && <span>{t("wait_pick_cargo")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING && <span>{t("had_bill_of_lading")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.SHIPPING && <span>{t("Shipping")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER && <span>{t("ship_to_customer")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.ERROR && <span>{t("error")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED && <span>{t("shipped")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.OUT_OF_DATE && <span>{t("over_date")}</span>}
                        {Number(item.status) == SHIPPING_PROCESSING_TYPE.ROLLBACK && <span>{t("roll_back")}</span>}
                    </div>
                    <div className='flex flex-col items-end h-full'>
                        <DropdownSelectAction
                            item={item}
                            setAction={(value) => setAction(value)}
                        />
                    </div>
                </div>
            </div>

            {action == "update_tracking_code" && <ModalUpdateBillOflading
                onCloseModal={(value) => { setAction(value) }}
                openModal={action == "update_tracking_code"}
                item={item}
            />}
            {/* {action == "update_status" && <ModalUpdateTrackingStatus
                onCloseModal={(value) => { setAction(value) }}
                openModal={action == "update_status"}
                item={item}
            />} */}

            {action == "update_shipvendor" && <ModalExchangeSHippingPartner
                onCloseModal={(value) => { setAction(value) }}
                openModal={action == "update_shipvendor"}
                item={item}
            />}
        </div>

    )
})