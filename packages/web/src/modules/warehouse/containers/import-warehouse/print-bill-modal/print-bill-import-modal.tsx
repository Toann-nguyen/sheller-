import { WarehosuePrintBillProvider } from 'core-modules';
import { IMPORT_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { PrintModalComon } from 'src/based/containers/modal-print-bill-common/base-print-bill';
import { PrintHeader } from 'web-container';
import { currencyFormat } from '../../../../../../../core/src/based/common/util';
import { PrintImportPackagedGoodContent } from './print-import-packaged-content';
import { PrintImportPeriodicContent } from './print-import-periodict-content';
import { PrintImportRollbackContent } from './print-import-rollback-content';
import { PrintImportTransitionContent } from './print-import-transition-content';
import { dataPrintSettingImportPeriodic, dataPrintSettingImportTransfer } from './print-view-setting-data';

interface IProps {
    isOpen?: boolean;
    onClose: (value: boolean) => void;
    data: any
}

export const PrintImportModal = observer(({ isOpen, onClose, data }: IProps) => {
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const dataStep = {
        1: tCreate('create'),
        2: tCreate('bill_inprogress'),
        3: tCreate('complete')
    }

    const converTypeToText = (type) => {
        if (type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            return tCreate("periodical")
        }
        if (type == IMPORT_TYPE.TRANSITION) {
            return tCreate("transition")
        }
        if (type == IMPORT_TYPE.IMPORT_ROLLBACK) {
            return tCreate("import_rollback")
        }
        if (type == IMPORT_TYPE.IMPORT_PACK) {
            return tCreate("import_pack")
        }
        if (type == IMPORT_TYPE.OTHER) {
            return tCreate("import_other")
        }
        return ""
    }

    const renderPrintBodyContent = (type) => {
        if (type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            return <PrintImportPeriodicContent />
        }
        if (type == IMPORT_TYPE.TRANSITION) {
            return <PrintImportTransitionContent />
        }
        if (type == IMPORT_TYPE.IMPORT_ROLLBACK) {
            return <PrintImportRollbackContent />
        }
        if (type == IMPORT_TYPE.IMPORT_PACK) {
            return <PrintImportPackagedGoodContent />
        }
        if (type == IMPORT_TYPE.OTHER) {
            return tCreate("import_other")
        }
        return ""
    }

    const renderSettingPrint = () => {
        if (data.type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            return dataPrintSettingImportPeriodic
        }
        if (data.type == IMPORT_TYPE.TRANSITION) {
            return dataPrintSettingImportTransfer
        }
        if (data.type == IMPORT_TYPE.IMPORT_PACK) {
            return dataPrintSettingImportTransfer
        }
        if (data.type == IMPORT_TYPE.IMPORT_ROLLBACK) {
            return dataPrintSettingImportTransfer
        }
        if ((data.type == IMPORT_TYPE.OTHER)) {
        }
        return undefined
    }

    const onShowPrice = () => {
        if (data.type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            return true
        }
        if (data.type == IMPORT_TYPE.TRANSITION) {
        }
        if (data.type == IMPORT_TYPE.IMPORT_PACK) {
        }
        if (data.type == IMPORT_TYPE.IMPORT_ROLLBACK) {
        }
        if ((data.type == IMPORT_TYPE.OTHER)) {
        }
        return false
    }

    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onClose}
                header={<PrintHeader
                    code={data.code || ""}
                    billName={tCreate("bill_import_warehouse") || ""}
                    showPrice={onShowPrice()}
                    totalPrice={currencyFormat(Math.round(data.totalProductPayment))}
                    purpose={data.type && converTypeToText(data.type)}
                    status={data.step && dataStep[data.step]}
                />}
                printBillContent={renderPrintBodyContent(data.type)}
                dataPrintSetting={renderSettingPrint()}
            />
        </WarehosuePrintBillProvider>
    );
});