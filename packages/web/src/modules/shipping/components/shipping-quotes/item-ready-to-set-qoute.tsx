import { ShippingQuoteOrderExtend } from 'core-server';
import { observer } from 'mobx-react';
import Barcode from 'react-barcode';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    item: ShippingQuoteOrderExtend;
}

export const ItemReadyToSetQuote = observer(({ item }: IProps) => {

    return (
        <div className='flex flex-col w-full'>
            <div className='flex flex-col px-3 py-2 space-y-1 w-full bg-gray-50 h-[66px]'>
                <div className='flex flex-row justify-between items-center'>
                    <span className='text-lmd font-medium'>#{item.code}</span>
                    <div className='flex flex-row space-x-2 items-center'>
                        <span>{item.warehouse_info?.name}</span>
                        <IconBase icon='infor-outline' size={16} color={Colors.blue[400]} />
                    </div>
                </div>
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
            <div className='w-full flex flex-col'>
                {item.packages?.map((pack, index) =>
                    <div key={index} className='flex flex-row w-full px-3 py-2 space-x-3 items-start border-b border-gray-100 border-r h-[66px]'>
                        <div className='flex flex-row space-x-2 flex-[2]' >
                            <Barcode value={pack.code || ""} width={1} height={36} displayValue={false} margin={0} />
                            <div className='flex flex-col flex-1'>
                                <div className='flex flex-row space-x-1 items-center'>
                                    <span className='text-lmd font-medium'>{pack.code}</span>
                                </div>
                                <div className='flex flex-col'>
                                    <div className='flex flex-row space-x-2 items-center'>
                                        <IconBase icon='product-outline' size={12} color={Colors.gray[500]} />
                                        <span className='text-xs text-gray-500 break-all block'>{pack.specification_name}, {pack.material_name}, {Number(pack.long)}x{(Number(pack.width))}x{Number(pack.height)}</span>
                                    </div>
                                    <div className='flex flex-row space-x-2 items-center'>
                                        <IconBase icon='scales-outline' size={12} color={Colors.gray[500]} />
                                        <span className='text-xs text-gray-500'>{pack.weight} g</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
});


