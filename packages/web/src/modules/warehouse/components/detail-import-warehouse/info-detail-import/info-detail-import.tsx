import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { InforBillDetailImport } from "./info-bill";
import { PurposeDetailImport } from "./purpose-detail-import/purpose-detail-import";
import { TypeOptionDetailImport } from "./type-option/type-option-detail-import";
interface IProps {
}



export const InforDetailImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    return (
        <div className="w-full pt-[10px] px-3 pb-3 border-b">
            <div className="w-full flex flex-row pb-2">
                <div className="w-4/12 flex-none">
                    <InforBillDetailImport />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <TypeOptionDetailImport />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <PurposeDetailImport />
                </div>
            </div>
            {detail.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST) &&
                detail.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        checked={detail.onlyWithRefPurchaseOrderBill}
                        disabled
                    />
                </div>
            }

            {detail.type === IMPORT_TYPE.TRANSITION &&
                detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST) &&
                detail.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        disabled
                        checked={detail.onlyWithRefPackingBill}
                    />
                </div>
            }

            {detail.type === IMPORT_TYPE.IMPORT_PACK &&
                detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST) &&
                detail.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        checked={detail.onlyWithRefPackingBill}
                        disabled
                    />
                </div>
            }

            <button className="flex flex-row items-center pt-3 space-x-1">
                <span>{t("upload_import_file")}</span>
                <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400 underline">{t('upload')}</span>
            </button>
        </div>
    );
})