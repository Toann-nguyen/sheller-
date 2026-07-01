import { Dropdown, Modal } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";
import { ModalAdvise } from "../content-home-public/list-part-content/part5/modal-advise/modal-advise";
import { MenuProductsContainer } from "./menu-product";
import { MenuProductsSolution } from "./menu-solution";
import { ProfileUser } from "./profile-user";
import { SideInMobieMenu } from "./side-mobie-menu";
export const HeaderHome = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const [closeModal, setCloseModal] = useState(false);
    const navigate = useNavigate();
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isActiveProfile, setActiveProfile] = useState<boolean>(false);
    const { sessionStore } = useStores();


    return <div className="w-full flex flex-col items-center px-4 md:px-[70px] xl:px-0 ">
        <div className="  flex flex-col items-center justify-center max-w-[1200px] w-full text-white lg:h-[56px]">
            <div className="hidden w-full  xl:flex justify-between font-medium items-center">
                <div className="flex space-x-10">
                    <button onClick={() => { navigate('/'); window.scrollTo(0, 0) }}>
                        <img src="/images/app/logo-horizontal.png" className="h-[50px] flex-none object-contain" />
                    </button>
                    <div className="mt-2 text-md w-full space-x-6 flex items-center">
                        <MenuProductsContainer isActiveDropdonw={isActiveDropdonw} setActiveDropdonw={setActiveDropdonw} />
                        <MenuProductsSolution />
                        <button onClick={() => { }} className="text-gray-300 hover:text-white uppercase ">{t("power")}</button>
                        <button onClick={() => { window.open('https://store.ores.vn') }} className="text-gray-300 hover:text-white uppercase ">store</button>
                        {/* <button className=" text-gray-300 hover:text-white uppercase ">{t("expense")}</button> */}
                    </div>
                </div>
                <div className=" flex space-x-4 items-center">
                    {/* <button className="pr-2 text-gray-300 hover:text-white">
                        <IconBase icon="cart-outline" size={24} color={"currentColor"} />
                    </button> */}
                    {/* <div className=" h-[18px] border-r" /> */}
                    {sessionStore.users?.token ?
                        <Dropdown
                            overlayStyle={{ zIndex: 99999 }}
                            placement="bottomRight"
                            trigger={['click']}
                            overlay={<ProfileUser setActiveDropdonw={setActiveProfile} />}
                            open={isActiveProfile}
                            onOpenChange={(value) => setActiveProfile(value)}
                            arrow   >
                            <button
                                onClick={() => setActiveProfile(!isActiveProfile)}
                                autoFocus={isActiveProfile}
                                className="   flex space-x-1 font-mediumc items-center whitespace-nowrap">
                                <button className=" w-[32px] h-[30px] rounded-full bg-orange-400  self-center"> {sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()}</button>
                                <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                            </button>
                        </Dropdown> :
                        <>
                            <button onClick={() => { navigate('/register'); window.scrollTo(0, 0) }} className="text-gray-300 hover:text-white px-3 rounded-sm">{t("register")}</button>
                            <button onClick={() => { navigate('/login'); window.scrollTo(0, 0) }} className=" text-gray-300 hover:text-white px-3 rounded-sm">{t("login")}</button>
                        </>}
                    {/* <button onClick={() => { navigate('/register'); window.scrollTo(0, 0) }} className="text-gray-300 hover:text-white px-3 rounded-sm">{t("register")}</button> */}

                    <button onClick={() => setCloseModal(!closeModal)} className=" border border-white px-3 py-2 rounded-sm hover:bg-green-300">{t("advise")}</button>
                </div>
            </div>
            <SideInMobieMenu />
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    setCloseModal(false);
                }}
                className='ant-advise'
            >
                <ModalAdvise onCloseModal={(value) => setCloseModal(value)} />
            </Modal>
        </div>

    </div>

}
