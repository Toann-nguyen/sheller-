
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LoginContainer } from "../containers/login-myores/login";
import { LoginTaxCode } from "../containers/login-myores/login-tax-code";

export enum Step {
    LOGIN = 0,
    TAX = 1

}

export const Login1Screen = observer(() => {
    const [t, i18n, ready] = useTranslation('login');
    const navigate = useNavigate();
    const [step, setStep] = useState<Step>(Step.TAX);
    const [infoCompany, setInfoCompany] = useState<any>(undefined);


    return <div className=" mt-[50px] mb-40  w-full flex flex-col justify-center items-center md:mt-[100px] md:mb-[400px]">
        <div className=" px-4 flex flex-col items-center w-full max-w-[880px] h-[452px]">
            <span className=" text-4xl  font-medium md:text-[40px] md:leading-[52px]">{t("buton_login_title")}</span>
            <div className=" md:text-lxl flex">
                <span className=" text-gray-500 pr-1">{t("do-you-have-a-account")}</span>
                <button onClick={() => navigate("/register")}
                    className=" text-green-400">{t("sign_up")}</button>
            </div>
            <div className=" relative mt-10 w-full max-w-[600px] h-[400px] border rounded-md flex flex-col justify-center">
                {step === Step.TAX &&
                    <LoginTaxCode setStep={setStep} setInfoCompany={setInfoCompany} infoCompany={infoCompany} />
                }
                {step === Step.LOGIN &&
                    <LoginContainer setStep={setStep} infoCompany={infoCompany} />
                }
            </div>
        </div>
    </div>
})




