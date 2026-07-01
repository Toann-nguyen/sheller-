import { REASON_EXPORT_TYPE } from "core-model";
import { WarehouseProductContext, WarehouseProductContextType } from "core-modules";
import { FormattedDataWarehouseHistory } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { BaseList2 } from "src/based/containers/base-list-2";


enum REASON_IMPORT_TYPE {
    REASON_TYPE_DEFAULT = 1, // Mục đích mặc đinh, kế hoạch...
    REASON_TYPE_TRANSFER_PRODUCT = 2, // Hàng luân chuyển
    REASON_TYPE_RETURN_PRODUCT = 3, // Hàng hoàn trả
    REASON_TYPE_PACKING = 4, //Hàng đóng gói
    REASON_TYPE_OTHER = 5, // Hàng khác
}

enum REF_OBJECT_TYPE {
    REF_OBJECT_TYPE_IMPORT_LIST = 1, // Nhập kho
    REF_OBJECT_TYPE_EXPORT_LIST = 2 // Xuất kho
}

export const TableWareHouseHistoryProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    const { id } = useParams()
    const { cacheStore } = useCoreStores();

    const data = useMemo(() => {
        return cacheStore.warehouses.find(item => item.id);
    }, [])


    return (
        <div className="w-full min-h-[140px] h-full">
            <BaseList2<FormattedDataWarehouseHistory, WarehouseProductContextType>
                renderItem={(item, index) => <ItemWarehouseHistory item={item} context={WarehouseProductContext} />}
                context={WarehouseProductContext}
                advanceHeader={<div></div>}
                renderTitle={<HeaderTableWarehouseHistoryProductDetail />}
                renderEmpty={<EmptyDataWarehouseProductDetail />}
            />
        </div>
    )
})

export const HeaderTableWarehouseHistoryProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    return (
        <div className="flex text-lmd font-medium bg-gray-50 text-gray-700">
            <div className="p-2.5 min-w-[369px] w-[25%]">{t('time')}</div>
            <div className="p-2.5 min-w-[210px] w-[30%]">{t('operation')}</div>
            <div className="p-2.5 min-w-[105px] w-[10%]">{t('unit')}</div>
            <div className="p-2.5 min-w-[105px] w-[10%]">{t('quantity_varies')}</div>
            <div className="p-2.5 min-w-[105px] w-[10%]">{t('the_remaining_amount')}</div>
            <div className="p-2.5 min-w-[160px] w-[15%]">{t('reference')}</div>
        </div>
    )
})

const EmptyDataWarehouseProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    return (
        <div className="flex items-center justify-center text-gray-500 h-[116px]">
            {t('no_warehouse_history_recorded')}
        </div>
    )
}
)


interface ItemWarehouseHistoryProps {
    item: FormattedDataWarehouseHistory;
    context: any;
}


const ItemWarehouseHistory = ({ item, context }: ItemWarehouseHistoryProps) => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    const { filter } = useContext(context) as WarehouseProductContextType;

    const convertObjectReasonByObjectType = (refObjectReason, refObjectType) => {
        let result = '';
        if (refObjectType === REF_OBJECT_TYPE.REF_OBJECT_TYPE_IMPORT_LIST) {
            switch (refObjectReason) {
                case REASON_IMPORT_TYPE.REASON_TYPE_DEFAULT:
                    result = t('default_purpose_plan');
                    break;
                case REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT:
                    result = t('transfer_product');
                    break;
                case REASON_IMPORT_TYPE.REASON_TYPE_RETURN_PRODUCT:
                    result = t('return_product');
                    break;
                case REASON_IMPORT_TYPE.REASON_TYPE_PACKING:
                    result = t('packing_product');
                    break;
                case REASON_IMPORT_TYPE.REASON_TYPE_OTHER:
                    result = t('other_product');
                    break;
                default:
                    break;
            }
        }
        if (refObjectType === REF_OBJECT_TYPE.REF_OBJECT_TYPE_EXPORT_LIST) {
            switch (refObjectReason) {
                case REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER:
                    result = t('exporting_goods_to_the_warehouse');
                    break;
                case REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER:
                    result = t('export_goods_to_deliver_to_customers');
                    break;
                case REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR:
                    result = t('deliver_goods_to_the_shipping_unit');
                    break;
                case REASON_EXPORT_TYPE.REASON_TYPE_PACKING:
                    result = t('export_goods_for_packaging');
                    break;
                case REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING:
                    result = t('export_goods_to_handle_errors/damages');
                    break;
                case REASON_EXPORT_TYPE.REASON_TYPE_OTHER:
                    result = t('export_goods_for_other_processing');
                    break;
                default:
                    break;
            }
        }
        return result;
    }

    const convertRefObjectType = (refObjectType) => {
        return refObjectType === REF_OBJECT_TYPE.REF_OBJECT_TYPE_IMPORT_LIST ? t('import_warehouse') : t('export_warehouse');
    }
    return (
        <div className="flex w-full text-lmd text-gray-700" key={item.id}>
            <div className="min-w-[369px] w-[25%] border-r p-2.5">{moment(item?.changed_at).format('DD/MM/YYYY')}</div>
            <div className="min-w-[210px] w-[30%] border-r p-2.5">{convertRefObjectType(item.ref_object_type)} - {convertObjectReasonByObjectType(item?.ref_object_reason_type, item?.ref_object_reason_type)}</div>
            <div className="w-[30%] flex flex-col">
                {
                    item?.unit?.map(item => (
                        <div className="flex w-full">
                            <div className="min-w-[105px] w-1/3 border-r p-2.5">{item?.counting_unit_name}</div>
                            <div className="min-w-[105px] w-1/3 border-r p-2.5 ">
                                {item?.qty_change}
                            </div>
                            <div className="min-w-[105px] w-1/3 border-r p-2.5">
                                {item?.remaining_qty}
                            </div>
                        </div>

                    ))
                }
            </div>

            {
                item?.ref_object_type === REF_OBJECT_TYPE.REF_OBJECT_TYPE_IMPORT_LIST &&
                <a href={`/warehouses/import/${item?.ref_object_id}`} target="_blank" className="min-w-[160px] w-[15%] border-r p-2.5">
                    {item?.ref_object_code}
                </a>
            }
            {
                item?.ref_object_type === REF_OBJECT_TYPE.REF_OBJECT_TYPE_EXPORT_LIST &&
                <a href={`/warehouses/export/${item?.ref_object_id}`} target="_blank" className="min-w-[160px] w-[15%] border-r p-2.5">
                    {item?.ref_object_code}
                </a>
            }
        </div>
    )
}

