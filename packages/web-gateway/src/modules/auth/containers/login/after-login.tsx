import { Modal } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";
import { ModalAddEnterprise } from "./modal-add-enterprise/modal-add-enterprise";
import "./modal-add-enterprise/modal-add-enterprise.css";

export const AfterLogin = () => {
    const [t, i18n, ready] = useTranslation("login");
    const [closeAddModal, setCloseAddModal] = useState(false)
    const { sessionStore } = useStores();

    const onNavigate = (item) => {
        window.location.assign(item.domain)
    }
    return (
        <div className="bg-orange-400 w-full items-center h-[712px] flex flex-col space-y-10">
            <div className="text-white text-center font-medium text-[35px] pt-14 leading-[44px]">{t("select_store_or_enterprise")}</div>

            <div className="w-[1000px] flex flex-col space-y-4">
                <div className="flex flex-row items-center justify-between">
                    <span className="text-white text-lmd font-medium">{t("can_acceess_bellow")}</span>
                    {/* <ButtonBase
                        label={"logout"}
                        size="small"
                        template="ActionBase"
                        onClick={() => { }}
                    /> */}
                </div>
                <div className="w-full flex flex-col space-y-4 h-[412px] items-center overflow-y-auto">
                    {sessionStore.companys.map((item, index) => (
                        <button key={index}
                            onClick={() => onNavigate(item)}
                            className="w-[1000px] border hover:bg-[#cbcbcb40] border-gray-100 flex flex-row py-3 px-2 items-center justify-start space-x-5">
                            <img className="w-[44px] h-[44px] rounded-full object-cover" src="/images/app/logo2.png" />
                            <div className="flex-1 flex flex-col justify-start items-start">
                                <span className="text-white text-lxl">{item.name}</span>
                                <span className="text-white text-lmd">{item.address}</span>
                            </div>
                            <button onClick={(e) => {
                                sessionStore.removeCompany(item)
                                e.stopPropagation()
                            }}>
                                <IconBase
                                    icon="delete-outline"
                                    size={22}
                                    color={Colors.white}
                                />
                            </button>
                        </button>
                    ))}
                </div>

                <div className="flex flex-row space-x-1 items-center">
                    <IconBase
                        icon="add-outline"
                        size={17}
                        color={Colors.white}
                    />
                    <span onClick={() => setCloseAddModal(true)} className="text-white text-lxl cursor-pointer">{t("add")}</span>
                </div>
            </div>
            <Modal
                closable={false}
                open={closeAddModal}
                footer={null}
                onCancel={() => {
                    setCloseAddModal(false);
                }}
                bodyStyle={{ padding: 0 }}
                className='ant-add-enterprise'
            >
                <ModalAddEnterprise onCloseModal={() => setCloseAddModal(false)} />
            </Modal>
        </div>
    )
}
