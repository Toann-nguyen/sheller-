import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { INVENTORY_EXPORT_STATUS, REFERENCE_TYPE } from 'core-model';
import { useDetailExportContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { SelectBillPackingWarehouse } from 'src/modules/warehouse/components/export-warehouse/create-items/selection/select-bill-packing-warehouse';
import { SelectOrderPackingWarehouseContainer } from 'src/modules/warehouse/components/export-warehouse/create-items/selection/select-order-packing-warehouse';
import { SelectRequestPackingWarehouse } from 'src/modules/warehouse/components/export-warehouse/create-items/selection/select-request-packing-warehouse';
import { Colors } from 'web-assets';
import { IconBase, RadioGroupValue } from 'web-components';
interface IProps {
}


export const DetailExportPackingOption = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()
    let dataSelect: RadioGroupValue[] = [
        {
            value: REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING,
            label: t("request_packing")
        },
        {
            value: REFERENCE_TYPE.REFERENCE_TYPE_PACKING,
            label: t("bill_packing_warehouse")
        },
        {
            value: REFERENCE_TYPE.REFERENCE_TYPE_ORDER,
            label: t("order")
        }
    ]

    return (
        <div className='w-full space-y-1 py-2 px-4 bg-gray-50'>
            <div className='text-lmd font-medium'>{t("reference")}</div>

            {dataSelect.map((item, index) =>
                <div className='flex flex-col space-y-1' key={index}>
                    <button onClick={(e) => {
                        e.stopPropagation();
                    }}
                        className="w-full flex flex-row items-center space-x-2">
                        <div className='flex rounded-full'>
                            {Number(detail.reference_type) != item.value ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[800]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                        </div>
                        <div className='flex flex-row items-center space-x-3'>
                            <span className={Number(detail?.reference_type) == item.value ? "text-black text-md flex-none" : "text-gray-900 text-md flex-none"}>{item.label}</span>
                            {Number(detail?.reference_type) === item.value && detail?.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
                                <SelectRequestPackingWarehouse label={t('select_refrence_trasition')!}
                                    ids={detail.data_request_packing?.map(x => x.id!)}
                                    disabled
                                />
                            }
                            {Number(detail?.reference_type) === item.value && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
                                <SelectBillPackingWarehouse label={t('select_refrence_trasition')!}
                                    disabled
                                    ids={detail.data_packing_bill?.map(x => x?.id!)}
                                />
                            }
                            {Number(detail?.reference_type) === item.value && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
                                <SelectOrderPackingWarehouseContainer label={t('select_refrence_trasition')!}
                                    disabled
                                    orders={detail.orders_selected}
                                />
                            }
                        </div>
                    </button>
                    <div className='max-h-[200px] overflow-y-auto'>
                        {Number(detail?.reference_type) === item.value && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
                            detail.data_request_packing?.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item.code}</span>
                                    <button onClick={() => {
                                        detail.data_request_packing = detail.data_request_packing?.filter(x => x != item);
                                    }}>
                                        {detail.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        {Number(detail?.reference_type) === item.value && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
                            detail.data_packing_bill?.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item?.code}</span>
                                    <button onClick={() => {
                                        detail.data_packing_bill = detail.data_packing_bill?.filter(x => x != item);
                                    }}>
                                        {detail.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        {Number(detail?.reference_type) === item.value && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
                            detail.orders_selected.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item.code}</span>
                                    <button onClick={() => {
                                        detail.orders_selected = detail.orders_selected.filter(x => x != item);
                                    }}>
                                        {detail.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                    </div>
                </div>
            )}
        </div>
    )
})

