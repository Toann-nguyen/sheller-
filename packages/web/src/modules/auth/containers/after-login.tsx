import { Modal } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { ModalAddEnterprise } from "../components/modal-add-enterprise/modal-add-enterprise";
import "../components/modal-add-enterprise/modal-add-enterprise.css";

export const AfterLogin = () => {
    const [t, i18n, ready] = useTranslation("login");
    const [closeAddModal, setCloseAddModal] = useState(false)
    const [openHideStorelist, onOpenHideStoreList] = useState(false)

    return (
        <div className="bg-orange-400 w-full h-[712px] flex flex-col space-y-10">
            <div className="pt-[60px] text-white text-center font-medium text-[35px] leading-[44px]">{t("select_store_or_enterprise")}</div>

            {!openHideStorelist && <div className="px-[341px] flex flex-col space-y-4">
                <div className="flex flex-row items-center justify-between">
                    <span className="text-white text-lmd font-medium">{t("can_acceess_bellow")}</span>
                    <ButtonBase
                        label={"logout"}
                        size="small"
                        template="ActionBase"
                        onClick={() => { }}
                    />
                </div>
                <div className="w-full flex flex-col space-y-4 h-[412px] overflow-y-auto">
                    {[1, 2, 3, 4, 5, 6].map((item, index) => (
                        <div key={index} className="w-full cursor-pointer border hover:bg-[#cbcbcb40] border-gray-100 flex flex-row py-3 px-2 items-center space-x-5">
                            <img className="w-[44px] h-[44px] rounded-full object-cover" src="/images/app/logo2.png" />
                            <div className="flex-1 flex flex-col">
                                <span className="text-white text-lxl">Công ty cổ phần OWS Việt Nam (0106721234)</span>
                                <span className="text-white text-lmd">ows.ores.vn</span>
                            </div>
                            <IconBase
                                icon="delete-outline"
                                size={22}
                                color={Colors.white}
                            />
                        </div>
                    ))}
                </div>
                <div onClick={() => { onOpenHideStoreList(true) }}
                    className="border cursor-pointer border-gray-100 text-white text-lxl py-3 px-2">{t("hide_store_on_list")}: (1)</div>
                <div className="space-x-1 flex flex-row items-center justify-center">
                    <IconBase className={"animate-spin"} icon="loading-outline" color={Colors.white} size={26} />
                    <span className="text-lmd font-medium text-white">{t("redirection")}</span>
                </div>
                <div className="flex flex-row space-x-1 items-center">
                    <IconBase
                        icon="add-outline"
                        size={17}
                        color={Colors.white}
                    />
                    <span onClick={() => setCloseAddModal(true)} className="text-white text-lxl cursor-pointer">{t("add")}</span>
                </div>
            </div>}
            {openHideStorelist && <HiddenStoreList onOpenHideStoreList={onOpenHideStoreList} />}

            <Modal
                closable={false}
                open={closeAddModal}
                footer={null}
                onCancel={() => {
                    setCloseAddModal(false);
                }}
                className='ant-add-enterprise'
            >
                <ModalAddEnterprise onCloseModal={(value) => setCloseAddModal(value)} />
            </Modal>
        </div>
    )
}

const HiddenStoreList = ({ onOpenHideStoreList }) => {
    const [t, i18n, ready] = useTranslation("login");
    return (
        <div className="px-[341px] h-[712px] flex flex-col space-y-4">
            <div>
                <ButtonBase
                    onClick={() => { onOpenHideStoreList(false) }}
                    label={t("turn_back") || ""}
                    size="medium"
                    template="ActionBase"
                />
            </div>
            <div className="flex flex-col border border-gray-100 space-y-5 py-3 px-4">
                <div
                    onClick={() => { }}
                    className="text-white text-lxl">{t("hide_store_on_list")}: (1)
                </div>
                {[1, 2, 3, 4, 5].map((item, index) => (
                    <div key={index} className="w-full hover:bg-[#cbcbcb40] flex flex-row items-center space-x-5">
                        <img className="w-[44px] h-[44px] rounded-full object-cover" src="/images/app/logo2.png" />
                        <div className="flex-1 flex flex-col">
                            <span className="text-white text-lxl">Công ty cổ phần OWS Việt Nam (0106721234)</span>
                            <span className="text-white text-lmd">ows.ores.vn</span>
                        </div>
                        <span
                            className="text-white text-lxl cursor-pointer"
                            onClick={() => { }}
                        >{t("unhide")}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}