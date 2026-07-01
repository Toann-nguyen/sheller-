import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { useAddInvidualContext } from "src/context/company/add-individual-context";
import { ButtonBase, IconBase, Toast } from "web-components";
import { useStores } from "web-gateway-store";
import { AddressAddIndividual } from "./select-address";
import "./style.css";


interface IProps {
    onCloseModal: (value: boolean) => void;
}



export const AddIndividualModal = observer(({ onCloseModal }: IProps) => {
    const [t,] = useTranslation("login");
    const { data, onSubmitData } = useAddInvidualContext();
    const { sessionStore } = useStores();
    const onSave = async () => {
        let res = await onSubmitData!();
        if (res.Status) {
            showLoading();
            onClose();
            sessionStore.getListsCompany()
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
        hideLoading();
    };
    const onClose = () => {
        onCloseModal(false);
    }

    return (
        <div className="w-full h-[545px] relative">
            <div className=" flex flex-row justify-between py-5 px-6 border-b">
                <span className=" font-medium text-llg">{t("add_system")}</span>
                <button
                    onClick={() => onClose()}
                    className=" ">
                    <IconBase icon="close-outline" size={"20px"} color={"currentColor"} />
                </button>
            </div>
            <div className=" p-6">
                <div className=" flex flex-col space-y-4">
                    <div className="flex flex-row w-full space-x-3 items-center ">
                        <div className=" relative w-2/3 flex flex-col space-y-1">
                            <span className=" font-medium text-md">{t("name_indivodual")}</span>
                            <input
                                onChange={(e) => data.name = e.target.value}
                                value={data.name}
                                type="text"
                                placeholder={t("enter_indivodual")!}
                                className=" caret-green-300 focus:border-green-300 w-full border-b p-2 focus:outline-none  " />
                            {data.error_name && <span className=" absolute bottom-[-16px] text-red-400 pt-2 text-lxs">{t("error_name")}</span>}
                        </div>
                        <div className=" relative w-1/3 flex flex-col space-y-1">
                            <span className=" font-medium text-md">{t("sdt")}</span>
                            <input
                                onChange={(e) => data.phone = e.target.value}
                                value={data.phone}
                                type="text"
                                placeholder={t("enter_sdt")!}
                                className="caret-green-300 focus:border-green-300  w-full border-b  p-2 focus:outline-none " />
                            {data.err_phone && <span className=" absolute bottom-[-16px] text-red-400 pt-2 text-lxs">{t("error_phone")}</span>}
                        </div>
                    </div>
                </div>
            </div>
            <AddressAddIndividual />
            <div className=" absolute bottom-0 right-0 px-6 py-5 border-t w-full flex flex-row justify-end space-x-1">
                <ButtonBase onClick={() => onClose()} size="xs" label={t("cancel")!} />
                <ButtonBase
                    onClick={() => onSave()}
                    iconLeft="add-outline" size="xs" template="ActionOrange" label={t("add_system")!} />
            </div>
        </div>
    )
}) // rfac
