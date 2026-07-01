import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import './style.css';
export const ConfirmDomainModal = ({ onCloseModal }) => {
    const [t, i18n, ready] = useTranslation("login");

    return <div className=" w-full">
        <div className=" w-full flex justify-between px-6 py-5 border-b">
            <span className=" text-lxl font-medium">{t("nofication")} </span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" size={20} />
            </button>
        </div>
        <div className=' w-full px-6 py-5 border-b text-llg'>
            <span>{t("do_you_want_confirm_domain")}</span>
            <span className='font-medium'> www.ores.vn </span>
            <span>{t("no")}</span>
        </div>
        <div className=" flex  w-full px-6 py-5 justify-end space-x-3 ">
            <button onClick={() => onCloseModal(false)}
                className="whitespace-nowrap py-2 px-3  font-medium rounded hover:bg-gray-400 hover:text-white">{t("cancel")} </button>
            <button
                onClick={() => onCloseModal(false)}
                className=" text-end  whitespace-nowrap py-2 px-3 bg-orange-400 text-white rounded hover:bg-orange-300 ">
                <IconBase icon="done-outline" size={"16px"} color={"currentColor"} />
                <span> {t("confirm")}</span>
            </button>

        </div>

    </div>
}