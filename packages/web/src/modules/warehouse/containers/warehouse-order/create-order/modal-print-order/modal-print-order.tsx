import { WarehosuePrintBillProvider, useCreateOrderWarehouseContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { ProductOfOrderTable } from "./product-of-order-print-table";


interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintOrder = observer(({ isOpen, onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateOrderWarehouseContext();

    const dataSettingView = [
        {
            title: "header",
            list: [
                {
                    title: "total",
                    key: "is_total"
                },
            ]
        },
        {
            title: "content",
            list: [
                {
                    title: "warehouse",
                    key: "is_warehouse"
                },
                {
                    title: "created_at",
                    key: "is_created_at"
                },
                {
                    title: "created_by",
                    key: "is_created_by"
                },
                {
                    title: "imported_at",
                    key: "is_imported_at"
                },
            ]
        },
        {
            title: "product_setting",
            list: [
                {
                    title: "vendor",
                    key: "is_vendor"
                },
                {
                    title: "price",
                    key: "is_price"
                },
                {
                    title: "tax",
                    key: "is_tax"
                },
                {
                    title: "money",
                    key: "is_money"
                },
            ]
        },
        {
            title: "footer",
            list: [
                {
                    title: "professional",
                    key: "is_profresinal"
                },
                {
                    title: "display_footer",
                    key: "is_display_footer"
                },
                {
                    title: "accountant_signature",
                    key: "is_accountant"
                },
                {
                    title: "created_signature",
                    key: "is_created_signature"
                },
                {
                    title: "warehouse_signature",
                    key: "is_storekeeper"
                },
            ]
        }
    ]

    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    code={data.code || ""}
                    billName={t("order_bill") || ""}
                    showPrice={true}
                    totalPrice={data.totalAllProduct}
                />}
                printBillContent={<ProductOfOrderTable />}
                dataPrintSetting={dataSettingView}
            />
        </WarehosuePrintBillProvider>
    );
}) 