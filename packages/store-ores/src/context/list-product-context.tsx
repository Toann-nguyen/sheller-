import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataImageList, LogoTrademark } from "src/modules/store/data-product";
export class DataListProductsContext {
    @observable id: any;
    @observable image_banner: any[] = DataImageList;
    @observable routing: string = "Cửa hàng - Máy in";
    @observable logo_trademark: any[] = LogoTrademark
    constructor() {
        makeObservable(this);
    }
}

export type ListProductsContextType = {
    data: DataListProductsContext;
};

export const ListProductsContext = createContext<ListProductsContextType>({
    data: new DataListProductsContext(),

});

export function useListProductsContext(): ListProductsContextType {
    return useContext(ListProductsContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const ListProductsContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataListProductsContext>(new DataListProductsContext());
    const navigate = useNavigate();

    return <ListProductsContext.Provider value={{
        data
    }}>
        {children}
    </ListProductsContext.Provider>;
});
