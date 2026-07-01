
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { ResponseUseCase } from "src/model/response-usecase-model";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { setToken } from "src/server-api/gateway.server";
import { useStores } from "web-gateway-store";

export class DataRegisterContext {
    @observable id: any;
    @observable name!: string;
    @observable email!: string;
    @observable password!: string;
    @observable password_confirmation!: string;
    @observable showPassword: boolean = false;
    @observable showPassword1: boolean = false;
    @observable checkbox: boolean = false;
    @observable errName: boolean = false;
    @observable errEmail: boolean = false;
    @observable errPassword: boolean = false;
    @observable errPassword1: boolean = false;
    @observable phone?: string;
    @observable errPhone?: boolean = false;
    constructor() {
        makeObservable(this);
    }
}

export type RegisterContextType = {
    data: DataRegisterContext;
    onSubmit: () => Promise<any>;
};

export const RegisterContext = createContext<RegisterContextType>({
    data: new DataRegisterContext(),
    onSubmit: () => new Promise<any>(() => { }),
});

export function useRegisterContext(): RegisterContextType {
    return useContext(RegisterContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const RegisterContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataRegisterContext>(new DataRegisterContext());
    const navigate = useNavigate();
    const { sessionStore } = useStores();

    const validateName = (name: string) => {
        return /^.{6,}$/.test(name);
    };
    const validateEmail = (input: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);

    };

    const validatePhone = (input: string) => {

        return /^(0\d{9})$/.test(input) && input.length === 10;

    };

    const validatePassword = (password: string) => {
        const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?!.*\s).{8,}$/;
        return passwordRegex.test(password);
    };


    const onValidate = () => {
        let isValid = true;
        if (!validateName(data.name || "")) {
            isValid = false;
            data.errName = true
        } else {
            data.errName = false
        }

        if (!validateEmail(data.email || '')) {
            isValid = false;
            data.errEmail = true
        } else {
            data.errEmail = false
        }
        if (!validatePhone(data.phone || '')) {
            isValid = false;
            data.errPhone = true
        } else {
            data.errPhone = false
        }
        if (!validatePassword(data.password || '')) {
            isValid = false;
            data.errPassword = true
        } else {
            data.errPassword = false
        }
        if (data.password !== data.password_confirmation) {
            isValid = false;
            data.errPassword1 = true
        } else {
            data.errPassword1 = false
        }
        return isValid

    }


    const onSubmit = async (): Promise<any> => {
        try {
            if (data.checkbox) {
                let res: ResponseUseCase<any> = {
                    status: false,
                    data: undefined,
                    message: undefined
                }
                if (!onValidate()) return;
                let params: any = {
                    name: data.name,
                    password: data.password,
                    password_confirmation: data.password_confirmation,
                    email: data.email,
                    phone: data.phone
                }
                showLoading()
                let resUC = await AuthenAPI.register(params);
                hideLoading()
                if (resUC.Status) {
                    setData(new DataRegisterContext());
                    navigate('/select/type_bussiness');
                    sessionStore.users = resUC.Data.data;
                    setToken(resUC.Data.data.token);
                    res.status = true
                    res.message = resUC.Message
                } else {
                    res.status = false
                    res.message = resUC.Message
                }
                return res
            }
        } catch (e) {
            console.log(e);
        }

    }
    const value = {
        data: data,
        onSubmit: onSubmit,
    };

    return <RegisterContext.Provider value={value}>
        {children}
    </RegisterContext.Provider>;
});
