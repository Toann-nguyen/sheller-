import { ProductsInWarehouseContextType } from 'core-modules';
import { useCoreStores } from 'core-store';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
interface IProps {
    context: any;
}
export const HeaderRightItemProductInOneWarehouse = ({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data, warehouseId } = useContext(context) as ProductsInWarehouseContextType;
    const { cacheStore } = useCoreStores();
    let warehouse = cacheStore.warehouses.find(x => x.id === warehouseId);
    return (
        <div className="w-full h-[64px] flex flex-col justify-center items-center border-b border-r">
            <span className='text-lmd text-center font-medium'>{warehouse?.name}</span>
        </div>

    );
};
