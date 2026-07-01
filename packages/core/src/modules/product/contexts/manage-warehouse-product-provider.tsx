
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CountingUnit, FormattedCountingUnit, FormattedDataWarehouseHistory, FormattedProduct, FormattedWarehouse, Product, ProductAPI, UnitWarehouseHistory, Warehouse, WarehouseHistoryModel } from '../../../based/servers';
import { useCoreStores } from '../../../stores';
import { ProductDetailUsecase } from '../usecase';

export class WarehouseProductFilterType extends IContextFilter {
    @observable warehouse_id?: number = undefined
    @observable product_id?: number = undefined
    constructor() {
        super();
        makeObservable(this);
    }
};
export class WarehouseProductContextType extends IBaseContextType<FormattedDataWarehouseHistory, WarehouseProductFilterType> {
    getWarehouseQuantity!: () => Promise<any>;
    dataInventoryProduct: FormattedProduct[] = []
    getListWarehouseHistory!: (filter: WarehouseProductFilterType, index: number, pageSize?: number) => Promise<{ count: number; list: FormattedDataWarehouseHistory[]; offset: number; }>;
};

export const WarehouseProductContext = React.createContext<WarehouseProductContextType | null>(null);
interface IProviderProps {
    children: React.ReactNode,
    idProduct: number
}

const WarehouseProductProvider = observer(({ children, idProduct }: IProviderProps) => {
    const { cacheStore } = useCoreStores()

    const idWarehouse = React.useState(cacheStore.warehouses[0]?.id)
    const [dataInventoryProduct, setDataInventoryProduct] = React.useState<FormattedProduct[]>([])
    const context = useBaseContextProvider<WarehouseProductFilterType, FormattedDataWarehouseHistory>(
        new WarehouseProductFilterType(),
        request,
    );

    React.useMemo(() => {
        // context.filter.warehouse_id = idWarehouse[0]
        context.onRefresh();
    }, [])

    async function request(
        filter: WarehouseProductFilterType,
        index: number,
        pageSize = 5
    ): Promise<{ count: number, list: FormattedDataWarehouseHistory[], offset: number }> {
        const uc = new ProductDetailUsecase();
        filter.product_id = idProduct;
        const resAPi = await uc.getListWarehouseHistory({
            ...filter,
        }, index, pageSize)
        return {
            count: resAPi?.count || 0,
            list: transformDataWarehouseHistory(resAPi?.list || []),
            offset: index,
        };
    }

    const formatWarehouseData = (warehouse: Warehouse): FormattedWarehouse => {
        const formattedQtyDetail: FormattedCountingUnit[] = [];
        const unitMap: { [key: number]: FormattedCountingUnit } = {};

        const addQuantities = (source: CountingUnit[] | null, key: keyof Omit<FormattedCountingUnit, 'counting_unit_id' | 'counting_unit_name'>) => {
            if (source) {
                source.forEach(unit => {
                    if (!unitMap[unit.counting_unit_id]) {
                        unitMap[unit.counting_unit_id] = {
                            counting_unit_id: unit.counting_unit_id,
                            counting_unit_name: unit.counting_unit_name,
                            available: 0,
                            saleable: 0,
                            waiting_export: 0,
                            up_coming: 0,
                        };
                    }
                    unitMap[unit.counting_unit_id][key] = unit.qty;
                });
            }
        };

        addQuantities(warehouse.qty_detail.available, 'available');
        addQuantities(warehouse.qty_detail.saleable, 'saleable');
        addQuantities(warehouse.qty_detail.waiting_export, 'waiting_export');
        addQuantities(warehouse.qty_detail.up_coming, 'up_coming');

        // Convert map to array
        Object.values(unitMap).forEach(unit => {
            formattedQtyDetail.push(unit);
        });

        return {
            warehouse_id: warehouse.warehouse_id,
            warehouse_name: warehouse.warehouse_name,
            qty_detail: formattedQtyDetail,
        };
    };

    const transformDataWarehouseHistory = (data: WarehouseHistoryModel[]): FormattedDataWarehouseHistory[] => {
        return data.map((item) => {
            const unitMap: { [key: number]: UnitWarehouseHistory } = {};

            item.qty_changes.forEach((change) => {
                unitMap[change.counting_unit_id] = {
                    counting_unit_id: change.counting_unit_id,
                    counting_unit_name: change.counting_unit_name,
                    qty_change: change.qty,
                    remaining_qty: null,
                    price: change.price,
                    importlist_id: change.importlist_id,
                };
            });

            item.remaining_qty.forEach((remaining) => {
                if (!unitMap[remaining.counting_unit_id]) {
                    unitMap[remaining.counting_unit_id] = {
                        counting_unit_id: remaining.counting_unit_id,
                        counting_unit_name: remaining.counting_unit_name,
                        qty_change: null,
                        remaining_qty: remaining.qty,
                        price: null,
                        importlist_id: null,
                    };
                } else {
                    unitMap[remaining.counting_unit_id].remaining_qty = remaining.qty;
                }
            });

            return {
                id: item.id,
                warehouse_id: item.warehouse_id,
                changed_at: item.changed_at,
                ref_object_type: item.ref_object_type,
                ref_object_reason_type: item.ref_object_reason_type,
                ref_object_code: item.ref_object_code,
                unit: Object.values(unitMap),
                created_by_name: item.created_by_name,
                ref_object_id: item.ref_object_id,
            };
        });
    };

    const formatProductData = (products: Product[]): FormattedProduct[] => {
        return products.map(product => {
            return {
                product_id: product.product_id,
                qty: product.qty.map(formatWarehouseData),
            };
        });
    };


    const getWarehouseQuantity = async (): Promise<{ status: boolean, data: FormattedProduct[], message: string }> => {
        const res: { data: FormattedProduct[], status: boolean, message: string } = {
            data: [],
            status: false,
            message: ''
        }
        const params = {
            product_ids: idProduct
        }
        const resApi = await ProductAPI.getProductsQuantity(params);
        if (resApi.Status) {

            const datas3 = formatProductData(resApi?.Data?.data);
           
            res.data = datas3;
            res.status = true;
            res.message = resApi.Message

            setDataInventoryProduct(datas3);
        }
        return res;
    }

    async function getListWarehouseHistory(
        filter: WarehouseProductFilterType,
        index: number,
        pageSize = 5
    ): Promise<{ count: number, list: FormattedDataWarehouseHistory[], offset: number }> {
        const uc = new ProductDetailUsecase();
        filter.product_id = idProduct;
        const resAPi = await uc.getListWarehouseHistory({
            ...filter,
        }, index, pageSize)
        return {
            count: resAPi?.count || 0,
            list: transformDataWarehouseHistory(resAPi?.list || []),
            offset: index,
        };
    }
    React.useEffect(() => {
        getWarehouseQuantity();
    }, [idProduct])

    return <WarehouseProductContext.Provider value={{
        ...context,
        getWarehouseQuantity,
        dataInventoryProduct,
        getListWarehouseHistory
    }}>
        {children}
    </WarehouseProductContext.Provider >
})
export { WarehouseProductProvider };

