import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS } from "core-model";
import { WarehosuePrintBillProvider, useCreatePackingRequirementsgWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PrintHeader, PrintModalComon } from "web-container";
import { ProductOfReqPackTable } from "./product-of-req-pack-table";


interface IProps {
    isOpen?: boolean;
    onCloseModal: (value: boolean) => void;
}

export const ModalPrintReqPacking = observer(({ isOpen, onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tReq] = useTranslation('packing_requirements');
    const { data } = useCreatePackingRequirementsgWarehousesContext()
    console.log("data req", data);

    const dataSettingView = [
        {
            title: "content",
            list: [
                {
                    title: "footer_page",
                    key: "is_display_footer"
                }
            ]
        },
        {
            title: "signature",
            list: [
                {
                    title: "accountant_signature",
                    key: "is_storekeeper"
                },
                {
                    title: "created_signature",
                    key: "is_export_warehouse_by"
                },
                {
                    title: "warehouse_signature",
                    key: "is_accountant"
                }
            ]
        }
    ]
    const purpose = () => {
        if (data.reason_type === 1) {
            return t("new_product")
        }
        return t("combo")
    }

    const getStatus = () => {
        let status = ""
        switch (data.status) {
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE:
                status = tReq("wait_approve")
                break;
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED:
                status = tReq("approved")
                break
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DISCUSSING:
                status = tReq("exchange")
                break
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_CANCELED:
                status = tReq("cancel")
                break
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_REFUSE:
                status = tReq("refuse")
                break
            case PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT:
                status = tReq("draft")
                break
        }
        return status
    }
    return (
        <WarehosuePrintBillProvider>
            <PrintModalComon
                openModal={isOpen}
                onCloseModal={onCloseModal}
                header={<PrintHeader
                    purpose={purpose()!}
                    code={data.code || ""}
                    billName={t("request_packing") || ""}
                    showPrice={false}
                    status={getStatus()!}
                />}
                printBillContent={<ProductOfReqPackTable />}
                dataPrintSetting={dataSettingView}
            />
        </WarehosuePrintBillProvider>
    );
}) 