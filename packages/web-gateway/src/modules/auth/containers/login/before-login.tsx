import { useState } from "react";
import { useTranslation } from "react-i18next";

import classNames from "classnames";
import { observer } from "mobx-react";
import { OresAPI } from "src/server-api/api";
import { ButtonBase, IconBase } from "web-components";
import { useStores } from "web-gateway-store";
import { Carousel } from './slick-carousel';

export const BeforeLogin = observer(() => {
    const [t, i18n, ready] = useTranslation("login");
    const [companyCode, setCompanyCode] = useState<string>()
    const [infoCompany, setInfoCompany] = useState<any>()
    const [error, setError] = useState<boolean>(false)
    const [isNavigate, setNavigate] = useState<boolean>(false)
    const onLogin = async () => {

        if (!companyCode) return;
        // const res = await VietqrAPI.getCompany(companyCode);
        const res = await OresAPI.getCompany(companyCode);
        console.log('res', res)
        if (res.Status) {
            setInfoCompany(res.Data.data);
        } else {
            setError(true)
        }
    };

    const onNavigate = () => {
        const { sessionStore } = useStores();
        setNavigate(true);
        setTimeout(() => {
            sessionStore.addCompany(infoCompany);
            window.location.assign(infoCompany.domain)
        }, 2000)
    }

    return (
        <div className="bg-orange-400 px-[138px] space-x-10 w-full h-[712px] flex flex-row items-center justify-center">
            <Carousel />
            <div className="w-[400px] h-[400px] flex flex-col bg-white p-4 rounded-lg relative">
                <div className="flex flex-row justify-between items-center">
                    <span className="text-xl text-gray-900 font-medium">{t("title")}</span>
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
                {isNavigate &&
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
                    <div className="text-lxs text-center text-blue-400 pt-4">{t("using_indication")}</div>
                </div>
            </div>
        </div >
    )
})