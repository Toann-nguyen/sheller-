import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { isNullOrEmpty } from '../../../based/common';
import { CARE_FOR_TYPE, CARE_TYPE, CONFIRM_RESULT_TYPE, ContactAPI, ICare } from '../../../based/servers';
import { ContactModel, ResponseUseCase } from '../../../models';

export class SocialContactsContextType {
    data?: ICare;
    setCare!: (value: ICare) => void;
    onCreate!: () => Promise<ResponseUseCase<any>>;
    onValidate!: () => Promise<ResponseUseCase<any>>;
    loading!: boolean;
};

export const SocialContactContext = React.createContext<SocialContactsContextType>({
    data: undefined,
    loading: false,
    setCare: (value: ICare) => { throw "" },
    onCreate: () => { throw "" },
    onValidate: () => { throw "" },
});

export function useSocialContactContext(): SocialContactsContextType {
    return React.useContext(SocialContactContext)
}

interface IProviderProps {
    children: React.ReactChild;
    detail?: ContactModel;
}

export const SocialContactProvider = observer(({ children, detail }: IProviderProps) => {
    const context = useSocialContactContext()
    let [data, setCare] = React.useState<ICare>(new ICare())
    let [loading, setLoading] = React.useState<boolean>(false);

    const initData = () => {
        data!.care_for_type = CARE_FOR_TYPE.LEAD;
        data!.care_data!.call_canceled_type = 1;
        data!.care_type_id = CARE_TYPE.CALL_MESSENGER;
        data!.care_data!.confirmation_result_type = CONFIRM_RESULT_TYPE.CALL_DISCUSSED;
        data.care_data!.call_again_type_time = undefined;
        data.care_data!.call_again_type = undefined;
        data.care_data!.content_in_call = "";
        if (detail) {
            data!.lead_id = detail?.id;
            data!.care_data!.lead_level_id = detail?.level?.id;
        }
    }

    React.useEffect(() => {
        if (detail) {
            initData()
        }
    }, [detail])

    const onValidate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (!data?.care_type_id) {
            res.status = false;
            res.message = "error_enter_social";
            return res;
        }
        if (data?.care_type_id === CARE_TYPE.CALL_OTHER_METHOD && isNullOrEmpty(data?.care_data?.care_type_other_name)) {
            res.status = false;
            res.message = "error_enter_name_social";
            return res;
        }
        if (isNullOrEmpty(data?.purpose)) {
            res.status = false;
            res.message = "error_enter_purpose";
            return res;
        }
        if (isNullOrEmpty(data?.care_data?.content_in_call)) {
            res.status = false;
            res.message = "error_enter_note";
            return res;
        }
        if (!data?.care_data?.confirmation_result_type) {
            res.status = false;
            res.message = "error_enter_status";
            return res;
        }
        if (!data?.care_data?.call_again_type) {
            res.status = false;
            res.message = "error_call_again_type";
            return res;
        }
        res.status = true;
        return res;
    }

    const onCreate = async () => {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        setLoading(true)
        let param: ICare = {
            lead_id: detail?.id,
            care_for_type: CARE_FOR_TYPE.LEAD,
            care_type_id: data.care_type_id,
            purpose: data.purpose,
            care_data: {
                lead_level_id: detail?.level?.id,
                content_in_call: data?.care_data?.content_in_call,
                confirmation_result_type: data?.care_data?.confirmation_result_type,
                call_again_type: data?.care_data?.call_again_type,
                call_again_type_time: data?.care_data?.call_again_type,
            },
        }
        if (data.todo?.type) {
            param.todo = {
                ...data.todo,
                time: moment(data.todo?.time, 'YYYY-MM-DD HH:mm:ss') as any
            }
        }

        const resApi = await ContactAPI.care(param)
        setLoading(false)
        if (resApi.Status) {
            resUC.message = "care_done";
            resUC.status = true;
            data = new ICare()
            initData()
            setCare(data);
            return resUC;
        } else {
            resUC.message = resApi.Message;
            resUC.status = false;
            return resUC;
        }
    }

    return <SocialContactContext.Provider value={{
        ...context,
        loading,
        data, setCare,
        onValidate,
        onCreate,
    }}>
        {children}
    </SocialContactContext.Provider>
})



