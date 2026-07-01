import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataBanner, DataPromo, ListCategories, dataProduct } from "src/modules/store/data-product";
export class DataStoreHomeContext {
    @observable id: any;
    @observable images_banner: any[] = DataBanner;
    @observable images_promo: any[] = DataPromo;
    @observable list_category: any[] = ListCategories;
    @observable list_product: any[] = dataProduct
    constructor() {
        makeObservable(this);
    }
}

export type StoreHomeContextType = {
    data: DataStoreHomeContext;
};

export const StoreHomeContext = createContext<StoreHomeContextType>({
    data: new DataStoreHomeContext(),

});

export function useStoreHomeContext(): StoreHomeContextType {
    return useContext(StoreHomeContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const StoreHomeContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataStoreHomeContext>(new DataStoreHomeContext());
    const navigate = useNavigate();

    return <StoreHomeContext.Provider value={{
        data
    }}>
        {children}
    </StoreHomeContext.Provider>;
});
