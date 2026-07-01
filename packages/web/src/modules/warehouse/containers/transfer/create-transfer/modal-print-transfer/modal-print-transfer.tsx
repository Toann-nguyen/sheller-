import { WarehosuePrintBillProvider, useCreateTrasferContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { ProductOfTransferTable } from "./product-of-transfer-table";


interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintTransfer = observer(({ isOpen, onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateTrasferContext();

    const dataSettingView = [
        {
            title: "content",
            list: [
                {
                    title: "created_at",
                    key: "is_created_at"
                },
                {
                    title: "created_by",
                    key: "is_created_by"
                },
                {
                    title: "transfer_warehouse",
                    key: "is_export_date"
                },
                {
                    title: "inventory_management",
                    key: "is_reference"
                },
                {
                    title: "receiver",
                    key: "is_receiver"
                },
                {
                    title: "warehouse_receiver",
                    key: "is_receive_in_advance"
                },
                {
                    title: "delivery_date",
                    key: "is_bill_note"
                },


            ]
        },
        {
            title: "signature",
            list: [
                {
                    title: "warehouse_manager",
                    key: "is_storekeeper"
                },
                {
                    title: "accountant",
                    key: "is_accountant"
                }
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
    const purpose = () => {
        if(data.reason_type ===1){
            return t("product")
        }
        return t("packages")


    }
    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    purpose={purpose()!}
                    code={data.code || ""}
                    billName={t("transfer") || ""}
                    showPrice={false}
                    status={data.status_title}
                />}
                printBillContent={<ProductOfTransferTable />}
                dataPrintSetting={dataSettingView}
            />
        </WarehosuePrintBillProvider>
    );
}) 