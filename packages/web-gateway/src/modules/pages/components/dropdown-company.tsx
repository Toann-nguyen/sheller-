import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ImageView } from "src/base/base-temp/ImageView";
import { ShortenText } from "src/base/base-temp/shortenText";
import { ListCompanyProvider } from "src/context/company/list-company-context";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";
import { AllCompanyModal } from "./all-company-modal/all-company-modal";
import { SelectSystemModal } from "./select-system-modal/select-syste-modal";



const DropdownCompany = observer(({ setActiveDropdonw }) => {
    const [t,] = useTranslation("login");
    const { sessionStore } = useStores();
    const [closeModalAdd, onCloseModalAdd] = useState(false);
    const [closeModalAll, onCloseModalAll] = useState(false);

    return (
        <div className=" bg-white rounded-md w-[600px] shadow-md ">
            <div className=" p-4 flex flex-row justify-between ">
                <span className=" font-medium text-llg ">{t("systems")}</span>
                <button
                    onClick={() => { onCloseModalAdd(true); setActiveDropdonw(false) }}
                    className=" flex flex-row items-center space-x-1 text-blue-400 ">
                    <IconBase className={"mb-1"} icon="add-outline" size={"14px"} color={"currentColor"} />
                    <span>{t("add_system")}</span>
                </button>
            </div>
            <div className=" bg-green-50 p-3 flex flex-row justify-between space-x-3">
                <div className=" flex flex-row space-x-3  ">
                    {/* <ImageView id={1230} className=" w-[102px] h-[42px] object-cover" /> */}
                    <div className=" flex flex-col ">
                        <span className=" font-medium text-md">{sessionStore.profile?.company.name}</span>
                        <span className=" text-gray-500">{t("address")}: {sessionStore.profile?.company.address}</span>
                    </div>
                </div>
                <div className="flex flex-row space-x-5 items-center ">
                    {sessionStore.order_success &&
                        <div className=" flex w-[91px] h-[36px] bg-white items-center flex-row p-1 space-x-2">
                            {sessionStore.order_success.products[0].package && sessionStore.order_success.products[0].package.image_ids.length > 0 &&
                                <ImageView id={sessionStore.order_success.products[0].package.image_ids[0]} className='object-contain w-[20px] h-[20px]' />}
                            <span className=" font-medium">{sessionStore.order_success.products[0].package && ShortenText(sessionStore.order_success.products[0].package.name, 10)}</span>
                        </div>}
                    <IconBase icon="done-outline" size={"16px"} />
                </div>
            </div>
            <div className=" p-4 flex flex-row items-center w-full justify-center ">
                <button
                    onClick={() => { onCloseModalAll(true); setActiveDropdonw(false) }}
                    className="  text-blue-400 ">
                    {t("all_system")}
                </button>
            </div>

            <Modal
                closable={false}
                open={closeModalAdd}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModalAdd(false);
                }}
                className='ant-add-company'
            >
                <SelectSystemModal onCloseModal={onCloseModalAdd} />
            </Modal>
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
        </div>
    );
});
export default DropdownCompany;