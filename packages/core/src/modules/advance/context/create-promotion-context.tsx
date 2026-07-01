import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { CreatePromotionModel } from "../../../models/promotion-model";


export type CreatePromotionContextType = {
    data: CreatePromotionModel;
 
}

export const CreatePromotionContext = createContext<CreatePromotionContextType>(
    {
        data: new CreatePromotionModel(),
    }
)

export function useCreatePromotionsContext(): CreatePromotionContextType {
    return useContext(CreatePromotionContext)
}

interface Iprop {
    children?: React.ReactNode;
}

export const CreatePromotionContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderCreatePromotionContext()

    return <CreatePromotionContext.Provider value={value}>
        {children}
    </CreatePromotionContext.Provider>
})

const useProviderCreatePromotionContext = (): CreatePromotionContextType => {
    const [data, setData] = useState<CreatePromotionModel>(new CreatePromotionModel())
  

    // useEffect(() => {
    //     if (isCreateOrUpdate && itemUpdate) {
    //         data.id = itemUpdate.id;
    //         initData();
    //     }
    // }, [itemUpdate])


    return {
        data: data,
      
    }
}