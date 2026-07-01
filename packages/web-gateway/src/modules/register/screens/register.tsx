
import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { RegisterContextProvider, useRegisterContext } from "src/context/auth/register-context";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
export const RegisterScreen = () => {

    return (
        <RegisterContextProvider>
            <RegisterContent />
        </RegisterContextProvider>
    )
}

const RegisterContent = observer(() => {
    const [t, i18n, ready] = useTranslation('login');
    const { data, onSubmit } = useRegisterContext()
    const navigate = useNavigate();

    const onSave = async () => {
        console.log("click tại đây")
        let res = await onSubmit();
        if (res.status) {
            console.log(res.message);

        } else {
            Toast(res.message || t("register_error"), "error")
        }

    }

    return <div className=" mt-[50px] mb-40  w-full flex flex-col justify-center items-center md:mt-[100px] md:mb-[400px]">
        <div className=" px-4 flex flex-col items-center w-full max-w-[880px] h-[452px]">
            <span className=" text-4xl  font-medium md:text-[40px] md:leading-[52px]">{t("sign_up")}</span>
            <div className=" md:text-lxl flex">
                <span className=" text-gray-500 pr-1">{t("do-you-have-a-accounted")}</span>
                <button onClick={() => navigate("/login")}
                    className=" text-blue-500">{t("buton_login_title")}</button>
            </div>
            <div className=" mt-10 w-full flex  justify-center flex-col lg:flex-row">
                <div className=" self-center max-w-[500px] w-full lg:w-1/2  lg:h-[324px] ">
                    <div className=" flex flex-col w-full  space-y-6 pr-5 lg:space-y-7">
                        <div className=" relative flex flex-col space-y-2">
                            <input className={classNames(" caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                                { "border-red-400 focus:border-red-400": data.errName })}
                                placeholder={t("fist_name") || ""}
                                value={data.name}
                                onChange={(e) => data.name = e.target.value}
                                type="text"
                            />
                            {data.errName && <span className="top-5 absolute text-lxs text-red-300">{t("err_name")}</span>}
                        </div>
                        <div className=" relative flex flex-col space-y-2">
                            <input
                                value={data.phone}
                                onChange={(e) => data.phone = (e.target.value)}
                                className={classNames(" caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                                    { "border-red-400 focus:border-red-400": data.errPhone })}
                                placeholder={t("phone") || ""}
                            />
                            {data.errPhone && <span className=" top-5 absolute text-lxs text-red-300">{t("err_phone")}</span>}
                        </div>
                        <div className=" relative flex flex-col space-y-2">
                            <input
                                value={data.email}
                                onChange={(e) => data.email = (e.target.value)}
                                className={classNames(" caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                                    { "border-red-400 focus:border-red-400": data.errEmail })}
                                placeholder={t("email") || ""}
                            />
                            {data.errEmail && <span className=" top-5 absolute text-lxs text-red-300">{t("err_email")}</span>}
                        </div>

                        <div className=" w-full relative flex flex-col space-y-2">
                            <input
                                value={data.password}
                                onChange={(e) => data.password = (e.target.value)}
                                type={!data.showPassword ? "password" : "text"}
                                className={classNames(" w-full caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                                    { "border-red-400 focus:border-red-400": data.errPassword })}
                                placeholder={t("placeholder_enter_password") || ""}
                            />
                            <button onClick={() => data.showPassword = (!data.showPassword)}
                                className={classNames(" absolute right-2 top-[-8px]",)}>
                                {!data.showPassword ? <IconBase icon="show-outline" color={Colors.gray[500]} size={16} />
                                    : <IconBase icon="hide-outline" color={Colors.gray[500]} size={16} />
                                }
                            </button>
                            {data.errPassword && <span className=" top-5 absolute text-lxs text-red-300">{t("err_password")}</span>}
                        </div>
                        <div className=" w-full relative flex flex-col space-y-2">
                            <input
                                value={data.password_confirmation}
                                onChange={(e) => data.password_confirmation = (e.target.value)}
                                type={!data.showPassword1 ? "password" : "text"}
                                className={classNames(" w-full caret-green-400 focus:border-green-400 outline-none  text-md border-b-[1px]",
                                    { "border-red-400 focus:border-red-400": data.errPassword1 })}
                                placeholder={t("enter_the_password") || ""}
                            />
                            <button onClick={() => data.showPassword1 = !data.showPassword1}
                                className={classNames(" absolute right-2 top-[-8px]",
                                )}>
                                {!data.showPassword1 ?
                                    <IconBase icon="show-outline" color={Colors.gray[500]} size={16} />
                                    : <IconBase icon="hide-outline" color={Colors.gray[500]} size={16} />
                                }
                            </button>
                            {data.errPassword1 && <span className=" top-5 absolute  text-lxs text-red-300">{t("err_password1")}</span>}
                        </div>
                    </div>
                    <div className="flex space-x-1 py-6 ">
                        <input
                            className=" accent-green-400"
                            type="checkbox"
                            id="vehicle1"
                            name="vehicle1"
                            checked={data.checkbox}
                            onChange={e => data.checkbox = (e.target.checked)}
                        />
                        <label htmlFor="vehicle1">
                            <div className=" space-x-1  items-center text-lxs md:text-md">
                                <span>{t("yes")}</span>
                                <span className="text-blue-500">{t("rules")}</span>
                                <span>{t("and")} </span>
                                <span className="text-blue-500">{t("policy")}</span>
                                <span>{t("our")}</span>
                            </div>
                        </label>
                    </div>

                    <button
                        disabled={data.checkbox ? false : true}
                        onClick={() => onSave()}
                        className={classNames(" max-w-[480px] max-lg:mb-[30px] max-lg:w-full py-1.5 px-4 border rounded-[4px] text-gray-400 text-llg font-medium",
                            { "text-green-400 border-green-400 hover:bg-green-400 hover:text-white": data.checkbox }
                        )}>
                        {t("sign_up")}
                    </button>
                </div>
                {/* <div className=" max-lg:mb-[30px] flex justify-center items-center space-x-2 lg:space-x-0 lg:w-8 lg:h-[324px] lg:flex-col">
                    <div className=" w-full  bg-gray-300 h-[1px] lg:h-full  lg:w-[1px]" />
                    <span className=" capitalize text-gray-500">{t("or")} </span>
                    <div className=" bg-gray-300  w-full h-[1px] lg:w-[1px] lg:h-full" />
                </div>
                <div className="items-center  w-full   flex flex-col  justify-center space-y-6 lg:w-1/2 lg:h-[324px] lg:items-end">
                    <div
                        className=" max-w-[373px] w-full h-[44px] text-white flex items-center justify-center" >
                        <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
                            <GoogleLoginButton />
                        </GoogleOAuthProvider>
                    </div>
                    <div className=" max-w-[373px] w-full h-[44px] text-white flex items-center justify-center" >
                        <FacebookButton />
                    </div>
                </div> */}
            </div>
        </div>
    </div>
})




