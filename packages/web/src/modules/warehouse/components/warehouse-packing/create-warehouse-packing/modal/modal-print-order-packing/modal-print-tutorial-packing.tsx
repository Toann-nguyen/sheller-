import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { WarehosuePrintBillProvider, useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { NewProductPacking } from "./new-product-packing";
import { ProductComboPacking } from "./product-combo-packing";
import { ProductOfOrderPacking } from "./product-of-order-packing";


interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintPackingTutorial = observer(({ isOpen, onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tPack,] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext()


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
    const renderProductType = () => {
        if (data.type === WAREHOUSE_PACKING_TYPE.ORDER) {
            return <ProductOfOrderPacking data={data} />
        } else if (data.type === WAREHOUSE_PACKING_TYPE.COMBO) {
            return <ProductComboPacking />
        } else if (data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
            return <NewProductPacking />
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
                    billName={t("demo_packing") || ""}
                    showPrice={false}
                />}
                printBillContent={renderProductType()}
                dataPrintSetting={data.type === WAREHOUSE_PACKING_TYPE.ORDER ? dataSettingViewOrder : dataSettingView}
            />
        </WarehosuePrintBillProvider>
    );
}) 