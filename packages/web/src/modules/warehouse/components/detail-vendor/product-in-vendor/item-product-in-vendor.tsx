import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListProductVendorModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface Iprops {
    item: ListProductVendorModel
}

export const ItemProductInVendor = observer(({ item }: Iprops) => {
        const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });

        return <div className='flex flex-row justify-between w-full border-b space-x-2 p-3 cursor-pointer text-gray-900' >
            <div className="flex gap-2">
                {item.image_ids && item.image_ids?.length > 0 ?
                    <ImageView id={item.image_ids[0]} className="w-20 h-20 object-cover flex-none" />
                    :
                    <div className="w-20 h-20 flex-none object-cover flex justify-center items-center p-3 border border-gray-100">
                        <img src={'/images/logo.png'} />
                    </div>
                }
                <div className='flex flex-col gap-2 w-full'>
                    <div className='font-medium text-lmd'>{item?.name}</div>
                    <div className='flex flex-col text-gray-700 text-lxs gap-1'>
                        <span>{t('manufacture')}: {item?.product_by || t('do_not_have')}</span>
                        <span>{t('origin')}: {item?.made_in || t('do_not_have')}</span>
                        <span>{t('vendor_is')}: {item?.vendor_name || t('do_not_have')}</span>
                    </div>
                </div>
            </div>
            <div className="flex mt-2 w-[50%] space-x-2">
                <div className='w-[40%] flex-none flex flex-col gap-1'>
                    <div className="text-lxs text-gray-500">{t('import')}:</div>
                    <div className="flex flex-col">
                        {item?.last_inventory_import?.map((item2, index) => {
                            return (
                                <span key={index} className="text-lmd">{currencyFormat(item2?.price)} {CURRENCY_MONEY.VND} / {item2?.counting_unit_name}</span>
                            )
                        })}
                    </div>
                </div>
                <div className='w-[30%] flex-none flex flex-col gap-1'>
                    <div className="text-lxs text-gray-500">{t('inventory')}:</div>
                    <div className="flex flex-col">
                        {item?.remaining?.map((item2, index) => {
                            return (
                                <span key={index} className="text-lmd">{`${item2?.total_quantity} ${item2?.counting_unit_name}`}</span>
                            )
                        })}
                    </div>
                </div>
                <div className='w-[30%] flex-none flex flex-col gap-1'>
                    <div className="text-lxs text-gray-500">{t('selled')}:</div>
                    <div className="flex flex-col">
                        <span className="text-lmd">{item?.total_sales}</span>
                    </div>
                </div>
            </div>
            <div className='w-[10%] flex-none'>
                <div className="w-full">
                    <div className="flex justify-end">
                        <div className="w-0 h-0 border-t-[24px] border-t-transparent  border-r-[8px] border-r-orange-400"></div>
                        <div className="flex-none py-[3px] px-3 bg-orange-400 flex gap-2 items-center">
                            <IconBase icon='product-outline' className='cursor-pointer' color={Colors.white} size='14' />
                            <span className="text-white text-lmd">Sản phẩm</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-1 ">
                        <IconBase icon='pause-outline' className='cursor-pointer' color={Colors.orange[400]} size='16' />
                        {item?.is_active === 1
                            ?
                            <span className="text-orange-400 text-lmd">{t('active')}</span>
                            : <span className="text-orange-400 text-lmd">{t('inactive')}</span>
                        }
                    </div>
                </div>
            </div>
        </div>
    }
)