import { PDFViewer } from "@react-pdf/renderer";
import { getImageViewUrl } from "core-common";
import { CONTACT_JOB_TYPE } from "core-model";
import { useCreateProductPriceQuotesContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ProductQuote } from "./quote-bill";

export const ReviewQuoteBill = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateProductPriceQuotesContext()
    const { dataPrint } = useWarehosuePrintBillContext()
    const { cacheStore: { infoCompany } } = useCoreStores()

    const previewData = useMemo(() => {
        let view: Object = {
            code: data?.name,
            totalProductPaymentWithShipping: data?.totalProductPaymentWithShipping,
            totalProductAmount: data?.totalProductAmount,
            totalProductPayment: data?.totalProductPayment,
            totalProductTax: data?.totalProductTax,
            quote_recipent: data.subject_type == CONTACT_JOB_TYPE.PERSONAL ? data.quote_recipent : undefined,
            enterprice: data.subject_type == CONTACT_JOB_TYPE.COMPANY ? data?.default_enterprise : undefined,
            showPrice: true,
            created_at: data?.start_date ? data?.start_date : moment(),
            product_list: data?.product_list,
            shipping_fee: data?.shipping_fee,
            is_profresinal: dataPrint?.is_profresinal,
            is_display_footer: dataPrint?.is_display_footer,
            is_accountant: dataPrint?.is_accountant,
            is_storekeeper: dataPrint?.is_storekeeper,
            is_signature_packing: dataPrint?.is_signature_packing,
            is_creator: dataPrint?.is_creator,
            is_phone_number: dataPrint?.is_phone_number,
            is_tax: dataPrint?.is_tax,
            infoCompany: infoCompany,
            logoUrl: getImageViewUrl(infoCompany.image_ids),
            system_publisher_logo: "/images/logo2.png",
        }
        return view
    }, [JSON.stringify(data),
    dataPrint.is_profresinal,
    dataPrint.is_display_footer,
    dataPrint.is_accountant,
    dataPrint.is_phone_number,
    dataPrint.is_storekeeper,
    dataPrint.is_tax,
    ])

    return (
        <PDFViewer className="w-full h-full bg-blue-50" >
            <ProductQuote
                tranlate={t}
                data={previewData}
            />
        </PDFViewer>
    );
})
