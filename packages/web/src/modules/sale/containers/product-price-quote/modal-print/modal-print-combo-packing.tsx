import { PDFViewer } from "@react-pdf/renderer";
import { Modal } from "antd";
import { getImageViewUrl } from "core-common";
import { CONTACT_JOB_TYPE, ProductQuotePrintTemplate } from "core-model";
import { useWarehosuePrintBillContext } from "core-modules";
import { DataProductPriecParamModel } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";
import { ProductQuote } from "../creat-product-price-quote/review-quote/quote-bill";
import { dataSettingView } from "./data-setting";
import { ViewSetting } from "./view-setting";

interface IProps {
    isOpen?: boolean;
    onCloseModal: () => void;
    label: string;
    dataMapping: DataProductPriecParamModel;
    type: "preview" | "setting"
}

export const ModalPrintProductQuote = observer(({ isOpen, onCloseModal, dataMapping, label, type }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { dataPrint } = useWarehosuePrintBillContext()
    const { cacheStore: { infoCompany } } = useCoreStores()
    const previewData = useMemo(() => {
        let view: ProductQuotePrintTemplate = {
            code: dataMapping?.name,
            totalProductPaymentWithShipping: dataMapping?.totalProductPaymentWithShipping,
            totalProductAmount: dataMapping?.totalProductAmount,
            totalProductPayment: dataMapping?.totalProductPayment,
            totalProductTax: dataMapping?.totalProductTax,
            quote_recipent: dataMapping.subject_type == CONTACT_JOB_TYPE.PERSONAL ? dataMapping.quote_recipent : undefined,
            enterprice: dataMapping.subject_type == CONTACT_JOB_TYPE.COMPANY ? dataMapping?.default_enterprise : undefined,
            infoCompany: infoCompany,
            showPrice: true,
            product_list: dataMapping?.product_list,
            shipping_fee: dataMapping?.shipping_fee,
            is_profresinal: dataPrint?.is_profresinal,
            is_display_footer: dataPrint?.is_display_footer,
            is_accountant: dataPrint?.is_accountant,
            is_storekeeper: dataPrint?.is_storekeeper,
            is_signature_packing: dataPrint?.is_signature_packing,
            is_creator: dataPrint?.is_creator,
            is_phone_number: dataPrint?.is_phone_number,
            created_at: dataMapping.start_date ? dataMapping.start_date : moment(),
            is_tax: dataPrint?.is_tax,
            logoUrl: getImageViewUrl(infoCompany.image_ids),
            system_publisher_logo: "/images/logo2.png",
        }
        return view
    }, [dataMapping,
        dataPrint.is_profresinal,
        dataPrint.is_display_footer,
        dataPrint.is_accountant,
        dataPrint.is_phone_number,
        dataPrint.is_storekeeper,
        dataPrint.is_tax,
    ])

    return (
        <Modal
            className='print-bill-modal'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null} open={isOpen} >
            <div className='h-full w-full flex flex-col border-none'>
                <div className="flex flex-row justify-between items-center p-3">
                    <span className="text-lg font-medium">{label}</span>
                    <ButtonIcon
                        icon="close-outline"
                        size="xs"
                        onClick={() => { onCloseModal() }}
                    />
                </div>
                <div className="flex flex-row w-full h-full">
                    <PDFViewer className="flex-1 bg-blue-50" >
                        <ProductQuote
                            tranlate={t}
                            data={previewData}
                        />
                    </PDFViewer>
                    {type == "setting" && <div className="w-[300px]">
                        <ViewSetting dataPrintSeting={dataSettingView} />
                    </div>}
                </div>
            </div>
        </Modal >
    );
}) 