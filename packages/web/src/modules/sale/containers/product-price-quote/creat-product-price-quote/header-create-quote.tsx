import { Modal } from "antd";
import { PRODUCT_QUOTE_SHEET_TYPE } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonContinueCustom } from "src/modules/sale/components/product-price-quote/button-continue-customer";
import { ButtonBase, Toast } from "web-components";
import { ModalPrintProductQuote } from "../modal-print/modal-print-combo-packing";
const { confirm } = Modal

interface Iprops {
}

export const HeaderCreateQuote = observer(({ }: Iprops) => {
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });
    const { data } = useCreateProductPriceQuotesContext()
    const [modalTemplate, setModalTemplate] = useState<"preview" | "setting" | undefined>(undefined)
    const [opentPrint, setOpentPrint] = useState(false)

    const onClose = () => {
        setOpentPrint(false)
        setModalTemplate(undefined)
    }

    const onPreview = () => {
        setModalTemplate("preview")
        setOpentPrint(true)
    }
    const onSettingPrint = () => {
        setModalTemplate("setting")
        setOpentPrint(true)
    }

    const checkPreview = () => {
        let pass = true
        if (data.product_list.length == 0) {
            Toast(t("error_product")!, "warning")
            return pass = false
        }
        if (!data.quote_recipent?.id) {
            Toast(t("error_customer")!, "warning")
            return pass = false
        }
        return pass
    }

    const hanldePreView = () => {
        let pass = checkPreview()
        if (pass) {
            onPreview()
        }
    }

    return <div className=" px-3 w-full h-[48px] flex flex-row justify-between items-center border-b">
        <span className=" text-llg font-medium">{t("create_quotation")}</span>
        <div className=" space-x-2 flex flex-row ">
            {data.step == PRODUCT_QUOTE_SHEET_TYPE.NEW && <ButtonBase
                onClick={() => {
                    hanldePreView()
                }}
                iconLeft="eye-outline"
                label={t("preview")!}
                template="ActionBlueOutline"
                size="xs" />}
            <ButtonContinueCustom
                onOpenModalPrint={() => onSettingPrint()}
            />
            {modalTemplate == "preview" && <ModalPrintProductQuote
                label={t("preview")!}
                type="preview"
                dataMapping={data}
                isOpen={opentPrint}
                onCloseModal={() => onClose()}
            />}
            {data.activePrint && <ModalPrintProductQuote
                label={t("print_quotation")!}
                type="setting"
                dataMapping={data}
                isOpen={data.activePrint}
                onCloseModal={() => {
                    onClose()
                    data.activePrint = false
                }}
            />}
        </div>
    </div>

})