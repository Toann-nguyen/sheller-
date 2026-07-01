import classNames from 'classnames';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase } from 'web-components';

interface IProps {
    onCloseModal: (value: boolean) => void;
}
export const ModalAddEnterprise = (props: IProps) => {
    const [t, i18n, ready] = useTranslation("login");
    const [step, setStep] = useState(1)
    const [taxError, setTaxError] = useState(false)
    const handleContinue = () => {
        setStep(step + 1)
        if (step == 2) {
            setStep(1)
            props.onCloseModal(false)
        }
    }

    return (
        <div className='flex flex-col w-full h-[360px] p-4'>
            <div className='flex flex-row items-center justify-between'>
                <span className='text-xl font-medium'>{t("add_enterprise")}</span>
                <a onClick={() => props.onCloseModal(false)}>
                    <IconBase
                        icon='close-outline'
                        size={20}
                    />
                </a>
            </div>
            {step == 1 && <div className="w-full h-full flex flex-col justify-center">
                <input className={
                    classNames("outline-none border-b-[1px]",
                        { "border-red-200": !taxError }
                    )
                } placeholder={t("enter_search_infor") || ""} />
                <div className="w-full bg-red-50 text-center text-lxs py-2 text-red-300">{t("error_tax_number")}</div>
            </div>}
            {step == 2 && <div className="w-full pt-4 flex-1 flex flex-col space-y-5">
                <input className="outline-none border-b-[1px]" placeholder={t("enter_search_infor") || ""} />
                <div className="h-full flex flex-col space-y-1 relative">
                    <span className="text-lxl text-gray-700 font-medium">Công ty OWS Việt Nam</span>
                    <span className="text-lmd text-gray-700">Địa chỉ: số 28 đường Hoàng Mai tổ 33 phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội</span>
                </div>
            </div>}
            <div className={classNames(
                "flex flex-row item",
                { "justify-end": step == 1 },
                { "justify-between": step != 1 }
            )}>
                {step == 2 && <ButtonBase
                    onClick={() => { }}
                    size="medium"
                    template="ActionBase"
                    label={t("turn_back") || ""}
                />}
                <div className='flex flex-row'>
                    <ButtonBase
                        onClick={() => props.onCloseModal(false)}
                        size="medium"
                        template="ActionBase"
                        label={t("cancel").toUpperCase() || ""}
                    />
                    <ButtonBase
                        onClick={() => handleContinue()}
                        size="medium"
                        template="ActionGreen"
                        label={t("continue").toUpperCase() || ""}
                    />
                </div>
            </div>
            <div className="tex-lxs cursor-pointer text-center text-blue-400 pt-4">{t("using_indication")}</div>
        </div>
    );
};
