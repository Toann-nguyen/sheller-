import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ListCompanyProvider } from "src/context/company/list-company-context";
import { AllCompanyModal } from "src/modules/pages/components/all-company-modal/all-company-modal";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";

export const ProfileUser = observer(({ setActiveDropdonw }) => {
    const { sessionStore } = useStores();
    const [t,] = useTranslation("login");
    const [closeModalAll, onCloseModalAll] = useState(false);
    const navigate = useNavigate();
    const onLogout = () => {
        sessionStore.logout();
        navigate("/login")
    }


    return (<div className="bg-white  w-[320px] h-full shadow-md  ">
        <div className=" p-4  border-b flex flex-row space-x-3 items-center ">
            <button className=" w-[32px] h-[32px] rounded-full bg-orange-400 text-white flex justify-center items-center">
                <span className=" self-center mt-0.5">{sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()} </span>
            </button>
            <span className=" text-llg font-medium">{sessionStore.users?.name}</span>
        </div>
        {sessionStore.profile?.option_selected?.length! > 0 &&
            <>
                <div className=" p-4 border-b flex flex-row justify-between space-x-2">
                    <div className=" flex flex-col text-lxs">
                        <span className=" text-lxs font-medium">{sessionStore.profile?.company.name}</span>
                        {sessionStore.profile?.company.tax_code ?
                            <span className=" pt-2">{t("MST")}: {sessionStore.profile?.company.tax_code}</span> : <span className="pt-2">{sessionStore.profile?.company.address}</span>}
                    </div>
                    <button
                        onClick={() => { onCloseModalAll(true); setActiveDropdonw(false) }}
                        className=" text-[#058C52] flex flex-col items-center whitespace-nowrap">
                        <IconBase icon="reload1-outline" size={22} color={Colors.green[500]} />
                        <span className="  text-lxs" >{t("change")}</span>
                    </button>
                </div>
                <button
                    onClick={() => { navigate('/pages/setup'); window.scrollTo(0, 0) }}
                    className=" hover:bg-green-50 p-4 border-b flex flex-row justify-beetwen space-x-2 w-full">
                    <span className=" font-semibold text-[#058C52] text-lxl w-full text-start">{t("go_to_home")}</span>
                    <span> <IconBase icon="arrowright" size={24} color={Colors.green[400]} /></span>
                </button>
            </>
        }
        {!sessionStore.profile?.option_selected &&
            <button
                onClick={() => { navigate('/select/type_bussiness'); window.scrollTo(0, 0) }}
                className=" hover:bg-green-50 p-4 border-b flex flex-row justify-beetwen space-x-2 w-full">
                <span className=" font-semibold text-[#058C52] text-lxl w-full text-start">{t("continue_register")}</span>
                <span> <IconBase icon="arrowright" size={24} color={Colors.green[400]} /></span>
            </button>}
        {!sessionStore.profile?.option_selected &&
            <button
                onClick={() => { navigate('/login/companies'); window.scrollTo(0, 0) }}
                className=" hover:bg-green-50 p-4 border-b flex flex-row justify-beetwen space-x-2 w-full">
                <span className=" font-semibold text-[#058C52] text-lxl w-full text-start">{t("select_enterprise")}</span>
                <span> <IconBase icon="arrowright" size={24} color={Colors.green[400]} /></span>
            </button>}
        <div className="p-4 flex flex-row justify-between">
            <div className="flex flex-row items-center gap-x-2 ">
                <IconBase icon={"website-outline"} size={16} />
                <span>{"Tiếng Việt"}</span>
            </div>
            <button
                onClick={() => { onLogout() }}
                className=" text-red-300">{t("logout")}</button>
        </div>
        {closeModalAll &&
            <Modal
                closable={false}
                open={closeModalAll}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModalAll(false);
                }}
                className='ant-all-company'
            >
                <ListCompanyProvider>
                    <AllCompanyModal onCloseModal={onCloseModalAll} />
                </ListCompanyProvider>
            </Modal>
        }

    </div>)
})