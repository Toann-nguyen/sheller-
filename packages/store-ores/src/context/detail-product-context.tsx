import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataDetailProductDescription, DetailImage, InfoTechnical, dataProduct } from "src/modules/store/data-product";

export class DataDetailProductContext {
    @observable id: any;
    @observable quantity: number = 1;
    @observable name: string = "Máy in hóa đơn Xprinter XP350B "
    @observable colors: any[] = [{ key: 1, color: "Đen", }, { key: 2, color: "Xám", }, { key: 3, color: "Ghi", },];
    @observable classifies: any[] = [{ key: 1, title: "Có kết nối Wifi", }, { key: 2, title: "Không kết nối Wifi", },]
    @observable selectColor: number = 1;
    @observable selectClassify: number = 1;
    @observable modalVisible: boolean = false;
    @observable list_images: any = DetailImage
    @observable price_real: any = { form: 1690000, to: 1790000 };
    @observable price_sale: any = { form: 1290000, to: 1390000 };
    @observable list_vendor: any = dataProduct[0];
    @observable description: any = DataDetailProductDescription
    @observable select_image?: number = 1;
    @observable technical_info?: any = InfoTechnical

    constructor() {
        makeObservable(this);
    }
}

export type DetailProductContextType = {
    data: DataDetailProductContext;
};

export const DetailProductContext = createContext<DetailProductContextType>({
    data: new DataDetailProductContext(),

});

export function useDetailProductContext(): DetailProductContextType {
    return useContext(DetailProductContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const DetailProductContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataDetailProductContext>(new DataDetailProductContext());
    const navigate = useNavigate();

    return <DetailProductContext.Provider value={{
        data,

    }}>
        {children}
    </DetailProductContext.Provider>;
});
