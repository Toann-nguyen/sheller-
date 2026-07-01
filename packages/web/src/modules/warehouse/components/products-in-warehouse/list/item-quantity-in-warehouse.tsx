import classNames from 'classnames';
import { useCoreStores } from 'core-store';
import { useTranslation } from 'react-i18next';
interface IProps {
    item: any;
}
export const ItemQuantityInWarehouse = ({ item }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { cacheStore } = useCoreStores();

    return (
        <div className='flex flex-row'>
            {cacheStore.warehouses.map((obj, index) =>
                <div key={index} className={classNames("h-[120px] flex-none  flex flex-col justify-center items-center border-b border-r", { "w-[500px]": cacheStore.warehouses.length === 1 }, { "w-[162px]": cacheStore.warehouses.length > 1 })}>
                    {item.qty.find(x => x.warehouse_id === obj.id)?.qty_detail?.map((qty) =>
                        <div className='text-left' key={qty.counting_unit_id}>
                            <span>{qty.qty} {qty.counting_unit_name}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
