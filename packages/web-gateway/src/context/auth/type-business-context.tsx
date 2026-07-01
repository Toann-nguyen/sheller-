import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { ITags, STEP_TYPE, VALUE_TYPE_BUSINESS } from "src/model/select-type-model";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { Toast } from "web-components";
import { useStores } from "web-gateway-store";


export class DataBusinessTypeContext {
    @observable id: any;
    @observable valueRadio?: VALUE_TYPE_BUSINESS = undefined
    @observable step?: STEP_TYPE = STEP_TYPE.STEP_1;
    @observable code?: string = undefined;
    @observable infoCompany?: any;
    @observable errorCode?: boolean = false
    @observable tagsCompany?: number[] = [];
    @observable dataTags?: ITags = new ITags();
    @observable dataBusiness?: any = undefined

    constructor() {
        makeObservable(this);
    }
}

export type BusinessTypeContextType = {
    data: DataBusinessTypeContext;
    onStep1: () => void,
    onStep2: () => void,
    onStep3: () => void,
    onItemClick: (id: number) => void
};

export const BusinessTypeContext = createContext<BusinessTypeContextType>({
    data: new DataBusinessTypeContext(),
    onStep1: () => { },
    onStep2: () => { },
    onStep3: () => { },
    onItemClick: (id: number) => { }
});

export function useBusinessTypeContext(): BusinessTypeContextType {
    return useContext(BusinessTypeContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const BusinessTypeContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataBusinessTypeContext>(new DataBusinessTypeContext());
    const navigate = useNavigate();
    const { sessionStore } = useStores();


    const onStep1 = async () => {
        if (!data.valueRadio) return;
        if (data.valueRadio === VALUE_TYPE_BUSINESS.OPTION_BUSINESS || data.valueRadio === VALUE_TYPE_BUSINESS.OPTION_HOUSEHOLD) {
            navigate("/select/tax")
        } else {
            navigate("/select/tags")
        }

    };


    const onStep2 = async () => {
        if (!data.code) return;
        showLoading()
        const res = await AuthenAPI.getTax(data.code!);
        hideLoading()
        if (res.Status) {
            data.infoCompany = res.Data.data
            Toast(res.Message, "success")
            data.errorCode = false;
        } else {
            Toast(res.Message, "error")
            data.errorCode = true
        }
    };

    const onStep3 = async () => {
        if (data.tagsCompany!.length > 0) {
            showLoading()
            let res = await updateInfoQuestion();
            hideLoading()
            if (res.Status) {
                navigate('/pages/setup');
                data.tagsCompany = [];
            } else {
                Toast(res.Message, "error")
            }
        }

    };
    const updateInfoQuestion = async () => {
        const param = {
            tax_code: data.code,
            survey_answer: [data.dataTags?.id!],
            option_selected: data.tagsCompany,
            type_business: data.valueRadio,
        }


        let res = await AuthenAPI.postTenant(param);
        if (res.Status) {
            sessionStore.getProfile(data.code!);
        };
        return res;

    }

    useEffect(() => {
        AuthenAPI.getTags().then((res) => {
            if (res.Status) {
                data.dataTags = res.Data.data;
            } else {
                console.log("res Err", res.Message);
            }
        })

    }, [data.valueRadio]);


    const onItemClick = (id) => {
        if (data.tagsCompany!.includes(id)) {
            data.tagsCompany = (data.tagsCompany!.filter((temp) => temp !== id));
        } else {
            data.tagsCompany! = ([...data.tagsCompany!, id]);
        }
    };



    return <BusinessTypeContext.Provider value={{
        data,
        onStep1,
        onStep2,
        onStep3,
        onItemClick
    }}>
        {children}
    </BusinessTypeContext.Provider>;
});
