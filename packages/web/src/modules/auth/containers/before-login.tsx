import { mdiEyeOffOutline, mdiEyeOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { LoginV2UseCase } from 'core-modules';
import { useCoreStores } from 'core-store';
import { useNavigate } from 'react-router-dom';
import { hideLoading, showLoading } from 'web-common';

export const BeforeLogin = () => {
    const [t, i18n, ready] = useTranslation("login");
    const [username, setUsername] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [errorUsername, setErrorUsername] = useState<string>();
    const [errorPassword, setErrorPassword] = useState<string>();
    const [error, setError] = useState<string>();
    const [passwordVisibility, setPasswordVisibility] = useState<"password" | "text">("password")
    const navigate = useNavigate();
    const { cacheStore, sessionStore } = useCoreStores()

    const clearError = () => {
        setErrorUsername(undefined);
        setErrorPassword(undefined);
    }

    const onValidate = () => {
        clearError();
        let isChecked = true;
        if (!username) {
            setErrorUsername(t("error_please_enter_username")!)
            isChecked = false;
        }
        if (!password) {
            setErrorPassword(t("error_please_enter_password")!)
            isChecked = false;
        }


        return isChecked
    }

    const onLogin = async () => {
        if (!onValidate()) {
            return;
        }
        showLoading();
        let uc = new LoginV2UseCase(username!, password!);
        const res = await uc.process();
        hideLoading();
        if (res.status) {
            navigate('/dashboard');
        } else {
            setError(res.message)
        }
    };

    const onBack = () => {
        window.location.assign('https://ores.vn/login')
    }

    return (
        <div className="flex h-screen w-full overflow-hidden bg-white">
            {/* Left Section: Illustration (Vuexy Style) */}
            <div className="hidden lg:flex flex-[1.5] xl:flex-[2.5] flex-col items-center justify-center bg-[#F8F7FA] relative p-12">
                <div className="absolute top-10 left-10 flex items-center gap-3">
                    <img src="/images/app/logo-infinilab.png" alt="logo" className="h-10 object-contain" />
                </div>
                <div className="w-full max-w-[650px]">
                    <img src="/images/seller2.png" alt="illustration" className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105" />
                </div>
                <div className="mt-8 text-center max-w-[500px]">
                    <h1 className='text-3xl font-bold text-gray-800 mb-2 uppercase'>INFINITLAB SELLER</h1>
                    <p className='text-xl text-gray-600 font-medium'>Nền tảng bán hàng toàn diện</p>
                </div>
            </div>

            {/* Right Section: Login Form */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 bg-white">
                <div className="w-full max-w-[450px]">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-10">
                        <img src="/images/app/logo-infinilab.png" alt="logo" className="h-10 object-contain" />
                    </div>

                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Chào mừng đến với Infinilab!</h2>
                        <p className="text-gray-500">Vui lòng đăng nhập vào tài khoản của bạn để bắt đầu</p>
                    </div>

                    <div className="space-y-5">
                        {/* Username Input */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                                {t("placeholder_enter_account")}
                            </label>
                            <input
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className={classNames(
                                    "w-full px-4 py-2.5 rounded-md border border-gray-300 focus:border-[#7367F0] focus:ring-1 focus:ring-[#7367F0] outline-none transition-all placeholder:text-gray-400 text-sm",
                                    { "border-red-500 ring-red-100": errorUsername }
                                )}
                                placeholder="username"
                            />
                            {errorUsername && <span className="text-[11px] text-red-500 mt-0.5">{errorUsername}</span>}
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex justify-between items-center">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                                    {t("placeholder_enter_password")}
                                </label>
                            </div>
                            <div className="relative">
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type={passwordVisibility}
                                    className={classNames(
                                        "w-full px-4 py-2.5 rounded-md border border-gray-300 focus:border-[#7367F0] focus:ring-1 focus:ring-[#7367F0] outline-none transition-all placeholder:text-gray-400 text-sm pr-10",
                                        { "border-red-500 ring-red-100": errorPassword }
                                    )}
                                    placeholder="&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;"
                                />
                                <div 
                                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
                                    onClick={() => setPasswordVisibility(passwordVisibility === "password" ? "text" : "password")}
                                >
                                    <Icon path={passwordVisibility === "password" ? mdiEyeOutline : mdiEyeOffOutline} size="18px" />
                                </div>
                            </div>
                            {errorPassword && <span className="text-[11px] text-red-500 mt-0.5">{errorPassword}</span>}
                        </div>
{/* 
                        Options
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 group cursor-pointer">
                                <CheckBox />
                                <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors select-none">{t("remember")}</span>
                            </div>
                        </div> */}

                        {/* General Error */}
                        {error && (
                            <div className="w-full p-3 rounded-md bg-red-50 border border-red-100 text-red-500 text-xs text-center animate-shake">
                                {error}
                            </div>
                        )}

                        {/* Login Button */}
                        <button
                            onClick={onLogin}
                            className="w-full bg-[#7367F0] hover:bg-[#5e54d6] text-white py-2.5 rounded-md font-medium shadow-md shadow-purple-500/20 transition-all transform active:scale-[0.98] mt-2 focus:ring-2 focus:ring-[#7367F0]/50 outline-none"
                        >
                            {t("title")}
                        </button>

                        {/* Footer Info */}
                        <div className="text-center pt-6">
                            <div className="flex items-center justify-center gap-4">
                                {/* Optional: Social Login Icons like in Vuexy can be added here */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}