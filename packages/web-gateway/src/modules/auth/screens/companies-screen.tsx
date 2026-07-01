import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ListCompanyProvider } from "src/context/company/list-company-context";
import { useStores } from "web-gateway-store";
import { ListCompaniesContainer } from "../containers/login-myores/list-companies";
import { CompanySelected } from "../containers/login-myores/selected-company";

export const Companiescreen = () => {
    const [t, i18n, ready] = useTranslation('login');


    return (
        <ListCompanyProvider>
            <CompaniesCOntainer />
        </ListCompanyProvider>
    )
}

const CompaniesCOntainer = observer(() => {
    const [t, i18n, ready] = useTranslation('login');
    const [selectedCompany, setSelectedCompany] = useState<any>(undefined);
    const { sessionStore } = useStores();
    const navigate = useNavigate();

    const onLogout = () => {
        sessionStore.logout();
        navigate("/login")
    }

    const onNavigate = () => {
        pauseRedirect()
    }

    const pauseRedirect = () => {
        if (selectedCompany) {
            sessionStore.getProfile(selectedCompany.code!)
            setTimeout(() => {
                navigate("/pages/setup")
            }, 3000);
        }
    }

    useEffect(() => {
        if (selectedCompany) {
            onNavigate()
        }
    }, [selectedCompany])

    return (
        <div className=" w-full flex flex-col h-screen  items-center py-20 px-4 ">
            <div className=" max-w-[880px] w-full">
                <span className="  text-xl md:text-2xl lg:text-[40px] lg:eading-[50px] font-medium ">{t("select_store_or_enterprise")}</span>
                <div className=" md:text-llg space-x-4 pt-5 md:pt-[38px]  w-full flex flex-row justify-between">
                    <span className="">{t("can_acceess_bellow")}</span>
                    <button
                        onClick={onLogout}
                        className=" text-red-400 font-medium whitespace-nowrap">{t("logout")}</button>
                </div>
                {!selectedCompany ? <ListCompaniesContainer setSelectedCompany={setSelectedCompany} /> : <CompanySelected selectedCompany={selectedCompany} />}
            </div>
        </div>
    )

})