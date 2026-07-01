import classNames from 'classnames';
import { OrderInShippingProcess } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { ItemPackageInfor } from './item-package-infor';

interface IProps {
    item: OrderInShippingProcess;
    context?: any;
    index: any
}

export const PackageCallAuto = observer(({ item, context, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    return (
        <div className='w-full flex flex-col'>
            <div className={classNames('w-full flex flex-row justify-between bg-gray-50 py-2 px-3 border-b border-gray-100', { "mt-1": index == 0 })}>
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
                <div className='flex flex-row space-x-2 items-center'>
                    <span>{item.warehouse_info?.name}</span>
                    <IconBase className="" icon='infor-outline' size={16} color={Colors.blue[400]} />
                </div>
            </div >
            {item.packageInCalling?.map((pack, index) =>
                <ItemPackageInfor key={index} item={pack} />
            )}
        </div>
    );
})


