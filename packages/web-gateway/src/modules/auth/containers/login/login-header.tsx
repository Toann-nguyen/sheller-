import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const LoginHeader = () => {
    const [t, i18n, ready] = useTranslation('login');
    const navigate = useNavigate();
    const onNavigate = () => {
        navigate('/');
    }
    return (
        <div className="border-gray-100 w-full flex flex-row justify-between items-center h-[56px] px-[38px]">
            <button onClick={onNavigate}
                className="flex flex-row items-center space-x-1.5">
                <span className="text-green-500 font-semibold text-[28px] leading-7">ORES</span>
                <span className="text-orange-400 mt-2.5 text-lmd font-medium leading-none">{t("comprehensive_selling_platform")}</span>
            </button>
            <div className="flex flex-row space-x-1.5 items-center">
                <IconBase icon="call-outline" size={14} color={Colors.gray[900]} />
                <span className="text-gray-900 text-lmd">{t("help")}:</span>
                <span className="text-blue-400">1900 636 018</span>
            </div>
        </div>
    )
}