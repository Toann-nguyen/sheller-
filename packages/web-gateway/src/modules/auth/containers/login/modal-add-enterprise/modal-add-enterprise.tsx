import classNames from 'classnames';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { VietqrAPI } from 'src/server-api/vietqr.api';
import { ButtonBase, IconBase } from 'web-components';
import { useStores } from 'web-gateway-store';

interface IProps {
    onCloseModal: () => void;
}
export const ModalAddEnterprise = (props: IProps) => {
    const [t, i18n, ready] = useTranslation("login");
    const [companyCode, setCompanyCode] = useState<string>()
    const [infoCompany, setInfoCompany] = useState<any>()
    const [error, setError] = useState<boolean>(false)
    const [isNavigate, setNavigate] = useState<boolean>(false)
    const onLogin = async () => {
        console.log('companyCode', companyCode)
        if (!companyCode) return;
        const res = await VietqrAPI.getCompany(companyCode);
        
        // const res = await OresAPI.getCompany(companyCode);
        if (res) {
            setInfoCompany(res.Data);
        } else {
            setError(true)
        }
    };

    const onNavigate = () => {
        const { sessionStore } = useStores();
        sessionStore.addCompany(infoCompany);
        setNavigate(true);
        setTimeout(() => {
            window.location.assign('http://127.0.0.1:3004/login')
        }, 2000)
    }


    return (
        <div className=" h-[400px] flex flex-col bg-white p-4 rounded-lg relative" >
            <div className="flex flex-row justify-between items-center">
                <span className="text-xl text-gray-900 font-medium">{t("title")}</span>
                <button onClick={() => props.onCloseModal()}>
                    <IconBase icon='close-outline' />
                </button>
            </div>
            <div className={classNames("w-full flex flex-col justify-center ", { "py-2": infoCompany }, { "flex-1": !infoCompany })}>
                <input className={classNames("outline-none  text-md border-b-[1px]", { "border-red-400": error })}
                    placeholder={t("enter_search_infor") || ""}
                    onChange={(e) => setCompanyCode(e.target.value)}
                    value={companyCode}
                />
                {error &&
                    <div className="w-full bg-red-50 mt-10 text-center text-lxs py-2 text-red-300">{t("error_tax_number")}</div>
                }
            </div>

            {infoCompany &&
                <div className="flex flex-col">
                    <span className="text-lxl text-gray-700 font-medium">{infoCompany.name}</span>
                    <span className="text-lmd text-gray-700">{t("address")}: {infoCompany.address}</span>
                </div>
            }
            {
                isNavigate &&
                <div className="space-x-1 flex-1 mt-10">
                    <IconBase className={"animate-spin"} icon="loading-outline" size={26} />
                    <span className="text-lmd font-medium text-gray-700">{t("redirection")}</span>
                </div>
            }
            <div className="absolute bottom-4 left-4 right-4">
                <ButtonBase
                    onClick={infoCompany ? onNavigate : onLogin}
                    className="w-full flex flex-none justify-center"
                    size="medium"
                    template="ActionGreen"
                    label={t("continue") || ""}
                />
            </div>
        </div >
    );
};
