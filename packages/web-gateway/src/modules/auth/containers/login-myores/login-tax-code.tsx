import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { Toast } from "web-components";
import { Step } from "../../screens/login1-screen";

export const LoginTaxCode = ({ setStep, infoCompany, setInfoCompany }) => {
    const [t, i18n, ready] = useTranslation('login');
    const [code, setCode] = useState<string>("");

    const [errorCode, setErrorCode] = useState<boolean>(false);

    const onCheckTax = async () => {
        if (!code) return setErrorCode(true);
        const res = await AuthenAPI.getTax(code!);
        if (res.Status) {
            setInfoCompany(res.Data.data)
            Toast(res.Message, "success")
            setErrorCode(false);
        } else {
            Toast(res.Message, "error")
            setErrorCode(true)
        }
    };



    return (
        <div className="  w-full flex-flex-col px-6">
            <div className=" flex flex-col w-full max-h-[200px]">
                <div className=" mb-2 flex flex-col">
                    <input
                        placeholder={t("enter_search_infor")!}
                        className={` w-full border-b focus:outline-none p-1 caret-green-400 focus:border-green-400  ${errorCode && "border-red-400"}`}
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                    {errorCode && <span className=" bg-red-50  text-red-400 mt-2 p-1 text-lxs">{t("err_code_tax")}</span>}
                </div>
                {infoCompany && <div className="  flex flex-col">
                    <span className=" text-llg pb-2 md:text-xl font-medium">{infoCompany.name}</span>
                    <span className=" md:text-llg text-gray-500"> {t("address")}: {infoCompany.address}</span>
                    {infoCompany.phone && <span className="pt-1 text-llg text-gray-500"> {t("SDT")}: {infoCompany.phone}</span>}
                </div>}
            </div>
            <button
                onClick={() => setStep(Step.LOGIN)}
                className=" text-start mt-3 text-blue-500">{t("i_am_invidual")}</button>
            <div className=" flex flex-col items-center absolute w-full bottom-0 left-0 px-6 py-5 ">
                <button
                    onClick={() => { !infoCompany ? onCheckTax() : setStep(Step.LOGIN) }}
                    className=" py-2 w-full bg-green-400 text-white rounded-md hover:bg-green-300">{t("continue")}</button>
                <button
                    onClick={() => window.open("https://docs.ores.vn/")}
                    className="pt-3 text-blue-500">{t("using_indication")}</button>
            </div>
        </div>
    )
}
