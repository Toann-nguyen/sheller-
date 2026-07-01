import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase, InputEditing } from "web-components";
import './modal-copy.css';
interface IProps {
    onCloseModal: (value: boolean) => void
}

export const ModalCopyRevenua = observer(({ onCloseModal }: IProps) => {
    const { t, } = useTranslation("revenua-report");
    return <div className="w-full h-full p-0">
        <div className="flex justify-between p-3 items-center font-medium border-b">
            <span>{t("copy_report")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" />
            </button>
        </div>
        <div className="w-full p-4">
            <div className="flex space-x-2">
                <span className="w-36">{t("name_report")}:</span>
                <InputEditing
                    value={""}
                    placeholder={"Nhập tên báo cáo"}
                    onChange={() => { }}
                />
            </div>

            <div className="flex flex-col w-full">
                <span>{t("account")}:</span>
                <textarea placeholder={t("enter_desc")!} className="w-full h-[120px] border p-2" />
            </div>

        </div>
        <div className="w-full pb-3 flex justify-end px-3">
            <ButtonBase label={t("cancle")!} size="xs" onClick={() => onCloseModal(false)} />
            <ButtonBase iconLeft="save" label={t("confirm")!} template="ActionBlue" size="xs" onClick={() => onCloseModal(false)} />
        </div>
    </div>
})