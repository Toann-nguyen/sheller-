import { Spin } from 'antd';
import { StatusWarehouse } from 'core-assets';
import { ProductsInWarehouseContext, ProductsInWarehouseContextType, ProductsInWarehouseProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ListAdvanceSort2 } from 'src/based/components/list/list-advance-sort-2';
import { ListToolbar2 } from 'src/based/components/list/list-toolbar-2';
import { FilterProductInWareHouse } from 'src/modules/warehouse/components/products-in-warehouse/list/filter-product-in-warehouse';
import { ProductInOneWarehouseList } from 'src/modules/warehouse/components/products-in-warehouse/list/product-in-one-warehouse-list';
import { ProductInWarehouseList } from 'src/modules/warehouse/components/products-in-warehouse/list/product-in-warehouse-list';

interface IProps {
    warehouseId: number;
}

export const ListProductsInWarehouse = observer(({ warehouseId }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const dataSort = [
        {
            key: '-' + StatusWarehouse.name,
            label: t('nameAZ') || ''
        },
        {
            key: '+' + StatusWarehouse.name,
            label: t('nameZA') || ''
        }
    ];

    return (
        <div className='flex flex-col h-full w-full overflow-hidden relative'>
            <ProductsInWarehouseProvider warehouseId={warehouseId}>
                <>
                    <ListAdvanceSort2 context={ProductsInWarehouseContext} dataSort={dataSort} />
                    <FilterProductInWareHouse context={ProductsInWarehouseContext} />
                    <ListToolbar2 context={ProductsInWarehouseContext} label={t("product")!} />
                    {warehouseId === 0 &&
                        <ProductInWarehouseList context={ProductsInWarehouseContext} />
                    }
                    {warehouseId !== 0 &&
                        <ProductInOneWarehouseList context={ProductsInWarehouseContext} />
                    }
                    <Loading context={ProductsInWarehouseContext} />
                </>
            </ProductsInWarehouseProvider>
        </div>
    );
});

const Loading = ({ context }: { context: any }) => {
    const { loading } = useContext(context) as ProductsInWarehouseContextType;

    if (loading)
        return <div className='absolute flex justify-center items-center left-0 right-0 top-0 bottom-0 w-full h-full bg-[rgba(255,255,255,0.5)] z-50'>
            <Spin size='large' />
        </div>
    return null;
}