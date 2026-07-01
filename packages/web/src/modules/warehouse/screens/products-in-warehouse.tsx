import { Tabs } from 'antd';
import classNames from 'classnames';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ListProductsInWarehouse } from '../containers/products-in-warehouse/list/list-product-in-warehouse';
import { ProductsInWarehouseHeader } from '../containers/products-in-warehouse/list/products-in-warehouse-header';

export const ProductsInWarehouseScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    let [menus, setMenus] = useState<any[]>([])
    const { cacheStore } = useCoreStores();


    useEffect(() => {
        let dataTab: any[] = cacheStore.warehouses.map((item) => {
            return {
                id: item.id,
                name: item.name
            }
        });
        setMenus([{
            id: 0,
            name: t("all"),
        },
        ...dataTab
        ])
    }, [cacheStore.warehouses, ready])

    const renderTab = (warehouseId) => {
        return <ListProductsInWarehouse warehouseId={warehouseId} />
    }

    return <div className={classNames("w-full h-full flex flex-col")}>
        <ProductsInWarehouseHeader />
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {menus.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 min-w-[100px] justify-center', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
});
