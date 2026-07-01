import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { INVENTORY_IMPORT_STATUS, REFERENCE_RETURN_TYPE } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectOrderWareHouse } from "src/modules/warehouse/components/create-import-warehouse/type-option-import/select-order-warehouse";
import { SelectPackageWarehouse } from "src/modules/warehouse/components/create-import-warehouse/type-option-import/select-package-warehouse ";
import { SelectTrnasportCodeWarehouse } from "src/modules/warehouse/components/create-import-warehouse/type-option-import/select-transport-code-warehouse ";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface Iprops {
}

export const DetailImportReferenceOptions = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    const dataPlace = [
        {
            key: 1, label: t('by_order'),
            type: REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER
        },
        {
            key: 2, label: t('by_transport_code'),
            type: REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE
        },
        {
            key: 3, label: t('by_package'),
            type: REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE
        },
    ]

    return (
        <div className="w-full flex flex-col mt-4">
            <span className="text-black font-medium">{t("reference")}:</span>
            {dataPlace.map((item, index) =>
                <div key={index}>
                    <button
                        disabled={(detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) ? true : false}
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
                            {detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER && item.type === detail.reference_return_type &&
                                <SelectOrderWareHouse label={t('select_refrence_trasition')!}
                                    disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                    ids={detail.order_list?.map(x => x.id!)}
                                />
                            }
                            {detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE && item.type === detail.reference_return_type &&
                                <SelectTrnasportCodeWarehouse label={t('select_refrence_trasition')!}
                                    disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                    ids={detail.purchase_order_lists?.map(x => x.id!)}
                                />
                            }
                            {detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE && item.type === detail.reference_return_type &&
                                <SelectPackageWarehouse label={t('select_refrence_trasition')!}
                                    disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                    ids={detail.package_list?.map(x => x.id!)}
                                />
                            }
                        </div>
                    </button>
                    {item.type === detail.reference_return_type && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                        <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                            {detail.order_list?.map((item, index) =>
                                <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                    <span className='text-blue-400'>- {item.code}</span>
                                    <button onClick={() => detail.order_list = detail.order_list?.filter(x => x.id != item.id)}>
                                        {detail.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        </div>
                    }
                    {item.type === detail.reference_return_type && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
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
                    }
                    {item.type === detail.reference_return_type && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                        <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                            {detail.package_list?.map((item, index) =>
                                <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                    <span className='text-blue-400'>- {item.code}</span>
                                    <button onClick={() => detail.package_list = detail.package_list?.filter(x => x.id != item.id)}>
                                        {detail.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        </div>
                    }
                </div>
            )}

        </div>
    )
})