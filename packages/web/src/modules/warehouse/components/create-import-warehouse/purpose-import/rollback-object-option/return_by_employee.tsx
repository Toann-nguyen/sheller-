import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Controller, useForm } from "core-common";
import { ExportWarehouseModel, REFERENCE_RETURN_TYPE, REFERENCE_SUBTAB, TRANSFER_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { ExportWarehouseModelExtend, IQuantityCompound, PackageImportExtend, ProductImportExtends, ValidateSeleRefReturnTypeObject, ValidateSelectStaffObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, WapperFocus } from "web-components";
import { SelectUserWarehouseContainer } from "web-container";
import { SelectBillExporRollbacktWarehouse } from "../../type-option-import/select-bill-export-rollback-warehouse";

const resolver = classValidatorResolver(ValidateSelectStaffObject)
const resolverRefBill = classValidatorResolver(ValidateSeleRefReturnTypeObject)

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const ReturnByEmployee = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [ids, setIdds] = useState<number[]>([]);
    const { data } = useCreateImportWarehousesContext();

    const dataPlace = [
        {
            key: 1, label: t('bill_export_warehouse'),
            type: REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL
        }
    ]

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSelectStaffObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    let {
        control: controlRefBill,
        reset: resetRefBill,
        check: checkRefBill,
        clearError: cleareErrorRefBill,
        formState: { errors: errorRefBill }
    } = useForm<ValidateSeleRefReturnTypeObject>({
        defaultData: data,
        resolver: resolverRefBill,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })
    const onClear = useCallback(async () => {
        clearError();
        cleareErrorRefBill()
    }, [clearError, cleareErrorRefBill]);

    const onCheck = useCallback(async () => {
        let check1 = await check();
        let check2 = await checkRefBill()
        if (check1 && check2) {
            return true
        } else {
            return false
        }
    }, [check, checkRefBill]);

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck);
        }
        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [check, checkRefBill])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear();
        }
    }, [props.clearErrorCallBack])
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
        data.rollback_ref_export_list = data.rollback_ref_export_list?.filter(x => x.id != item.id)
    }

    const onSelectItem = async (items: ExportWarehouseModel[]) => {
        if (items.length > 0) {
            data.transfer_type = convertReferenceType(items[0].reference_subtab)
        }
        items.forEach(item => {
            if (data.rollback_ref_export_list?.find(x => x.id == item.id)) {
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
                        p.return_quantity_items = obj.real_qty_exported?.map(el => {
                            let exportedQuantity = new IQuantityCompound()
                            exportedQuantity.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                            exportedQuantity.quantity = el.qty;
                            return exportedQuantity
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
                    newExportBill.rollback_item_refund = JSON.parse(JSON.stringify(newExportBill))
                    data.rollback_ref_export_list = [...data.rollback_ref_export_list || [], newExportBill]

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
                    console.log(newExportBill, "bil")
                    newExportBill.rollback_item_refund = JSON.parse(JSON.stringify(newExportBill))
                    data.rollback_ref_export_list = [...data.rollback_ref_export_list || [], newExportBill]
                }
            }
        });
    }
    return (
        <div className="w-full">
            <WapperFocus className='h-full flex' isFocus={errors.return_by_user_info?.errorFocus}>
                <Controller
                    errorFocus={16}
                    control={control}
                    name={"return_by_user_info"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <SelectUserWarehouseContainer
                            label={t('employee') || ''}
                            placeholder={t('enter_search_warehouse_staff') || ''}
                            onSelect={(user) => {
                                onChange(user);
                                data.rollback_ref_export_list = []
                            }
                            }
                            value={value}
                            disabled={data?.step !== 1}
                            warehouseId={data.warehouse.id}
                        />
                    }}
                />
            </WapperFocus>
            {errors.return_by_user_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.return_by_user_info?.message)}</span>}


            {data.return_by_user_info &&
                <div className="w-full flex flex-col mt-4 space-y-1">
                    <span className="text-black font-medium">{t("reference")}:</span>
                    {dataPlace.map((item, index) =>
                        <div key={index}>
                            <WapperFocus className='h-full flex' isFocus={errorRefBill.reference_return_type?.errorFocus}>
                                <Controller
                                    errorFocus={12}
                                    control={controlRefBill}
                                    name={"reference_return_type"}
                                    render={({ field: { onChange, onBlur, value } }) => {
                                        return <button
                                            onClick={() => {
                                                onChange(item.type)
                                            }}
                                            disabled={(data?.step !== 1) ? true : false}
                                            className="flex items-center justify-start space-x-2" key={index}>
                                            {item.type !== value ?
                                                <Icon path={mdiRadioboxBlank}
                                                    size={"16px"} color={Colors.gray[800]}
                                                />
                                                :
                                                <Icon path={mdiRadioboxMarked}
                                                    size={"16px"} color={Colors.blue[600]}
                                                />
                                            }
                                            <span>{item.label}</span>
                                            <div className='flex flex-row space-x-1 items-center'>
                                                {data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && item.type === data.reference_return_type &&
                                                    <SelectBillExporRollbacktWarehouse label={t('select_refrence_trasition')!}
                                                        ids={data.rollback_ref_export_list?.map(x => x.id!)}
                                                        toWarehouseId={data.warehouse.id}
                                                        onSelect={onSelectItem}
                                                        selectType={convertType(data.transfer_type)}
                                                        onRemove={onRemoveItem}
                                                        shipByUserId={data.return_by_user_info?.id}
                                                    />
                                                }
                                            </div>

                                        </button>
                                    }}
                                />
                            </WapperFocus>

                            {item.type === data.reference_return_type && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                                    {data.rollback_ref_export_list?.filter(x => x.type_temp !== "other").map((item, index) =>
                                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                            <span className='text-blue-400'>- {item.code}</span>
                                            <button onClick={() => data.rollback_ref_export_list = data.rollback_ref_export_list?.filter(x => x.id != item.id)}>
                                                <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            }

                        </div>
                    )}
                    {errorRefBill.reference_return_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errorRefBill.reference_return_type?.message)}</span>}
                </div>
            }
        </div>

    )
})