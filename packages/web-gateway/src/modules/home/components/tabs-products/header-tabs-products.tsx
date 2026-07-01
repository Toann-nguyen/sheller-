import { Dropdown, Modal } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalAdvise } from "../../containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise";

export const HeaderTabsProducts = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const [closeModal, setCloseModal] = useState(false)
    const navigate = useNavigate();
    const dataProduct = [
        {
            id: 1,
            icon: "/images/cashier.png",
            title: t("ORES_Ultimate"),
            description: t("ORES_Ultimate_desc"),
            // onclick: () => {
            //     navigate('/products')
            // }
        },
        {
            id: 2,
            icon: "/images/cashier.png",
            title: t("ORES_Pos"),
            description: t("ORES_Pos_desc")
        },
        {
            id: 3,
            icon: "/images/cashier.png",
            title: t("ORES_Telesale"),
            description: t("ORES_Telesale_desc")
        },
        {
            id: 4,
            icon: "/images/cashier.png",
            title: t("ORES_Center"),
            description: t("ORES_Center_desc"),
            onclick: () => {

            }
        },
    ]
    const checkRoute = (id) => {
        if (id === 1) {
            navigate('/product/ultimate')
        } else if (id === 2) {
            navigate('/product/pos')
        } else if (id === 3) {
            navigate('/product/telesale')
        } else if (id === 4) {
            navigate('/product/center')
        }
    }
    const renderDropdownProduct = () => {
        return <button className=" w-screen rounded-sm z-[9999] flex flex-col  h-[429px] bg-white  drop-shadow-lg mt-2 justify-center items-center p-10">
            <span className="pb-10 md:text-4xl font-medium">{t("title_product")} </span>
            <div className=" grid grid-cols-4 grid-rows-1 space-x-5">
                {dataProduct.map(item => (
                    <div onClick={() => {
                        checkRoute(item.id)
                    }} className=" hover:drop-shadow-xl w-[285px] h-[269px] bg-green-50 p-[30px] flex flex-col justify-center items-center">
                        <img src={item.icon} className="w-[72px] h-[72px]" />
                        <span className="pt-6 pb-3 font-medium text-xl">{item.title}</span>
                        <span className="text-gray-500">{item.description}</span>
                    </div>
                ))}
            </div>
        </button>
    }
    return <div className="  flex items-center h-[56px] lg:w-[1200px]  w-[343px] max-md:w-full max-md:px-4  text-white  lg:h-[80px] md:w-full">
        <div className="max-md:hidden max-lg:hidden w-full flex justify-between font-medium">
            <div className="flex space-x-10">
            {/* <span className="font-semibold lg:text-4xl md:text-4xl uppercase">{t("ores")}</span> */}
                <span onClick={() => navigate('/')} className=" cursor-pointer font-semibold lg:text-4xl md:text-4xl uppercase">{t("ores")}</span>
                <div className="space-x-10 flex items-end">
                    <Dropdown className=""
                        overlay={renderDropdownProduct()}
                        placement="bottomCenter" trigger={["hover"]}
                        arrow={{ pointAtCenter: true }}
                    >
                        <div className=" flex justify-center space-x-1">
                            <button>{t("product")}</button>
                            <IconBase icon="arrowdown" size={20} color={Colors.white} />
                        </div>
                    </Dropdown>
                    <div className="flex justify-center space-x-1">
                        <button>{t("solution")}</button>
                        <IconBase icon="arrowdown" size={20} color={Colors.white} />
                    </div>

                    <button>{t("service")}</button>
                    <button>{t("customer")}</button>
                </div>
            </div>
            <div className=" flex space-x-4">
                <button className=" border border-white rounded-full w-[40px] hover:bg-green-300 ">
                    <IconBase icon="call" size={20} color={Colors.white} />
                </button>
                <button onClick={() => setCloseModal(!closeModal)} className=" border border-white px-3 rounded-sm hover:bg-green-300">{t("advise")}</button>
                <button className=" hover:bg-green-300 px-3 rounded-sm">{t("login")}</button>
            </div>
        </div>
        <div className="lg:hidden md:px-[70px]  w-full flex justify-between items-center">
            <button onClick={() => navigate('/')} className="uppercase text-[36px] font-medium">{t("ores")}</button>
            <div className="flex space-x-3">
                <IconBase icon={"profile-outline"} color={Colors.white} size={"28px"} />
                <IconBase icon={"more-outline"} color={Colors.white} size={"28px"} />
            </div>

        </div>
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
}