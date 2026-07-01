import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS, WAREHOUSE_PACKING_TYPE, WarehousePackingBillModel } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, PackageImportExtend, PackingWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { SelectBillPackingWarehouse } from "./select-bill-packing-warehouse";

interface IProps {
}

export const OptionImportPack = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const onRemoveItem = (item) => {
        data.packing_bill_list = data.packing_bill_list?.filter(x => x.id != item.id)
    }

    const onSelectItem = (bills: WarehousePackingBillModel[]) => {
        if (bills.length > 0) {
            data.packing_reason_type = bills[0].reason_type
        }
        bills.forEach(item => {
            if (data.packing_bill_list?.find(x => x.id == item.id)) {
                return
            } else {
                if (item.reason_type === WAREHOUSE_PACKING_TYPE.COMBO || item.reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
                    let newPacking = new PackingWarehouseModelExtend()
                    newPacking.products = []
                    newPacking.id = item.id
                    newPacking.code = item.code
                    newPacking.created_at = item.created_at
                    newPacking.created_by = item.created_by
                    newPacking.reason_type = item.reason_type
                    if (item.groups_bundles && item.groups_bundles.length > 0) {
                        newPacking.products = item.groups_bundles?.map((obj) => {
                            let p = new ProductImportExtends()
                            p.id = obj.product_id;
                            p.product_id = obj.product_id
                            p.name = obj.name;
                            p.sku = obj.sku;
                            p.barcode = obj.barcode;
                            p.image_ids = obj.image_ids;
                            p.counting_units = obj.counting_units
                            p.expected_quantity = obj.quantity.map(el => {
                                let newExpectQuanty = new IQuantityCompound()
                                newExpectQuanty.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                                newExpectQuanty.quantity = el.qty
                                return newExpectQuanty
                            })
                            return p
                        })
                    }

                    data.packing_bill_list = [...data.packing_bill_list || [], newPacking]
                }
                if (item.reason_type == WAREHOUSE_PACKING_TYPE.ORDER) {
                    let newPacking = new PackingWarehouseModelExtend()
                    newPacking.packages = []
                    newPacking.id = item.id
                    newPacking.code = item.code
                    newPacking.created_at = item.created_at
                    newPacking.reason_type = item.reason_type
                    if (item.packages && item.packages.length > 0) {
                        newPacking.packages = item.packages?.map((obj) => {
                            let p = Object.assign(new PackageImportExtend(), obj)
                            return p
                        })
                    }
                    data.packing_bill_list = [...data.packing_bill_list || [], newPacking]
                    console.log(data.packing_bill_list, "data")
                }

            }
        })
    }


    const onClearBill = () => {
        data.packing_bill_list = data.packing_bill_list?.filter(x => x.type_temp === "other");
    }
    return (
        <div className="w-full flex flex-col bg-gray-50 p-3">
            <span className='font-medium'>{t('reference')}</span>
            <div>
                <div className='flex flex-row space-x-1 items-center'>
                    <CheckBox label={t("bill_packing_warehouse")!}
                        size="xs"
                        disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        checked={data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST)}
                        onChange={() => {
                            if (data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST)) {
                                data.reference_type = data.reference_type.filter(x => x != IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST)
                                onClearBill();
                            } else
                                data.reference_type = [...data.reference_type || [], IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST]
                        }} />
                    {data.reference_type!.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST) &&
                        <SelectBillPackingWarehouse label={t('select_refrence_trasition')!}
                            disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                            ids={data.packing_bill_list?.map(x => x.id!)}
                            onSelect={onSelectItem}
                            onRemove={onRemoveItem}
                            selectType={data.packing_reason_type}
                        />
                    }
                </div>
                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                    {data.packing_bill_list?.filter(x => x.type_temp !== "other").map((item, index) =>
                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                            <span className='text-blue-400'>- {item.code}</span>
                            <button onClick={() => data.packing_bill_list = data.packing_bill_list?.filter(x => x.id != item.id)}>
                                {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                            </button>
                        </div>
                    )}
                </div>
                <CheckBox label={t("other")!}
                    size="xs"
                    disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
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