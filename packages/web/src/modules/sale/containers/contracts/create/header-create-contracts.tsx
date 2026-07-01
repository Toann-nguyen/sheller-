import { useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";
import { ModalPreviewContract } from "./modal-preview-contract/modal-preview-contract";

interface Iprops {
    onClose: () => void
}

export const HeaderCreateContracts = observer(({ onClose }: Iprops) => {
    const [t,] = useTranslation("contracts");
    const [opentPreview, setOpentPreview] = useState(false)
    const { data } = useCreateContractssContext()

    const handleSelectViewContrac = () => {
        if (!data.contract_template?.id) {
            return Toast(t("select_template_first"), "warning")
        }
        setOpentPreview(true)
    }

    return <div className=" px-3 w-full h-[48px] flex flex-row justify-between items-center border-b">
        <span className=" text-llg font-medium">{t("header")}</span>
        <div className=" space-x-2 flex flex-row ">
            <ButtonBase
                onClick={() => handleSelectViewContrac()}
                iconLeft="eye-outline"
                label={t("see_first")!}
                template="ActionBlueOutline"
                size="xs" />
            <ButtonBase
                onClick={() => onClose()}
                iconLeft="close-outline"
                label={t("close")!}
                size="xs" />
        </div>
        <ModalPreviewContract
            onCloseModal={(value) => {
                setOpentPreview(value)
            }}
            htmlContent={data.contract_template?.template_text || ""}
            openModal={opentPreview}
            dataMaping={data as any}
            viewCase="create_view" />
    </div>

})