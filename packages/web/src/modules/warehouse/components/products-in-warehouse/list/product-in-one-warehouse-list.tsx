import { ProductsInWarehouseContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ItemProductInOneWarehouse } from './one-warehouse/item-product-in-one-warehouse';
import { ItemQuantityInOneWarehouse } from './one-warehouse/item-quantity-in-one-warehouse';
interface IProps {
    context: any;
}
export const ProductInOneWarehouseList = ({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data } = useContext(context) as ProductsInWarehouseContextType;
    return (
        <div className='flex flex-col h-full w-full overflow-y-auto' style={{ minWidth: 0, }}>
            <div className='flex flex-row w-full' >
                <div className='flex flex-col'>
                    {/* <HeaderLeftItemProductInOneWarehouse context={context} /> */}
                    {data.map((item, index) =>
                        <ItemProductInOneWarehouse item={item} key={index} context={context} />
                    )}
                </div>
                <div className='flex flex-col w-full'>
                    {/* <HeaderRightItemProductInOneWarehouse context={context} /> */}
                    {data.map((item, index) =>
                        <ItemQuantityInOneWarehouse item={item} key={index} context={context} />
                    )}
                </div>
            </div>
        </div>
    );
};
