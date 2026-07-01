import { ProductsInWarehouseContextType } from 'core-modules';
import { OverlayScrollbarsComponent } from 'overlayscrollbars-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { HeaderLeftItemProductInWarehouse } from './header-left-item-product-warehouse';
import { HeaderRightItemProductInWarehouse } from './header-right-item-product-warehouse';
import { ItemProductInWarehouse } from './item-product-in-warehouse';
import { ItemQuantityInWarehouse } from './item-quantity-in-warehouse';
interface IProps {
    context: any;
}
export const ProductInWarehouseList = ({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data } = useContext(context) as ProductsInWarehouseContextType;
    return (
        <OverlayScrollbarsComponent>
            <div className='flex flex-col h-full w-full' style={{ minWidth: 0 }}>
                <div className='flex flex-row w-full' >
                    <div className='flex flex-col sticky left-0 z-10'>
                        <HeaderLeftItemProductInWarehouse context={context} />
                        <div className=' bg-white'>
                            {data.map((item, index) =>
                                <ItemProductInWarehouse item={item} key={index} context={context} />
                            )}
                        </div>
                    </div>

                    <div className='flex flex-col'>
                        <HeaderRightItemProductInWarehouse context={context} />
                        {data.map((item, index) =>
                            <ItemQuantityInWarehouse item={item} key={index} />
                        )}
                    </div>
                </div>
            </div>
        </OverlayScrollbarsComponent>
    );
};
