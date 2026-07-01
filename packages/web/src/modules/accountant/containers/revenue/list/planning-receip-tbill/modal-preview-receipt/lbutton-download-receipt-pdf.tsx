import { pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { PDfDownloadReceiptTemplate } from 'src/based/containers/print-template/pdf/download-receipt-template';

interface Iprops {
    classNames: string
    label: string;
    onClick?: (e, callback) => void
}

export const ButotnDownloadReceiptPdf = (({ classNames, label, onClick }: Iprops) => {
    const fileName = `receipt_voucher_${moment().format("mm:hh DD/MM/YYYY")}.pdf`

    const callAsync = async (dataBill) => {
        try {
            const doc = <PDfDownloadReceiptTemplate data={dataBill} />;
            const asPdf = pdf([] as any); // {} is important, throws without an argument
            asPdf.updateContainer(doc);
            const blob = await asPdf.toBlob();
            saveAs(blob, fileName);
        } catch (error) {
            console.warn(error)
        }
    }

    const onClickButton = (e) => {
        onClick && onClick(e, callAsync)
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
