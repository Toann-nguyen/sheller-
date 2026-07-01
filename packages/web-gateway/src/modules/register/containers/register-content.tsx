import { GoogleOAuthProvider } from "@react-oauth/google";
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { CheckBox } from "web-components";
import GoogleLoginButton from "./login-with-Google";

export const RegisterContents = () => {
    const [t, i18n, ready] = useTranslation('login');
    const [name, setName] = useState<string>();
    const navigate = useNavigate()

    return <div className=" mt-[50px] mb-40  w-full flex flex-col justify-center items-center md:mt-[100px] md:mb-[400px]">

        <div className=" px-4 flex flex-col items-center w-full max-w-[880px] h-[452px]">
            <span className=" text-4xl  font-medium md:text-[40px] md:leading-[52px]">{t("buton_login_title")}</span>
            <div className=" md:text-lxl flex">
                <span className=" text-gray-500 pr-1">{t("do-you-have-a-accounted")}</span>
                <button className=" text-blue-500">{t("buton_login_title")}</button>
            </div>
            <div className=" mt-10 w-full flex  justify-between flex-col lg:flex-row">
                <div className=" w-full lg:w-1/2  lg:h-[324px] ">

                    <div className=" flex flex-col w-full  space-y-6 pr-5 lg:space-y-7">
                        <input className={classNames("outline-none  text-md border-b-[1px]", { "border-red-400": "" })}
                            placeholder={t("fist_name") || ""}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input className={classNames("outline-none  text-md border-b-[1px]", { "border-red-400": "" })}
                            placeholder={t("phone_or_email") || ""}
                        />
                        <input className={classNames("outline-none  text-md border-b-[1px]", { "border-red-400": "" })}
                            placeholder={t("placeholder_enter_password") || ""}
                        />
                        <input className={classNames("outline-none  text-md border-b-[1px]", { "border-red-400": "" })}
                            placeholder={t("enter_the_password") || ""}
                        />
                    </div>
                    <div className="flex space-x-1 py-6 ">
                        <CheckBox className="" checked primary />
                        <div className=" space-x-1 flex flex-none items-center text-lxs md:text-md">
                            <span>{t("yes")}</span>
                            <span className="text-blue-500">{t("rules")}</span>
                            <span>{t("and")} </span>
                            <span className="text-blue-500">{t("policy")}</span>
                            <span>{t("our")}</span>
                        </div>
                    </div>
                    <button onClick={() => {
                        if (name)
                            navigate("/register/type");
                    }}
                        className={classNames(" max-lg:mb-[30px] max-md:w-full  py-1.5 px-4 border rounded-[4px] text-gray-400 text-llg font-medium",
                            { "text-green-400 border-green-400 hover:bg-green-400 hover:text-white": name }
                        )}>
                        {t("sign_up")}
                    </button>
                </div>
                <div className=" max-lg:mb-[30px] flex justify-center items-center space-x-2 lg:space-x-0 lg:w-8 lg:h-[324px] lg:flex-col">
                    <div className=" w-full  bg-gray-300 h-[1px] lg:h-full  lg:w-[1px]" />
                    <span className=" capitalize text-gray-500">{t("or")} </span>
                    <div className=" bg-gray-300  w-full h-[1px] lg:w-[1px] lg:h-full" />
                </div>
                <div className=" items-center  w-full   flex flex-col  justify-center space-y-6 lg:w-1/2 lg:h-[324px] lg:items-end">
                    <div className=" w-[373px] h-[44px] text-white flex items-center justify-center" >
                        <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
                            <GoogleLoginButton />
                        </GoogleOAuthProvider>

                    </div>
                    <div className=" w-[373px] h-[44px] bg-blue-600 text-white flex items-center justify-center" >
                        Continue with Facebook
                    </div>
                </div>
            </div>
        </div>

    </div>
}




