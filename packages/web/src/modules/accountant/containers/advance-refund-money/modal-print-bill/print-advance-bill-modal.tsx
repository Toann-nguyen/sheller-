import { AdvanceMoneyPrintBillProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PrintModalComon2 } from 'src/based/containers/modal-print-bill-common/base-print-bill2';
import { PrintHeader2 } from 'src/based/containers/modal-print-bill-common/print-header2';
import { currencyFormat } from '../../../../../../../core/src/based/common/util';
import { PrintAdvanceBillContent } from './print-advance-bill-content';
import { PrintAdvanceDetailContent } from './print-advance-detail-content';
import { dataPrintSettingAdvanceBill } from './print-view-setting-data';
interface IProps {
    isOpen?: boolean;
    onClose: (value: boolean) => void;
    data: any
}

export const PrintAdvanceBillModal = observer(({ isOpen, onClose, data }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    const [activeIndex, setActiveIndex] = useState(0);

    const dataTab = [
        {
            key: 0,
            label: "Tạm ứng",
        },
        {
            key: 1,
            label: "Tạm ứng chi tiết",
        },

    ]
    const renderPrintBodyContent = (type) => {
        if (type == 0) {
            return <PrintAdvanceBillContent />
        }
        if (type == 1) {
            return <PrintAdvanceDetailContent />
        }
        return <PrintAdvanceBillContent />
    }

    const renderSettingPrint = () => {
        return dataPrintSettingAdvanceBill;
    }



    const onShowPrice = () => {
        return true
    }

    return (
        <AdvanceMoneyPrintBillProvider>
            <PrintModalComon2
                label={t("print_advance_slip")!}
                openModal={isOpen}
                onCloseModal={onClose}
                header={<PrintHeader2
                    code={data?.code || ""}
                    showPrice={onShowPrice()}
                    totalPrice={currencyFormat(Math.round(data?.amount))}
                // status={data?.step && dataStep[data?.step]}
                />}
                printBillContent={renderPrintBodyContent(activeIndex)}
                dataPrintSetting={renderSettingPrint()}
                dataTab={dataTab}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
            />
        </AdvanceMoneyPrintBillProvider>
    );
});