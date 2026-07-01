import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { REFERENCE_RETURN_TYPE } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectBillExporRollbacktWarehouse } from "src/modules/warehouse/components/create-import-warehouse/type-option-import/select-bill-export-rollback-warehouse";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectUserWarehouseContainer } from "web-container";

interface Iprops {
}

export const DetailImportReturnByEmployee = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();
    const dataPlace = [
        {
            key: 1, label: t('bill_export_warehouse'),
            type: REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL
        }
    ]

    return (
        <div className="w-full">
            <SelectUserWarehouseContainer
                label={t('employee') || ''}
                id={detail.return_by_user_id}
                disabled={detail?.step !== 1}
                value={detail.return_by_user_info}
            />
            {detail.return_by_user_id &&
                <div className="w-full flex flex-col mt-4">
                    <span className="text-black font-medium">{t("reference")}:</span>
                    {dataPlace.map((item, index) =>
                        <div key={index}>
                            <button
                                disabled={(detail?.step !== 1) ? true : false}
                                className="flex items-center justify-start space-x-2" key={index}>
                                {item.type !== detail.reference_return_type ?
                                    <Icon path={mdiRadioboxBlank}
                                        size={"12px"} color={Colors.gray[800]}
                                    />
                                    :
                                    <Icon path={mdiRadioboxMarked}
                                        size={"12px"} color={Colors.blue[600]}
                                    />
                                }
                                <span>{item.label}</span>
                                <div className='flex flex-row space-x-1 items-center'>
                                    {detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && item.type === detail.reference_return_type &&
                                        <SelectBillExporRollbacktWarehouse label={t('select_refrence_trasition')!}
                                            ids={detail.rollback_ref_export_list?.map(x => x.id!)}
                                            disabled
                                        />
                                    }
                                </div>

                            </button>


                            {item.type === detail.reference_return_type && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                                    {detail.rollback_ref_export_list?.filter(x => x.type_temp !== "other").map((item, index) =>
                                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                            <span className='text-blue-400'>- {item.code}</span>
                                            <button onClick={() => detail.rollback_ref_export_list = detail.rollback_ref_export_list?.filter(x => x.id != item.id)}>
                                                <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            }

                        </div>
                    )}
                </div>
            }
        </div>

    )
})