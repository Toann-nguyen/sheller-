import { pdf } from '@react-pdf/renderer';
import { getImageViewUrl } from 'core-common';
import { CONTACT_JOB_TYPE } from 'core-model';
import { useWarehosuePrintBillContext } from 'core-modules';
import { DataProductPriecParamModel } from 'core-server';
import { useCoreStores } from 'core-store';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { ProductQuote } from '../creat-product-price-quote/review-quote/quote-bill';

interface Iprops {
    dataMapping?: DataProductPriecParamModel;
    classNames: string
    label: string;
    onClick?: (e, callback) => void
}

export const ButotnDownloadPdf = (({ dataMapping, classNames, label, onClick }: Iprops) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { cacheStore: { infoCompany } } = useCoreStores()
    const fileName = `ORES_Bao_gia` + "_" + moment().format("DD/MM/YYYY")

    const callAsync = async (data) => {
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
        try {
            const doc = <ProductQuote data={view} tranlate={t} />;
            const asPdf = pdf([] as any); // {} is important, throws without an argument
            asPdf.updateContainer(doc);
            const blob = await asPdf.toBlob();
            saveAs(blob, fileName);
        } catch (error) {
            console.warn(error)
        }
    }

    // const onClickButton = (e) => {
    //     onClick && onClick(e, callAsync)
    // }

    const onClickButton = async (e: React.MouseEvent<HTMLButtonElement>) => {
        if (onClick) {
            await onClick(e, callAsync)
        } else {
            await callAsync(dataMapping)
        }
    }

    return (
        <button
            className={classNames}
            onClick={onClickButton}
        >
            {label}
        </button>
    )
})
