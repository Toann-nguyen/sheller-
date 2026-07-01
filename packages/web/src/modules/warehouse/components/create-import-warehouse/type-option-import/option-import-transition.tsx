import { ExportWarehouseModel, IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS, REFERENCE_SUBTAB, TRANSFER_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { ExportWarehouseModelExtend, IQuantityCompound, PackageImportExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { SelectBillExportWarehouse } from "./select-bill-export-warehouse";

interface IProps {
}

export const OptionImportTransition = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const convertType = (type) => {
        switch (type) {
            case TRANSFER_TYPE.PRODUCT:
                return REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT;
            case TRANSFER_TYPE.PACKAGE:
                return REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE;
            default:
                return undefined;
        }
    }

    const convertReferenceType = (transferType) => {
        switch (transferType) {
            case REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT:
                return TRANSFER_TYPE.PRODUCT;
            case REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE:
                return TRANSFER_TYPE.PACKAGE;
            default:
                return undefined
        }
    }


    const onRemoveItem = (item) => {
        data.export_list = data.export_list?.filter(x => x.id != item.id)
    }

    const onSelectItem = async (items: ExportWarehouseModel[]) => {
        if (items.length > 0) {
            data.transfer_type = convertReferenceType(items[0].reference_subtab)
        }
        items.forEach(item => {
            if (data.export_list?.find(x => x.id == item.id)) {
                return
            } else {
                if (item.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                    let newExportBill = new ExportWarehouseModelExtend()
                    newExportBill.id = item.id
                    newExportBill.code = item.code
                    newExportBill.created_at = item.created_at
                    newExportBill.products = item.items!.map((obj) => {
                        let p = new ProductImportExtends()
                        p.expected_quantity = obj.real_qty_exported?.map(el => {
                            let newExpectedQty = new IQuantityCompound()
                            newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                            newExpectedQty.quantity = el.qty;
                            return newExpectedQty
                        });
                        p.counting_units = obj?.counting_units
                        p.barcode = obj.barcode
                        p.id = obj.product_id
                        p.image_ids = obj.image_ids
                        p.name = obj.name
                        p.product_id = obj.product_id
                        p.sku = obj.sku
                        return p
                    })
                    data.export_list = [...data.export_list || [], newExportBill]

                }
                if (item.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
                    let newExportBill = new ExportWarehouseModelExtend()
                    newExportBill.id = item.id
                    newExportBill.code = item.code
                    newExportBill.created_at = item.created_at
                    newExportBill.packages = item.items!.map((obj) => {
                        let newPackage = Object.assign(new PackageImportExtend(), obj.package_info)
                        newPackage.id = obj.package_id
                        newPackage.order_info = obj.order_info
                        newPackage.order_id = obj.order_id
                        return newPackage
                    })
                    data.export_list = [...data.export_list || [], newExportBill]

                }
            }
        });
    }

    const onClearBill = () => {
        data.export_list = data.export_list?.filter(x => x.type_temp === "other");
    }

    return (
        <div className="w-full flex flex-col bg-gray-50 p-3">
            <span className='font-medium'>{t('reference')}</span>
            <div>
                <div className='flex flex-row space-x-1 items-center'>
                    <CheckBox label={t("bill_export_warehouse")!}
                        disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        size="xs"
                        checked={data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST)}
                        onChange={() => {
                            if (data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST)) {
                                data.reference_type = data.reference_type.filter(x => x != IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST)
                                onClearBill();
                            } else
                                data.reference_type = [...data.reference_type || [], IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST]
                        }} />
                    {data.reference_type!.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST) &&
                        <SelectBillExportWarehouse label={t('select_refrence_trasition')!}
                            ids={data.export_list?.map(x => x.id!)}
                            onSelect={onSelectItem}
                            disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                            toWarehouseId={data.warehouse.id}
                            selectType={convertType(data.transfer_type)}
                            onRemove={onRemoveItem}
                        />
                    }
                </div>
                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                    {data.export_list?.filter(x => x.type_temp !== "other").map((item, index) =>
                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                            <span className='text-blue-400'>- {item.code}</span>
                            <button onClick={() => data.export_list = data.export_list?.filter(x => x.id != item.id)}>
                                {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                            </button>
                        </div>
                    )}
                </div>
                <CheckBox label={t("other")!}
                    disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                    size="xs"
                    checked={data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER)}
                    onChange={() => {
                        if (data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER))
                            data.reference_type = data.reference_type.filter(x => x != IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER)
                        else
                            data.reference_type = [...data.reference_type || [], IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_OTHER]
                    }} />
            </div>
        </div>
    );
})