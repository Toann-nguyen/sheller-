import { pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { PDfDownloadExpenseTemplate } from 'src/based/containers/print-template/pdf/download-expense-template';

interface Iprops {
    classNames: string
    label: string;
    onClick?: (e, callback) => void
}

export const ButotnDownloadExpensePdf = (({ classNames, label, onClick }: Iprops) => {
    const fileName = `expense_voucher_${moment().format("mm:hh DD/MM/YYYY")}.pdf`

    const callAsync = async (dataBill) => {
        try {
            const doc = <PDfDownloadExpenseTemplate data={dataBill} />;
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
