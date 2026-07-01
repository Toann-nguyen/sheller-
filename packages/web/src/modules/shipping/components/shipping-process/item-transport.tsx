import classNames from 'classnames';
import { priceFormatter } from 'core-common';
import { OrderInShippingProcess } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
import { ItemPackageInfor } from './item-package-infor';

interface IProps {
    item: OrderInShippingProcess;
    context?: any;
    index: any
}

export const ItemTransport = observer(({ item, context, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const handleChangeOrderCheck = () => {
        let hasChildCheck = item.packages.some(el => el.isCheck === true)
        if (hasChildCheck) {
            item.packages = item.packages.map(el => {
                el.isCheck = false
                return el
            })
        }
        if (!hasChildCheck) {
            item.packages = item.packages.map(el => {
                el.isCheck = true
                return el
            })
        }
    }

    return (
        <div className={classNames('w-full ', { "mt-1": index == 0 })}>
            <div className='flex flex-row w-full  px-3 py-2 bg-gray-50 space-x-3 items-center'>
                <CheckBox
                    checked={item.packages.some(el => el.isCheck === true)}
                    className='w-8'
                    size='md'
                    primary
                    onChange={() => handleChangeOrderCheck()}
                />
                <div className='flex flex-col space-y-1 flex-[2]'>
                    <span className='text-lmd font-medium'>#{item.code}</span>
                    <div className='flex flex-col'>
                        <div className='flex flex-row space-x-2 items-center'>
                            <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-xs text-gray-500'>{item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                        </div>
                        <div className='flex flex-row space-x-2 items-center'>
                            <IconBase icon='location-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-xs text-gray-500 truncate block'>{item.shipping_address?.address} {item.shipping_address?.province} {item.shipping_address?.district} {item.shipping_address?.ward}</span>
                        </div>
                    </div>
                </div>
                <div className='flex-1 flex flex-row space-x-2 items-center'>
                    <span>{item.warehouse_info?.name}</span>
                    <IconBase className="" icon='infor-outline' size={16} color={Colors.blue[400]} />
                </div>
                <div className='flex-1 flex flex-col space-y-2'>
                    <div className='flex flex-row items-center space-x-2'>
                        <IconBase icon='pricing-outline' size={17} color={Colors.gray[500]} />
                        <div className='relative'>
                            <span className='text-lmd font-medium'>{t("quantitative")}:</span>
                            <span className='inline-block -translate-y-1'>
                                <IconBase className="" icon='infor-outline' size={12} color={Colors.blue[400]} />
                            </span>
                            :
                        </div>
                        <span className='text-lmd font-medium'>{item.TotalEstimateQuantitativeShippingFee}</span>
                    </div>
                    {item.total_bill_done_amount && <div className='flex flex-row space-x-2'>
                        <IconBase icon='card-outline' size={17} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500'>{t("customer_pay")}: {item.total_bill_done_amount}</span>
                    </div>}
                </div>
                <div className='flex-1 flex flex-row justify-end'>
                    <span className={classNames(
                        { "text-green-300": item.TotalShippingProfit >= 0 },
                        { "text-red-300": item.TotalShippingProfit < 0 }
                    )}
                    >{item.TotalShippingProfit >= 0 ? "+" : "-"} {priceFormatter(item.TotalShippingProfit)}</span>
                    <div className='ml-[51px]'>
                        <span className='text-white inline-block px-1 skew-x-[350deg] bg-blue-600'>COD</span>
                    </div>
                </div>
            </div>
            {item.packages.map((pack, index) =>
                <ItemPackageInfor key={index} item={pack} />
            )}
        </div >
    );
});


