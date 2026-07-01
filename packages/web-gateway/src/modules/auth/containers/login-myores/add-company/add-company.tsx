import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { useListCompanyContext } from "src/context/company/list-company-context";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { SetupAPI } from "src/server-api/api/setup.api";
import { ButtonBase, IconBase, Toast } from "web-components";
import { useStores } from "web-gateway-store";
import "./style.css";
interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const AddCompanyModal = observer(({ onCloseModal }: IProps) => {
    const [t,] = useTranslation("login");
    const [code, setCode] = useState<string>("");
    const [errorCode, setErrorCode] = useState<boolean>(false);
    const [infoCompany, setInfoCompany] = useState<any>(undefined!);
    const { sessionStore } = useStores();
    const { listCompany, onRefetch } = useListCompanyContext();

    const onSave = async () => {
        if (!code) return;
        showLoading()
        const res = await AuthenAPI.getTax(code!);
        if (res.Status) {
            setInfoCompany(res.Data.data)
            Toast(res.Message, "success")
            setErrorCode(false);
        } else {
            Toast(res.Message, "error")
            setErrorCode(true)
        }
        hideLoading()
    };
    const onClose = () => {
        onCloseModal(false);
        setInfoCompany(undefined!);
        setErrorCode(false);
        setCode("");
    }

    const onAddCOmpany = async () => {
        if (!infoCompany) return Toast(t("err_add_code_tax"), "error")
        let param = {
            tax_code: infoCompany.code,
            type_business: "1"
        }
        showLoading()
        let res = await SetupAPI.postCompanyCode(param);
        if (res.Status) {
            onRefetch();
            Toast(res.Message, "success")
            onClose();
        } else {
            Toast(res.Message, "error")
        }
        hideLoading()
    }
    const onBack = () => {
        setInfoCompany(undefined!);
        setCode("");

    }
    return (
        <div className="w-full h-[400px] relative">
            <div className=" flex flex-row justify-between py-4 px-6 border-b">
                <span className=" font-medium text-llg">{t("add_enterprise")}</span>
                <button
                    onClick={() => onClose()}
                    className=" ">
                    <IconBase icon="close-outline" size={"20px"} color={"currentColor"} />
                </button>
            </div>
            <div className=" p-6">
                <div className=" flex flex-col space-y-5">
                    <div className=" flex flex-col space-y-1">
                        <span className=" font-medium text-md">{t("code_tax")}</span>
                        <div className=" flex flex-row relative   rounded-md">
                            <input
                                onChange={(e) => setCode(e.target.value)}
                                value={code}
                                type="text"
                                placeholder={t("enter_code_tax")!}
                                className=" w-full  p-2 focus:outline-none caret-green-300 border-b focus:border-green-300 " />
                            {code && <button
                                onClick={() => onSave()}
                                className="ml-4 px-3 py-1 rounded-sm bg-green-400 text-white self-center "> {t("Xem")}</button>}
                        </div>

                        {errorCode && <span className="  text-red-400 pt-2 text-lxs">{t("err_code_tax")}</span>}
                    </div>
                </div>
            </div>
            {infoCompany && infoCompany && <div className=" p-6 flex flex-col pt-3">
                <span className=" text-llg pb-2 md:text-xl font-medium">{infoCompany.name}</span>
                <span className=" md:text-llg text-gray-500"> {t("address")}: {infoCompany.address}</span>
                {infoCompany.phone && <span className="pt-1 text-llg text-gray-500"> {t("SDT")}: {infoCompany.phone}</span>}
            </div>}
            <div className="absolute bottom-0 right-0 left-0 px-6 flex flex-col items-center justify-center">
                <div className=" py-4  flex justify-between flex-row w-full">
                    {infoCompany && <button
                        onClick={() => { onBack() }}
                        className=" text-lxs whitespace-nowrap self-center">{t("turn_back")}</button>}
                    <div className="  w-full flex flex-row justify-end space-x-4">
                        <ButtonBase onClick={() => onClose()} size="xs" label={t("cancel")!} />
                        <ButtonBase onClick={() => { onAddCOmpany() }} size="xs" template="ActionGreenOutline" label={t("continue")!} />
                    </div>
                </div>
                <button
                    onClick={() => window.open("https://docs.ores.vn/")}
                    className="  pb-5 self-center w-full text-blue-500">{t("using_indication")}</button>
            </div>
        </div>
    )
})// rfac