import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { SelectBillPackingWarehouse } from "../../../create-import-warehouse/type-option-import/select-bill-packing-warehouse";

interface IProps {
}

export const OptionPack = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    return (
        <div className="w-full flex flex-col bg-gray-50 p-3">
            <span className='font-medium'>{t('reference')}</span>
            <div>
                <div className='flex flex-row space-x-1 items-center'>
                    <CheckBox label={t("bill_packing_warehouse")!}
                        size="xs"
                        disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        checked={detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST)} />
                    {detail.reference_type!.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST) &&
                        <SelectBillPackingWarehouse label={t('select_refrence_trasition')!}
                            disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                            ids={detail.packing_bill_list?.map(x => x.id!)}
                            selectType={detail.packing_bill_list && detail.packing_bill_list.length > 0 ? detail.packing_bill_list[0].reason_type : undefined}
                        />
                    }
                </div>
                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                    {detail.packing_bill_list?.filter(x => x.type_temp !== "other").map((item, index) =>
                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                            <span className='text-blue-400'>- {item.code}</span>
                            <button onClick={() => detail.packing_bill_list = detail.packing_bill_list?.filter(x => x.id != item.id)}>
                                {detail.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                            </button>
                        </div>
                    )}
                </div>
                <CheckBox label={t("other")!}
                    size="xs"
                    disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                    checked={detail.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER)} />
            </div>
        </div>
    );
})