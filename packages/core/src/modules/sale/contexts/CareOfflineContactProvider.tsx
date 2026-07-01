import { createContext, useState } from 'react';
import { ResponseUseCase } from '../../../models';
export class CareOfflineContextType {
    // data?: ICare;
    // setCare!: (value: ICare) => void;
    // onCreate!: () => Promise<ResponseUseCase<any>>;
    // onValidate!: () => Promise<ResponseUseCase<any>>;
    // loading!: boolean;
};

export const CareOfflineContext = createContext<CareOfflineContextType>({
    // data: undefined,
    // loading: false,
    // setCare: (value: ICare) => { throw "" },
    // onCreate: () => { throw "" },
    // onValidate: () => { throw "" },
});

// export function useCareOfflineContext(): CareOfflineContextType {
//     return React.useContext(CareOfflineContext)
// }

interface IProviderProps {
    children: React.ReactNode;
}

export const CareOfflineContextProvider = ({ children }: IProviderProps) => {
    let state = useCareOffline();
    // const context = useCareOfflineContext()

    // let [loading, setLoading] = React.useState<boolean>(false);

    // const onValidate = async (): Promise<ResponseUseCase<any>> => {
    //     let res: ResponseUseCase<any> = {
    //         status: false,
    //         data: undefined,
    //         message: "",
    //     }
    //     if (!data?.care_type_id) {
    //         res.status = false;
    //         res.message = "error_enter_social";
    //         return res;
    //     }
    //     if (data?.care_type_id === CARE_TYPE.CALL_OTHER_METHOD && isNullOrEmpty(data?.care_data?.care_type_other_name)) {
    //         res.status = false;
    //         res.message = "error_enter_name_social";
    //         return res;
    //     }
    //     if (isNullOrEmpty(data?.purpose)) {
    //         res.status = false;
    //         res.message = "error_enter_purpose";
    //         return res;
    //     }
    //     if (isNullOrEmpty(data?.care_data?.content_in_call)) {
    //         res.status = false;
    //         res.message = "error_enter_note";
    //         return res;
    //     }
    //     if (!data?.care_data?.confirmation_result_type) {
    //         res.status = false;
    //         res.message = "error_enter_status";
    //         return res;
    //     }
    //     if (!data?.care_data?.call_again_type) {
    //         res.status = false;
    //         res.message = "error_call_again_type";
    //         return res;
    //     }
    //     res.status = true;
    //     return res;
    // }

    const onCreate = async () => {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        // setLoading(true)
        // let param: ICare = {
        //     lead_id: detail?.id,
        //     care_for_type: CARE_FOR_TYPE.LEAD,
        //     care_type_id: data.care_type_id,
        //     purpose: data.purpose,
        //     care_data: {
        //         lead_level_id: detail?.level?.id,
        //         content_in_call: data?.care_data?.content_in_call,
        //         confirmation_result_type: data?.care_data?.confirmation_result_type,
        //         call_again_type: data?.care_data?.call_again_type,
        //         call_again_type_time: data?.care_data?.call_again_type,
        //     },
        //     todo: data.todo,
        // }

        // const resApi = await ContactAPI.care(param)
        // setLoading(false)
        // if (resApi.Status) {
        //     resUC.message = "care_done";
        //     resUC.status = true;
        //     data = new ICare()
        //     setCare(data);
        //     return resUC;
        // } else {
        //     resUC.message = resApi.Message;
        //     resUC.status = false;
        return resUC;
        // }
    }

    return <CareOfflineContext.Provider value={{
        ...state,
        // ...context,
        // loading,
        // data,
        // setCare,
        // onValidate,
        // onCreate,
    }}>
        {children}
    </CareOfflineContext.Provider>
}

const useCareOffline = () => {
    const [data, setData] = useState();

    return {
        data,
    }
}

