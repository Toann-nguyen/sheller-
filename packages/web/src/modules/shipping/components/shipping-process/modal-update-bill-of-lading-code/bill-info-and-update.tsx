import { currencyFormat } from 'core-common';
import { PackageTransportModelExtend } from 'core-server';
import { observer } from "mobx-react";
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { IconBase, ImageView } from 'web-components';
interface IProps {
    item: PackageTransportModelExtend
}

export const BillInforAndUpdate = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    return (
        <div className='w-full flex-1 px-4 py-3 flex flex-col space-y-5'>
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
            <div className='flex flex-row w-full'>
                <div className='flex-1 flex flex-col space-y-2.5'>
                    <span className='text-llg font-medium'>{t("shipping_unit")}</span>
                    <div className='flex flex-row w-full space-x-2'>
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
                <div className='flex-1 flex flex-col space-y-2.5'>
                    <span className='text-llg font-medium'>{t("transport_code")}:</span>
                    <input
                        value={item?.transport_code}
                        onChange={(e) => item!.transport_code = e.target.value}
                        className='outline-none border-b border-gray-100'
                    />
                </div>
            </div>
        </div>
    )
})