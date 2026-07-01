import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { WarehosuePrintBillProvider } from "core-modules";
import { CreatePackingWarehouseModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { ProductOfOrderPacking } from "../modal-print-order-packing/product-of-order-packing";
import { ProductOfComboPacking } from "./product-of-combo-packing";
import { ProductOfNewProductPacking } from "./product-of-new-products-packing";


interface IProps {
    isOpen?: boolean;
    data: CreatePackingWarehouseModel
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintPacking = observer(({ isOpen, onCloseModal, data }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tPack,] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

    const dataSettingView = [
        {
            title: "content",
            list: [
                {
                    title: "template",
                    key: "is_template"
                },
                {
                    title: "img_combo",
                    key: "is_img_combo"
                },
                {
                    title: "img_product",
                    key: "is_img_product"
                }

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
                    title: "footer_page",
                    key: "is_display_footer"
                },

            ]

        },

    ]
    const dataSettingViewOrder = [
        {
            title: "content",
            list: [
                {
                    title: "template",
                    key: "is_template"
                },
                {
                    title: "code_packages",
                    key: "is_code_packages"
                },
                {
                    title: "img_product",
                    key: "is_img_product"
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
                    title: "footer_page",
                    key: "is_display_footer"
                },

            ]

        },

    ]
    const purpose = () => {
        let title = ""
        if (data.type === WAREHOUSE_PACKING_TYPE.ORDER) {
            title = tPack("order")
        }
        if (data.type === WAREHOUSE_PACKING_TYPE.COMBO) {
            title = tPack("to_combo")
        }
        if (data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
            title = tPack("new_product")
        }
        if (data.type === WAREHOUSE_PACKING_TYPE.OTHER) {
            title = tPack("other")
        }
        return title
    }
    const renderDataContentType = () => {
        if (data.type === WAREHOUSE_PACKING_TYPE.COMBO) {
            return <ProductOfComboPacking data={data} />
        } else if (data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
            return <ProductOfNewProductPacking data={data} />
        } else if (data.type === WAREHOUSE_PACKING_TYPE.ORDER) {
            return <ProductOfOrderPacking data={data} />
        }
        return null
    }
    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    purpose={purpose()!}
                    code={data.code || ""}
                    billName={t("packing") || ""}
                    showPrice={false}
                />}
                printBillContent={renderDataContentType()}
                dataPrintSetting={data.type === WAREHOUSE_PACKING_TYPE.ORDER ? dataSettingViewOrder : dataSettingView}
            />
        </WarehosuePrintBillProvider>
    );
}) 