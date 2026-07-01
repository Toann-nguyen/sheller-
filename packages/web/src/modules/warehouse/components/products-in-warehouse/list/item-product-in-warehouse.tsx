import { useTranslation } from 'react-i18next';
import { IconBase, ImageView } from 'web-components';
interface IProps {
    item: any;
    context: any;
}
export const ItemProductInWarehouse = ({ item, context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });

    const result = item.qty.reduce((accumulator, item) => {
        item.qty_detail.forEach((detail) => {
            const index = accumulator.findIndex((element) => element.counting_unit_id === detail.counting_unit_id);
            if (index !== -1) {
                accumulator[index].qty += detail.qty;
            } else {
                accumulator.push({
                    counting_unit_id: detail.counting_unit_id,
                    counting_unit_name: detail.counting_unit_name,
                    qty: detail.qty
                });
            }
        });
        return accumulator;
    }, []);

    return (
        <div className='flex flex-row h-[120px] flex-none'>
            <div className='flex flex-row w-[486px] flex-none space-x-2 border-b border-r py-2.5 px-3'>
                <div className="w-[100px] h-[100px] bg-white rounded flex justify-center items-center">
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className='object-contain w-[100px] h-[100px]' />
                        :
                        <img src={'/images/logo.png'} />
                    }
                </div>
                <div className='flex flex-col text-gray-700 space-y-1'>
                    <span className='font-medium text-lmd mb-1 text-black'>{item.name}</span>
                    <span className='text-lxs mt-1'>SKU: {item.sku}</span>
                    <span className='text-lxs mt-0.5'>Barcode: {item.barcode}</span>
                    {item.categories && item.categories.length > 0 &&
                        <div className='flex flex-row space-x-1 items-center mt-0.5'>
                            <IconBase icon='tag-outline' size={12} />
                            <span className='text-lxs'>{item.categories?.map(x => x.name).join(", ")}</span>
                        </div>
                    }
                </div>
            </div>
            <div className="w-[162px] h-[120px] bg-gray-50 flex-none  flex flex-col justify-center items-center border-b border-r">
                {result.map((qty, index) =>
                    <div className='text-left' key={index}>
                        <span>{qty.qty} {qty.counting_unit_name}</span>
                    </div>
                )}
            </div>
        </div>
    );
};
