import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CartAPI, IAddProductCart, ICart, IItemCart, IProduct, IProductCart, ProductAPI } from "../../../based/servers";
import { ProductOrderModel, ResponseUseCase } from "../../../models";
import { CartInCustomerUseCase, CustomerAddWishlistUseCase, CustomerDeleteProductCartUseCase, CustomerListWishlistUseCase, CustomerRemoveWishlistUseCase } from "../../customer";
import { CartInContactUseCase, DeleteProductCartUseCase } from "../usecase/cart-usecase";
import { AddWishlistUseCase, ListWishlistUseCase, RemoveWishlistUseCase } from "../usecase/wishlist-usecase";
import { useContactDetailContext } from "./ContactDetailProvider";

export class ManagerStateOrderData {
    @observable type?: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success" = "product_list";
    @observable priceTarget: number = 0;
    @observable wishlistData: IProduct[] = [];
    @observable cartData?: ICart = undefined;
    @observable productOrders: IItemCart[] = [];
    constructor() {
        makeObservable(this)
    }
}

export type ManagerStateOrderContextType = {
    type?: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success";
    setType: (value: "product_list" | "cart" | "wishlist" | "create_order" | "create_order_success") => void;
    priceTarget: number;
    setPriceTarget: (value: number) => void;
    onAddWishList: (leadId: string, productId: string) => Promise<void>;
    onRemoveWishList: (leadId: string, productId: string) => Promise<void>;
    wishlistData: IProduct[];
    cartData?: ICart;
    addToCard: (value: ProductOrderModel) => Promise<ResponseUseCase<any>>;
    productOrders: IItemCart[];
    setProductItems: (items: IItemCart[]) => void;
    onRefreshCart: () => void;
    removeItemInCart: (ids: number[]) => Promise<void>;
}

export const ManagerStateOrderContext = React.createContext<ManagerStateOrderContextType>({
    type: "product_list",
    setType: (value) => { },
    priceTarget: 0,
    setPriceTarget: (value) => { },
    onAddWishList: () => new Promise(() => { }),
    onRemoveWishList: () => new Promise(() => { }),
    wishlistData: [],
    cartData: undefined,
    addToCard: () => new Promise(() => { }),
    productOrders: [],
    setProductItems: (value) => { },
    onRefreshCart: () => { },
    removeItemInCart: (ids: number[]) => new Promise(() => { })
});

export function useManagerStateOrderContext(): ManagerStateOrderContextType {
    return useContext(ManagerStateOrderContext)
}

interface IProps {
    children: React.ReactNode;
    initType?: string;
}
export const ManagerStateOrderContextProvider = observer(({ children, initType }: IProps) => {
    const value = useProviderContext({ initType })
    return <ManagerStateOrderContext.Provider value={value}>{children}</ManagerStateOrderContext.Provider>
})

function useProviderContext({ initType }): ManagerStateOrderContextType {
    const { detail, type } = useContactDetailContext();
    const [stateAction, setStateAction] = useState<ManagerStateOrderData>(new ManagerStateOrderData());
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

    const onAddWishList = async (id: string, productId: string) => {
        if (type === "CONTACT") {
            let uc = new AddWishlistUseCase(id, productId);
            await uc.process();
        } else {
            let uc = new CustomerAddWishlistUseCase(id, productId);
            await uc.process();
        }
        getWishlist();
    }

    const onRemoveWishList = async (id: string, productId: string) => {
        if (type === "CONTACT") {
            let uc = new RemoveWishlistUseCase(id, productId);
            await uc.process();
        }
        else {
            let uc = new CustomerRemoveWishlistUseCase(id, productId);
            await uc.process();
        }
        getWishlist();

    }

    const getWishlist = async () => {
        if (type === "CONTACT") {
            let uc = new ListWishlistUseCase(String(detail?.id));
            let res = await uc.process();
            stateAction.wishlistData = res.Data.data;
        } else {
            let uc = new CustomerListWishlistUseCase(String(detail?.id));
            let res = await uc.process();
            stateAction.wishlistData = res.Data.data;
        }
    }
    useEffect(() => {
        getWishlist();
    }, [detail])

    const getCart = async () => {
        let uc;
        if (type === "CONTACT") {
            uc = new CartInContactUseCase(detail?.id!);
        } else {
            uc = new CartInCustomerUseCase(detail?.id!);
        }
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
        let param: IAddProductCart = {
            lead_id: undefined,
            customer_id: undefined,
            products: [product]
        }
        if (type === "CONTACT") {
            param.lead_id = detail?.id;
        } else {
            param.customer_id = detail?.id;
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
        if (!stateAction.cartData?.id || ids.length === 0) {
            return;
        }
        let uc;
        if (type === "CONTACT") {
            uc = new DeleteProductCartUseCase(stateAction.cartData?.id!, ids);
        } else {
            uc = new CustomerDeleteProductCartUseCase(stateAction.cartData?.id!, ids);
        }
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