import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddInvidualProvider } from "src/context/company/add-individual-context";
import { ButtonBase, IconBase } from "web-components";
import { AddCompanyModal } from "../add-company-modal/add-company-modal";
import { AddIndividualModal } from "../add-individual-modal/add-individual-modal";
import "./style.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
}
export const SelectSystemModal = observer(({ onCloseModal }: IProps) => {
    const [closeModalAddCompany, onCloseModalAddCOmpany] = useState<boolean>(false);
    const [closeModalAddIndi, onCloseModalAddIndi] = useState<boolean>(false);
    const [t,] = useTranslation("login");

    return (

        <div className="w-full flex flex-col  p-0">
            <div className=" flex flex-row justify-between py-5 px-6 border-b">
                <span className=" font-medium text-llg">{t("add_system")}</span>
                <button
                    onClick={() => onCloseModal(false)}
                    className=" ">
                    <IconBase icon="close-outline" size={"20px"} color={"currentColor"} />
                </button>
            </div>
            <div className=" w-full py-[47px] flex flex-row items-center justify-center space-x-[30px]">
                <button onClick={() => { onCloseModalAddIndi(true); onCloseModal(false) }}
                    className="p-[30px] border hover:bg-blue-50 hover:border-blue-400 rounded-md">
                    <img src="/images/individual.png" alt="individual" />
                    <div className="pt-2.5">{t("indivodual")}</div>
                </button>
                <button
                    onClick={() => { onCloseModalAddCOmpany(true); onCloseModal(false) }}
                    className="p-[30px] border hover:bg-blue-50 hover:border-blue-400 rounded-md ">
                    <img src="/images/enterprise.png" alt="enterprise" />
                    <div className=" pt-2.5">{t("enterprise")}</div>
                </button>
            </div>
            <div className=" w-full flex flex-row justify-end px-5 py-6 border-t ">
                <ButtonBase
                    onClick={() => onCloseModal(false)}
                    size="xs" label={t("cancel")!} template="ActionBase" />
            </div>
            <Modal
                closable={false}
                open={closeModalAddIndi}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModalAddIndi(false);
                }}
                className='ant-add-indi'
            >
                <AddInvidualProvider>
                    <AddIndividualModal onCloseModal={onCloseModalAddIndi} />
                </AddInvidualProvider>
            </Modal>
            <Modal
                closable={false}
                open={closeModalAddCompany}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModalAddCOmpany(false);
                }}
                className='ant-add-company'
            >
                <AddCompanyModal onCloseModal={onCloseModalAddCOmpany} />
            </Modal>

        </div>
    );
});