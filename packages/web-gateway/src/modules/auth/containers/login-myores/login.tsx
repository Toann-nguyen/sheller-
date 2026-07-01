import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { AuthenAPI } from "src/server-api/api/auth.api";
import { setToken } from "src/server-api/gateway.server";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
import { useStores } from "web-gateway-store";
import { Step } from "../../screens/login1-screen";

export const LoginContainer = ({ setStep, infoCompany }) => {
    const [t, i18n, ready] = useTranslation('login');
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [erremail, setErremail] = useState<boolean>(false);
    const [errPassword, setErrPassword] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const { sessionStore } = useStores();
    const navigate = useNavigate();

    const onCheck = () => {
        let isValid = true;
        if (!email) {
            isValid = false;
            setErremail(true);
        } else {
            setErremail(false);
        }
        if (!validatePassword(password || '')) {
            isValid = false;
            setErrPassword(true);
        } else {
            setErrPassword(false);
        }
        return isValid
    }

    const validatePassword = (password: string) => {
        const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?!.*\s).{8,}$/;
        return passwordRegex.test(password);
    };

    const onLogin = async () => {
        if (!onCheck()) return;
        let params: any = {
            username: email,
            password: password
        }
        if (infoCompany) {
            params = {
                ...params,
                company_id: infoCompany.id
            }
        }
        showLoading()
        const res = await AuthenAPI.login(params);
        if (res.Status) {
            Toast(res.Message, "success");
            navigate("/login/companies");
            // sessionStore.profile!.company = res.Data.data.company;
            sessionStore.users = res.Data.data;
            setToken(res.Data.data.token);
        } else {
            Toast(res.Message, "error");
        }
        hideLoading()
    }

    return (
        <div className=" flex flex-col p-6 w-full h-full ">
            <div className=" w-[55%] justify-between flex flex-row items-center ">
                <button onClick={() => { setStep(Step.TAX) }} className=" ">
                    <IconBase icon={"arrowleft"} size={28} color={Colors.gray[500]} />
                </button>
                <div
                    className=" border py-4 px-0.5 rounded-full">
                    <img src="/images/ows.png" alt="" />
                </div>
            </div>
            <div className=" pt-6 relative flex flex-col space-y-2">
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={classNames(" caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                        { "border-red-400 focus:border-red-400": erremail })}
                    placeholder={t("email") || ""}
                />
                {erremail && <span className=" top-10 absolute text-lxs text-red-300">{t("err_email")}</span>}
            </div>
            <div className=" pt-4  w-full relative flex flex-col space-y-2">
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={!showPassword ? "password" : "text"}
                    className={classNames(" w-full caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                        { "border-red-400 focus:border-red-400": errPassword })}
                    placeholder={t("placeholder_enter_password") || ""}
                />
                <button onClick={() => setShowPassword(!showPassword)}
                    className={classNames(" absolute right-2 top-[4px]",)}>
                    {!showPassword ? <IconBase icon="show-outline" color={Colors.gray[500]} size={16} />
                        : <IconBase icon="hide-outline" color={Colors.gray[500]} size={16} />
                    }
                </button>
                {errPassword && <span className=" top-8 absolute text-lxs text-red-300">{t("err_password")}</span>}
            </div>
            <div className=" flex flex-col items-center absolute w-full bottom-0 left-0 px-6 py-5 ">
                <button
                    onClick={() => { onLogin() }}
                    className=" py-2 w-full bg-green-400 text-white rounded-md hover:bg-green-300">{t("continue")}</button>
                <button
                    onClick={() => window.open("https://docs.ores.vn/")}
                    className="pt-3 text-blue-500">{t("using_indication")}</button>
            </div>
        </div>
    )
}
