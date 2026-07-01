import * as React from 'react';
import { IDataProducts, IQuantityCompound, ITax, ProductInContractModel } from '../../../based/servers';
import { OrdersUseCase } from '../usecase/orders-usecase';
export class EditDetailOrderContextType {
    data?: IDataProducts;
    loading?: boolean;
    onSubmit!: () => void
};

export const EditDetailOrderContext = React.createContext<EditDetailOrderContextType>({
    data: new IDataProducts(),
    loading: false,
    onSubmit: () => { }
});

export function useEditDetailOrderContext(): EditDetailOrderContextType {
    return React.useContext(EditDetailOrderContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
};



export const EditDetailOrderProvider = ({ children, id }: IProviderProps) => {
    const context = useEditDetailOrderContext()
    const [data, setData] = React.useState<IDataProducts>(new IDataProducts());
    const [loading, setLoading] = React.useState<boolean>(false);

    React.useEffect(() => {
        if (id)
            getDetail();
    }, [id])

    const getDetail = React.useCallback(async () => {
        setLoading(true)
        let uc = new OrdersUseCase();
        let res = await uc.fetchDetailInternal2(id);
        if (res.status) {
            data.order = res.data;
        }
        setLoading(false)
    }, [id]);

    React.useEffect(() => {
        if (data.order?.sales_order_items) {
            data.product_list = [];
            let x = new ProductInContractModel();
            let p = data.order.sales_order_items.map((item, index) => {
                x.id = item.product_id;
                x.name = item.name;
                x.image_ids = item.image_ids;
                x.barcode = item.barcode;
                x.sku = item.sku;
                x.taxes = []
                let t: ITax[] = [];
                if (item.taxes && item.taxes.length > 0) {
                    t = item.taxes.map(x => ({
                        name: x.name,
                        id: x.id,
                        rate: x.rate
                    }));
                }
                x.taxes = t
                x.expected_quantity! = [];
                let qty = new IQuantityCompound();
                let px = item.quantity!.map((q) => {
                    qty.price = q.price;
                    qty.quantity = q.qty_ordered;
                    qty.value_total = q.price! * q.qty_ordered!;
                    qty.unit = {
                        name: q.counting_unit_name,
                        id: q.counting_unit_id
                    }
                    return qty
                })
                x.expected_quantity = px
                return x;
            });
            data.product_list = [...data.product_list, ...p]
        }

    }, [data.order?.sales_order_items])
    const onCheck = () => {
        let isCheck = true
        if (data.product_list.length == 0) {
            isCheck = false
            data.isCheckValidate = true
        }
        data.product_list?.forEach(product => {
            product.errorMinLength = undefined
            if (product.expected_quantity.length == 0) {
                isCheck = false
                product.errorMinLength = "error_unit_compound"
            }
            product.expected_quantity.forEach(item => {
                item.error_price_min = undefined
                item.error_qty_min = undefined
                if (item.price == 0) {
                    isCheck = false
                    item.error_price_min = "error_price_min"
                }
                if (item.quantity == 0) {
                    isCheck = false
                    item.error_qty_min = "error_qty_min"
                }
            })
        })

        return isCheck;
    }
    const onSubmit = () => {
        if (!onCheck()) return;
    }

    return <EditDetailOrderContext.Provider value={{
        ...context,
        data,
        loading,
        onSubmit

    }}>
        {children}
    </EditDetailOrderContext.Provider>
}



