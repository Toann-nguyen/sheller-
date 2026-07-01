import { currencyFormat } from "core-common";
import { PrintPriceSettingTableType } from "core-model";
import { ProductPriceSettingContext, ProductPriceSettingContextType, WarehosuePrintBillProvider } from "core-modules";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { PrintModalComon } from "web-container";
import './modal-print-export-price.css';
import { PriceSettingTable } from "./price-setting-table";
import { PrintHeader } from "./print-header";

interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintExportPrice = observer(({ isOpen, onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_export_price' });
    const { dataSettingPrintPrice, dataSelect } = useContext(ProductPriceSettingContext) as ProductPriceSettingContextType;

    const dataSettingView = [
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

    const dataConvert = useMemo(() => {
        let data: PrintPriceSettingTableType[] = []

        dataSelect.forEach((item: IProduct) => {
            item.children?.forEach((itemPrice) => {
                let dataItem: PrintPriceSettingTableType = {
                    productName: item.name,
                    atributeName: itemPrice.attributes ? itemPrice.attributes.map(x => x.name).join(", ") : "",
                    unit: itemPrice.counting_units?.map(x => x.name!) || [],
                    sku: item.sku,
                    importPrice: itemPrice.recent_import_price ? currencyFormat(itemPrice.recent_import_price) : "",
                    sellerPrice: (itemPrice.price_settings && itemPrice.price_settings[0].price) ? currencyFormat(itemPrice.price_settings![0].price) : "",
                    barcode: item.barcode,
                }
                data.push(dataItem)
            })

        })

        return data

    }, [dataSelect])

    return (
        <WarehosuePrintBillProvider >
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    totalItems={dataSelect.length}
                />}
                printBillContent={<PriceSettingTable data={dataConvert} />}
                dataPrintSetting={dataSettingView}
            />
        </WarehosuePrintBillProvider>
    )
}) 