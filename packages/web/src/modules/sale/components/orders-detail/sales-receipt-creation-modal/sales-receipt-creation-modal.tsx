import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintModalComon2 } from "src/based/containers/modal-print-bill-common/base-print-bill2";
import { PrintHeader2 } from "src/based/containers/modal-print-bill-common/print-header2";
import { SalesReceiptCreationContentLeft } from "./sales-receipt-creation-content-left";


const dataPrintSettingAdvanceBill = [
    {
        title: "signature",
        list: [
            {
                title: "treasurer",
                key: "is_treasurer"
            },
            {
                title: "accountant",
                key: "is_accountant"
            },
        ]
    },
    {
        title: "footer_and_marker",
        list: [
            {
                title: "professional",
                key: "is_profresinal"
            },
            {
                title: "display_footer",
                key: "is_display_footer"
            },
        ]
    }
]

interface IProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SalesReceiptCreationModal = observer(({ isOpen, onClose }: IProps) => {
    const [t] = useTranslation("order", { keyPrefix: "order_detail" });
    return <PrintModalComon2
        label={t("add_receipt")!}
        openModal={isOpen}
        onCloseModal={onClose}
        header={<PrintHeader2
            code={"092391230909"}
            totalPrice={currencyFormat("5645612")}
            showPrice={true}
        />}
        printBillContent={<SalesReceiptCreationContentLeft />}
        dataPrintSetting={dataPrintSettingAdvanceBill}
    />
})