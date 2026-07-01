import { makeObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { isNullOrEmpty } from '../../../based/common';
import { CARE_FOR_TYPE, CARE_TYPE, CONFIRM_RESULT_TYPE, CallAPI, ContactAPI, ICare } from '../../../based/servers';
import { ContactModel, ResponseUseCase } from '../../../models';
import { useCallDataHook } from '../../call';
import { useContactDetailContext } from './ContactDetailProvider';

export class CallContactsContextType {
    step?: number;
    setStep!: (value: number) => void;
    onCreateCare!: () => void;
    data?: ICare;
    onUpdateCare!: () => Promise<ResponseUseCase<any>>;
    record?: string
    validateStep1!: () => Promise<ResponseUseCase<any>>;
    loadingU?: boolean;
};

export const CallContactContext = React.createContext<CallContactsContextType>({
    step: undefined,
    setStep: (value: number) => { throw "" },
    onCreateCare: () => { throw "" },
    data: undefined,
    onUpdateCare: () => new Promise<ResponseUseCase<any>>(() => { }),
    record: undefined,
    validateStep1: () => { throw "" },
    loadingU: false,
});

export function useCareCallContactContext(): CallContactsContextType {
    return React.useContext(CallContactContext)
}

class CareCallData {
    @observable step = 1;
    @observable data: ICare = new ICare();
    @observable dataHistory?: ICare = undefined;
    @observable record?: string = undefined;
    @observable duration?: number = undefined;
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild;
    detail?: ContactModel;
}

export const CareCallContactProvider = observer(({ children, detail }: IProviderProps) => {
    const { phoneActive, actionState } = useCallDataHook();
    const { getDetail, type } = useContactDetailContext();
    const context = useCareCallContactContext()
    const [dataState, setDataState] = React.useState<CareCallData>(new CareCallData());
    let [loadingU, setLoadingU] = React.useState<boolean>(false)

    const setStep = (value) => {
        runInAction(() => {
            dataState.step = value;
        })
    }

    const initData = () => {
        runInAction(() => {
            dataState.data!.care_for_type = type === "CONTACT" ? CARE_FOR_TYPE.LEAD : CARE_FOR_TYPE.CUSTOMER;
            dataState.data!.care_data!.call_canceled_type = 1;
            dataState.data!.care_data!.confirmation_result_type = CONFIRM_RESULT_TYPE.CALL_DISCUSSED;
            dataState.data.care_data!.call_again_type_time = undefined;
            dataState.data.care_data!.call_again_type = undefined;
            if (detail) {
                dataState.data!.lead_id = detail?.id;
                dataState.data!.care_data!.lead_level_id = detail?.level?.id;
            }
        })
    }

    React.useEffect(() => {
        initData()
    }, [detail])

    React.useEffect(() => {
        if (detail?.id) {
            getCallHistory()
        }
    }, [detail?.id])

    const getRecourd = async () => {
        let res = await CallAPI.getRecord(dataState.dataHistory?.care_data?.call_uuid, dataState.dataHistory?.care_data?.call_extension_id)
        if (res.Status && res.Data.data.records.length > 0) {
            dataState.record = res.Data.data.records[0];
            dataState.duration = res.Data.data.duration;
        }
    }

    React.useMemo(async () => {
        if (dataState.step === 3 && dataState.dataHistory?.care_data?.call_uuid && (actionState && actionState?.answer_time > 0 || dataState.dataHistory)) {
            getRecourd()
        }
    }, [dataState.dataHistory && dataState.dataHistory?.care_data?.call_uuid, dataState.step, actionState?.answer_time])


    const getCallHistory = async () => {

        let res = await ContactAPI.historyCall(detail?.id, CARE_FOR_TYPE.LEAD)
        if (res.Status && res?.Data?.data) {
            if (!res?.Data?.data?.care_data?.is_confirmed_by_user) {
                let newData = new ICare(res?.Data?.data);
                Object.assign(dataState.data, newData);
                dataState.dataHistory = newData;
                initData();
                setStep(3)
            } else {
                setStep(1)
            }
        } else {
            setStep(1)
        }
    }

    const validateStep1 = async (): Promise<ResponseUseCase<any>> => {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (isNullOrEmpty(dataState.data?.purpose)) {
            resUC.message = "error_enter_purpose"
            return resUC;
        }
        resUC.status = true;
        return resUC;
    }

    const onCreateCare = async () => {
        console.log('callId11 IN CREATE', actionState?.callId)
        let param: ICare = {
            lead_id: detail?.id,
            care_for_type: CARE_FOR_TYPE.LEAD,
            care_type_id: CARE_TYPE.CALL,
            purpose: dataState.data.purpose,
            care_data: {
                lead_level_id: detail?.level?.id,
                call_uuid: actionState?.callId,
                call_extension_id: phoneActive?.id,
                call_from_number: phoneActive?.username,
                call_to_number: actionState?.toPhone,
            }
        }
        console.log('param1111', param);
        const res = await ContactAPI.care(param)
        if (res.Status) {
            dataState.dataHistory = res.Data.data
        }
    }

    const onValidateStep3 = () => {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (!dataState.data.care_data?.content_in_call) {
            resUC.message = "error_enter_note";
            return resUC;
        }
        resUC.status = true;
        return resUC;
    }

    async function onUpdateCare(): Promise<ResponseUseCase<any>> {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resCheck = onValidateStep3()
        if (!resCheck.status) {
            return resCheck;
        }
        setLoadingU(true)
        let param: any = {
            lead_id: detail?.id,
            care_for_type: CARE_FOR_TYPE.LEAD,
            care_type_id: CARE_TYPE.CALL,
            care_data: {
                care_time: dataState.dataHistory?.created_at,
                call_from_number: dataState.dataHistory?.care_data?.call_from_number,
                call_to_number: dataState.dataHistory?.care_data?.call_to_number,
                call_uuid: dataState.dataHistory?.care_data!.call_uuid,
                call_extension_id: dataState.dataHistory?.care_data?.call_extension_id,
                call_again_type: dataState.data.care_data?.call_again_type_time,
                content_in_call: dataState.data.care_data?.content_in_call,
                confirmation_result_type: dataState.data.care_data?.confirmation_result_type,
            },
            purpose: dataState.dataHistory?.purpose,

        }

        if (dataState.data.todo?.type) {
            param.todo = {
                ...dataState.data.todo,
                time: moment(dataState.data.todo?.time, 'YYYY-MM-DD HH:mm:ss')
            }
        }

        if (dataState.record) {
            param.care_data.call_record = dataState.record;
            param.care_data.duration = dataState.duration;
        }
        if (dataState.data!.care_data!.confirmation_result_type === CONFIRM_RESULT_TYPE.CALL_CANCELED) {
            if (!dataState.data?.care_data?.call_canceled_type)
                param.care_data.call_canceled_type = 1;
        } else {
            param.care_data.call_canceled_type = undefined;
        }

        const res = await ContactAPI.updateCare(dataState.dataHistory?.id, param)
        setLoadingU(false)
        if (res.Status) {
            dataState.data = new ICare()
            initData();
            setStep(1);
            dataState.dataHistory = undefined
            dataState.record = undefined;
            dataState.duration = undefined;
            resUC.status = true;
            resUC.message = "care_success";
            getDetail(String(detail?.id));
            return resUC;
        } else {
            resUC.status = false;
            resUC.message = res.Message;
            return resUC;
        }
    }

    return <CallContactContext.Provider value={{
        ...context, step: dataState.step, setStep,
        onCreateCare,
        data: dataState.data,
        onUpdateCare,
        record: dataState.record,
        validateStep1,
        loadingU,
    }}>
        {children}
    </CallContactContext.Provider>
})



