import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { ProductPurchasedModel } from "src/model/purchased-model";
import { SetupAPI } from "src/server-api/api/setup.api";
import { Toast } from "web-components";
import { useStores } from "web-gateway-store";


export type ListPurchasedContextType = {
    data: ProductPurchasedModel[];
    onLockOrder: (order_id) => Promise<any>;
    onUnlockOrder: (order_id) => Promise<any>;
    onActiveOrder: (order_id) => Promise<any>;
    onCancelOrder: (order_id) => Promise<any>;
    onRemoveOrder: (order_id) => Promise<any>;

};

export const ListPurchasedContext = createContext<ListPurchasedContextType>({
    data: [],
    onLockOrder: (order_id) => new Promise<any>(() => { }),
    onUnlockOrder: (order_id) => new Promise<any>(() => { }),
    onActiveOrder: (order_id) => new Promise<any>(() => { }),
    onCancelOrder: (order_id) => new Promise<any>(() => { }),
    onRemoveOrder: (order_id) => new Promise<any>(() => { }),
});

export function useListPurchasedContext(): ListPurchasedContextType {
    return useContext(ListPurchasedContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const ListPurchasedContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<ProductPurchasedModel[]>([]);
    const { sessionStore } = useStores();

    const getListProducts = async () => {
        const res = await SetupAPI.getListPackaged(sessionStore.profile?.company.id)
        if (res.Status) {
            return res.Data.data
        }
        return null
    }

    const initData = async () => {
        let data_purchased = await getListProducts();
        if (data_purchased.length > 0) {
            setData(data_purchased)
        }
    }

    const onLockOrder = async (order_id) => {
        const res = await SetupAPI.lockOrder({ order_id: order_id })
        if (res.Status) {
            initData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        return res
    }

    const onUnlockOrder = async (order_id) => {
        const res = await SetupAPI.unlockOrder({ order_id: order_id })
        if (res.Status) {
            initData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        return res
    }
    const onActiveOrder = async (order_id) => {
        let params = {
            order_id: order_id,
            company_id: sessionStore.profile?.company.id
        }
        const res = await SetupAPI.onActiveOrder(params)
        if (res.Status) {
            initData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        return res
    }
    const onCancelOrder = async (order_id) => {
        const res = await SetupAPI.cancelOrder({ order_id: order_id })
        if (res.Status) {
            initData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        return res
    }
    const onRemoveOrder = async (order_id) => {
        const res = await SetupAPI.removeOrder({ order_id: order_id })
        if (res.Status) {
            initData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        return res
    }


    useEffect(() => {
        initData()
    }, [])

    const value = {
        data: data,
        onLockOrder: onLockOrder,
        onRemoveOrder,
        onCancelOrder,
        onActiveOrder,
        onUnlockOrder
    };

    return <ListPurchasedContext.Provider value={value}>
        {children}
    </ListPurchasedContext.Provider>;
});
