import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { SelectVendorsContainer } from "web-container";
import { SelectBillBookingWarehouseContainer } from "../../../create-import-warehouse/type-option-import/select-bill-booking-warehouse";

interface IProps {
}

export const OptionPeriodical = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()
 
    return (
        <div className="w-full flex flex-col bg-gray-50 p-3">
            <SelectVendorsContainer
                label={detail?.vendor ? (t('other_vendor') || '') : (t('more_vendor') || '')}
                item={detail.vendor}
                disabled={detail?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
            />

            <span className='font-medium'>{t('reference')}</span>
            <div>
                <div className='flex flex-row space-x-1 items-center'>
                    <CheckBox label={t("order_slip_reference")!}
                        size="xs"
                        disabled={detail?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        checked={detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST)} />
                    {detail.reference_type!.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST) &&
                        <SelectBillBookingWarehouseContainer label={t('select_refrence_trasition')!}
                            disabled={detail?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                            ids={detail.purchase_order_lists?.map(x => x.id!)}
                        />
                    }
                </div>
                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                    {detail.purchase_order_lists?.filter(x => x.type_temp !== "other").map((item, index) =>
                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                            <span className='text-blue-400'>- {item.code}</span>
                            <button onClick={() => detail.purchase_order_lists = detail.purchase_order_lists?.filter(x => x.id != item.id)}>
                                {detail.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                            </button>
                        </div>
                    )}
                </div>
                <CheckBox label={t("periodic")!}
                    size="xs"
                    disabled={detail?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                    checked={detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_RECURRING)} />
                <CheckBox label={t("other_suggestion")!}
                    size="xs"
                    disabled={detail?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                    checked={detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER)} />
            </div>
        </div>
    );
})