import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CartAPI, IAddProductCart, ICart, IItemCart, IProduct, IProductCart, ProductAPI } from "../../../based/servers";
import { ProductOrderModel, ResponseUseCase } from "../../../models";
import { CartInCustomerUseCase, CustomerDeleteProductCartUseCase } from "../usecase/customer-cart-usecase";
import { CustomerAddWishlistUseCase, CustomerListWishlistUseCase, CustomerRemoveWishlistUseCase } from "../usecase/customer-wishlist-usecase";
import { useCustomerDetailContext } from "./CustomerDetailProvider";

export class CustomerManagerStateOrderData {
    @observable type?: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success" = "product_list";
    @observable priceTarget: number = 0;
    @observable wishlistData: IProduct[] = [];
    @observable cartData?: ICart = undefined;
    @observable productOrders: IItemCart[] = [];
    constructor() {
        makeObservable(this)
    }
}

export type CustomerManagerStateOrderContextType = {
    type?: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success";
    setType: (value: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success") => void;
    priceTarget: number;
    setPriceTarget: (value: number) => void;
    onAddWishList: (customerId: string, productId: string) => void;
    onRemoveWishList: (customerId: string, productId: string) => void;
    wishlistData: IProduct[];
    cartData?: ICart;
    addToCard: (value: ProductOrderModel) => Promise<ResponseUseCase<any>>;
    productOrders: IItemCart[];
    setProductItems: (items: IItemCart[]) => void;
    onRefreshCart: () => void;
    removeItemInCart: (ids: number[]) => Promise<void>;
}

export const CustomerManagerStateOrderContext = React.createContext<CustomerManagerStateOrderContextType>({
    type: "product_list",
    setType: (value) => { },
    priceTarget: 0,
    setPriceTarget: (value) => { },
    onAddWishList: () => { },
    onRemoveWishList: () => { },
    wishlistData: [],
    cartData: undefined,
    addToCard: () => new Promise(() => { }),
    productOrders: [],
    setProductItems: (value) => { },
    onRefreshCart: () => { },
    removeItemInCart: (ids: number[]) => new Promise(() => { })
});

export function useCustomerManagerStateOrderContext(): CustomerManagerStateOrderContextType {
    return useContext(CustomerManagerStateOrderContext)
}

interface IProps {
    children: React.ReactNode;
    initType?: string;
}
export const CustomerManagerStateOrderContextProvider = observer(({ children, initType }: IProps) => {
    const value = useProviderContext({ initType })
    return <CustomerManagerStateOrderContext.Provider value={value}>{children}</CustomerManagerStateOrderContext.Provider>
})

function useProviderContext({ initType }): CustomerManagerStateOrderContextType {
    const { detail } = useCustomerDetailContext();
    const [stateAction, setStateAction] = useState<CustomerManagerStateOrderData>(new CustomerManagerStateOrderData())

    useEffect(() => {
        if (initType) {
            stateAction.type = initType;
        }
    }, [initType])

    const setType = (value: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success") => {
        stateAction.type = value;
    }

    const setProductItems = (items: IItemCart[]) => {
        stateAction.productOrders = items
    }

    const setPriceTarget = (id: number) => {
        stateAction.priceTarget = id;
    }

    const onAddWishList = async (customerId: string, productId: string) => {
        let uc = new CustomerAddWishlistUseCase(customerId, productId);
        await uc.process();
        getWishlist();
    }

    const onRemoveWishList = async (customerId: string, productId: string) => {
        let uc = new CustomerRemoveWishlistUseCase(customerId, productId);
        await uc.process();
        getWishlist();
    }

    const getWishlist = async () => {
        let uc = new CustomerListWishlistUseCase(String(detail?.id));
        let res = await uc.process();
        stateAction.wishlistData = res.Data.data;
    }
    useEffect(() => {
        getWishlist();
    }, [detail])

    const getCart = async () => {
        let uc = new CartInCustomerUseCase(detail?.id!);
        let res = await uc.process();
        if (res.Data.data && res.Data.data.length > 0)
            stateAction.cartData = res.Data.data[0];
        else {
            stateAction.cartData = { ...stateAction.cartData, items: [] };
        }
        if (stateAction.cartData) {
            let productIds = stateAction.cartData.items.map(x => x.product_id);
            const resProducts = await ProductAPI.listProduct({ id: productIds.join(','), include: "children" })
            let products: IProduct[] = [];
            if (resProducts.Data.data) {
                products = resProducts.Data.data;
            }
            stateAction.cartData.items.map((item) => {
                item.product = products.find(x => x.id === item.product_id);
            })
        }
    }

    useEffect(() => {
        if (detail)
            getCart();
    }, [detail]);

    const onRefreshCart = () => {
        getCart();
    }

    const addToCard = async (item: ProductOrderModel): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        let product: IProductCart = {
            product_id: item.product?.id!,
            product_name: item.product?.name!,
            sku: item.config?.sku!,
            barcode: item.config?.barcode,
            qty: item.config?.quantity,
            image_ids: item.product?.image_ids,
            counting_units: item.product?.counting_units,
            child_id: item.config?.child_id!,
            super_attributes: item.config?.configurable_attribute!,
            customer_group_id: item.config?.customer_group_id
        }
        console.log('detail', detail)
        let param: IAddProductCart = {
            customer_id: detail?.id,
            products: [product]
        }
        let res = await CartAPI.addToCart(param);
        if (res.Status) {
            uc.status = true;
            getCart();
        } else {
            uc.message = res.Message;
        }
        return uc;
    }

    const removeItemInCart = async (ids: number[]) => {
        let uc = new CustomerDeleteProductCartUseCase(stateAction.cartData?.id!, ids);
        let res = await uc.process();
        if (res.Status) {
            stateAction.cartData!.items = stateAction.cartData!.items.filter(x => !ids.includes(x.id));
        }
    }

    return {
        type: stateAction.type,
        priceTarget: stateAction.priceTarget,
        wishlistData: stateAction.wishlistData,
        cartData: stateAction.cartData,
        setType: setType,
        setPriceTarget,
        onAddWishList,
        onRemoveWishList,
        addToCard,
        setProductItems,
        onRefreshCart,
        productOrders: stateAction.productOrders,
        removeItemInCart,
    };
}