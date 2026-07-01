import { CreatePrintOrderDetailModalProvider } from 'core-modules'
import { IOrderDetailV3 } from 'core-server'
import { observer } from 'mobx-react'
import { useTranslation } from 'react-i18next'
import { PrintHeaderModalComon } from 'web-container'
import { PrintHeader } from './print-header'
import { ProductOfOrderTable } from './product-of-order-table'
import './style.css'
interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
    data?: IOrderDetailV3
}

export const PrinterOrderModal = observer(({ onCloseModal, isOpen, data }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const dataSettingView = [
        {
            title: t("info_customer"),
            list: [
                {
                    title: t("phone"),
                    key: "is_created_at"
                },
                {
                    title: t("address_printer"),
                    key: "is_created_by"
                },



            ]
        },
        {
            title: t("address_delivery"),
            list: [
                {
                    title: t("phone"),
                    key: "is_storekeeper"
                },
                {
                    title: t("address_printer"),
                    key: "is_accountant"
                }
            ]
        },
        {
            title: t("footer_and_marker"),
            list: [
                {
                    title: t("professional"),
                    key: "is_profresinal"
                },
                {
                    title: t("display_footer"),
                    key: "is_display_footer"
                },
            ]
        }
    ];
    const purpose = () => {
        // if (data.reason_type === 1) {
        return t("product")
        // }
        // return t("packages")


    }

    return (<CreatePrintOrderDetailModalProvider>
        <PrintHeaderModalComon
            title={t("printer_order") + " #" + data?.code!}
            openModal={isOpen}
            onCloseModal={onCloseModal}
            header={<PrintHeader
                purpose={purpose()!}
                code={data?.code || ""}
                created_at={data?.created_at}
                showPrice={true}
                totalPrice={data?.value_total}

            />}
            printBillContent={<ProductOfOrderTable data={data}/>}
            dataPrintSetting={dataSettingView}
        />
    </CreatePrintOrderDetailModalProvider>
    )
})


