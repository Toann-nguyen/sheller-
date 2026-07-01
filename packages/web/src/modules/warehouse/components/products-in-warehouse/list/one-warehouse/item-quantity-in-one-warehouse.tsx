import { ProductsInWarehouseContextType } from 'core-modules';
import { useCoreStores } from 'core-store';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
interface IProps {
    item: any;
    context: any;
}
export const ItemQuantityInOneWarehouse = ({ item, context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { cacheStore } = useCoreStores();
    const { data, warehouseId } = useContext(context) as ProductsInWarehouseContextType;
    return (
        <div className='flex flex-row'>
            {cacheStore.warehouses.filter(x => x.id === warehouseId).map((obj, index) =>
                <div key={index} className="w-full h-[120px] flex flex-col justify-center items-center border-b border-r">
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
