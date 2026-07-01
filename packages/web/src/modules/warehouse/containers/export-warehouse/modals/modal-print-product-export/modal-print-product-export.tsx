import { WarehosuePrintBillProvider } from "core-modules";
import { EXPORT_TYPE, EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { dataPrintSettingForExportTransition, dataPrintSettingForShippingPartner, dataPrintSettingVForCustomer, dataPrintSettingVForFixOther } from './data_print_setting';
import { PrintTemplateExportCustomer } from "./print-export-for-customer";
import { PrintTemplateExportFixOther } from "./print-export-for-fix-other";
import { PrintTemplateExportForPacking } from "./print-export-for-packing";
import { PrintTemplateExportShippingPartner } from "./print-export-for-shipping-partner";
import { PrintTemplateExportTransition } from "./print-export-for-transition";
interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
    data: any
}

export const ModalPrintProductExport = observer(({ isOpen, onCloseModal, data }: IProps) => {
    // const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const dataStep = {
        1: tCreate('create'),
        2: tCreate('bill_inprogress'),
        3: tCreate('complete')
    }
    const converTypeToText = () => {
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.CUSTOMER) {
            return t("export_for_customer")
        }
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.SHIPPING) {
            return t("export_for_shipping_partner")
        }
        if (data.type == EXPORT_TYPE.TRANSITION) {
            return t("warehouse_transition")
        }
        if (data.type == EXPORT_TYPE.PACKING) {
            return t("export_for_packing")
        }
        if (data.type == EXPORT_TYPE.FIX_OTHER) {
            return t("export_for_fix")
        }
        if (data.type == EXPORT_TYPE.OTHER) {
            return t("other")
        }
        return ""
    }

    const renderPrintBodyContent = () => {
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.CUSTOMER) {
            return <PrintTemplateExportCustomer />
        }
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.SHIPPING) {
            return <PrintTemplateExportShippingPartner />
        }
        if (data.type == EXPORT_TYPE.TRANSITION) {
            return <PrintTemplateExportTransition />
        }
        if (data.type == EXPORT_TYPE.PACKING) {
            return <PrintTemplateExportForPacking />
        }
        if ((data.type == EXPORT_TYPE.FIX_OTHER || data.type == EXPORT_TYPE.OTHER)) {
            return <PrintTemplateExportFixOther />
        }
        return ""
    }
    const renderSettingPrint = () => {
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.CUSTOMER) {
            return dataPrintSettingVForCustomer
        }
        if (data.type == EXPORT_TYPE.CUSTOMER && data.option_type == EXPORT_TYPE_OPTION.SHIPPING) {
            return dataPrintSettingForShippingPartner
        }
        if (data.type == EXPORT_TYPE.TRANSITION) {
            return dataPrintSettingForExportTransition
        }
        if (data.type == EXPORT_TYPE.PACKING) {
            return dataPrintSettingVForFixOther
        }
        if ((data.type == EXPORT_TYPE.FIX_OTHER || data.type == EXPORT_TYPE.OTHER)) {
            return dataPrintSettingVForFixOther
        }
        return undefined
    }


    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    totalPrice={data.TotalPayment}
                    code={data.code}
                    billName={tCreate("bill_export_warehouse") || ""}
                    showPrice={true}
                    purpose={converTypeToText()}
                    status={dataStep[data.step]}
                />}
                printBillContent={renderPrintBodyContent()}
                dataPrintSetting={renderSettingPrint()}
            />
        </WarehosuePrintBillProvider>
    );
})


