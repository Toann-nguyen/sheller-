import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Controller, useForm } from 'core-common';
import { INVENTORY_EXPORT_STATUS, REFERENCE_SUBTAB, REFERENCE_TYPE, WAREHOUSE_PACKING_TYPE, WarehousePackingBillModel } from 'core-model';
import { useCreateExportWarehousesContext } from 'core-modules';
import { IQuantityExportCompound, ProductExportExtends, ValidateChoseReferencePacking, WarehouseExportPackingExtend, WarehouseResquestPackingExtend } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, RadioGroupValue } from 'web-components';
import { SelectBillPackingWarehouse } from '../selection/select-bill-packing-warehouse';
import { SelectOrderPackingWarehouseContainer } from '../selection/select-order-packing-warehouse';
import { SelectRequestPackingWarehouse } from '../selection/select-request-packing-warehouse';

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}
const resolver = classValidatorResolver(ValidateChoseReferencePacking)

export const ExportPackingOption = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateChoseReferencePacking>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onClear = useCallback(() => {
        return clearError()
    }, [clearError])

    const onCheck = useCallback(async () => {
        let check1 = await check();
        if (check1) {
            return true;
        } else {
            return false
        }
    }, [check]);

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck)
        }
        return () => {
            if (props.checkValidateCallBack) {
                props.checkValidateCallBack(async () => { return true })
            }
        }
    }, [props.checkValidateCallBack])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear()
        }
    }, [props.clearErrorCallBack])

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

    const onRemovePackingBill = (item) => {
        data.data_packing_bill = data.data_packing_bill?.filter(x => x.id != item.id)
    }
    const onRemoveReqPackingBill = (item) => {
        data.data_request_packing = data.data_request_packing?.filter(x => x.id != item.id)
    }


    const selectPackingBillWithORder = async (bills) => {
        bills.forEach(item => {
            if (data.data_packing_bill?.find(x => x.id == item.id)) {
                return
            } else {
                let newPackingBill = new WarehouseExportPackingExtend()
                newPackingBill.id = item.id
                newPackingBill.code = item.code
                newPackingBill.created_at = item.created_at
                newPackingBill.created_by = item.created_by
                newPackingBill.products = []
                item.order_info?.forEach((saleItem) => {
                    saleItem.sales_order_items?.map(obj => {
                        let newProduct = new ProductExportExtends()
                        newProduct.counting_units = obj?.counting_units
                        newProduct.qty_export = obj?.quantity.map(el => {
                            let newQtyItem = new IQuantityExportCompound()
                            newQtyItem.quantity = el.qty_ordered
                            newQtyItem.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                            return newQtyItem
                        })
                        newProduct.image_ids = obj?.image_ids
                        newProduct.id = obj?.product_id
                        newProduct.name = obj?.name
                        newProduct.sku = obj?.sku
                        newProduct.barcode = obj?.barcode
                        newPackingBill.products?.push(newProduct)
                    })

                })

                data.data_packing_bill = [...data.data_packing_bill || [], newPackingBill]
            }
        })
    }

    const selectPackingBillWithCombo = (bills) => {
        bills.forEach(item => {
            if (data.data_packing_bill?.find(x => x.id == item.id)) {
                return
            } else {
                let newPackingBill = new WarehouseExportPackingExtend()
                newPackingBill.id = item.id
                newPackingBill.code = item.code
                newPackingBill.created_at = item.created_at
                newPackingBill.created_by = item.created_by
                newPackingBill.products = item.groups_bundles?.map((obj) => {
                    let newProduct = new ProductExportExtends()
                    newProduct.counting_units = obj?.counting_units
                    newProduct.qty_export = obj?.quantity.map(el => {
                        let newQtyItem = new IQuantityExportCompound()
                        newQtyItem.quantity = el.qty
                        newQtyItem.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                        return newQtyItem
                    })
                    newProduct.image_ids = obj?.image_ids
                    newProduct.id = obj?.product_id
                    newProduct.name = obj?.name
                    newProduct.sku = obj?.sku
                    newProduct.barcode = obj?.barcode
                    return newProduct
                })
                data.data_packing_bill = [...data.data_packing_bill || [], newPackingBill]
            }
        })
    }

    const onSelectRequestPackingBill = (reqPackings) => {
        try {
            reqPackings.forEach(item => {
                if (data.data_request_packing?.find(x => x.id == item.id)) {
                    return
                } else {
                    let newDataReqPacking = new WarehouseResquestPackingExtend()
                    newDataReqPacking.id = item.id
                    newDataReqPacking.code = item.code
                    newDataReqPacking.created_at = item.created_at
                    newDataReqPacking.created_by = item.created_by
                    newDataReqPacking.products = item.items?.map((obj) => {
                        let newProduct = new ProductExportExtends()
                        newProduct.counting_units = obj?.counting_units
                        newProduct.qty_export = obj?.request_qty.map(el => {
                            let newQtyItem = new IQuantityExportCompound()
                            newQtyItem.quantity = el.qty
                            newQtyItem.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                            return newQtyItem
                        })
                        newProduct.image_ids = obj?.image_ids
                        newProduct.id = obj?.product_id
                        newProduct.name = obj?.name
                        newProduct.sku = obj?.sku
                        newProduct.barcode = obj?.barcode
                        return newProduct
                    })
                    data.data_request_packing = [...data.data_request_packing || [], newDataReqPacking]
                }
            })
        } catch (error) {
            console.log(error)
        }
    }
    const onSelectPackingBill = (packingBills: WarehousePackingBillModel[]) => {
        try {
            if (packingBills[0].reason_type == WAREHOUSE_PACKING_TYPE.ORDER) {
                selectPackingBillWithORder(packingBills)
                data.reference_subtab = REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER
            }
            if (packingBills[0].reason_type == WAREHOUSE_PACKING_TYPE.COMBO) {
                selectPackingBillWithCombo(packingBills)
                data.reference_subtab = REFERENCE_SUBTAB.PACKING_REASON_TYPE_COMBO
            }
            if (packingBills[0].reason_type == WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
                selectPackingBillWithCombo(packingBills)
                data.reference_subtab = REFERENCE_SUBTAB.PACKING_REASON_TYPE_NEW_PRODUCT
            }

        } catch (error) {
            console.log(error)
        }
    }

    const handleChangeTypeOption = () => {
        data.reference_subtab = undefined
        data.orders_selected = []
        data.data_request_packing = []
        data.data_packing_bill = []
    }

    return (
        <div className='w-full space-y-1 py-2 px-4 bg-gray-50'>
            <div className='text-lmd font-medium'>{t("reference")}</div>

            {dataSelect.map((item, index) =>
                <div className='flex flex-col space-y-1' key={index}>
                    <Controller
                        // errorFocus={2}
                        control={control}
                        name={"reference_type"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <button onClick={(e) => {
                                if (value && value[0] != item.value) {
                                    handleChangeTypeOption()
                                }
                                onChange([item.value])
                                e.stopPropagation();
                            }}
                                disabled={data.step != 1}
                                className="flex flex-row items-center space-x-2">
                                <div className='flex rounded-full'>
                                    {value && value[0] != item.value ?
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
                                    <span className={data.reference_type[0] === item.value ? "text-black text-md flex-none" : "text-gray-900 text-md flex-none"}>{item.label}</span>
                                    {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
                                        <SelectRequestPackingWarehouse label={t('select_refrence_trasition')!}
                                            ids={data.data_request_packing?.map(x => x.id!)}
                                            onSelect={onSelectRequestPackingBill}
                                            onRemove={onRemoveReqPackingBill}
                                            disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                                        />
                                    }
                                    {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
                                        <SelectBillPackingWarehouse label={t('select_refrence_trasition')!}
                                            ids={data.data_packing_bill?.map(x => x?.id!)}
                                            onSelect={onSelectPackingBill}
                                            disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                                            onRemove={onRemovePackingBill}
                                        />
                                    }
                                    {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
                                        <SelectOrderPackingWarehouseContainer label={t('select_refrence_trasition')!}
                                            orders={data.orders_selected}
                                            onSelect={(item) => { data.orders_selected = [...data.orders_selected, item] }}
                                            onRemove={(item) => { data.orders_selected = data.orders_selected.filter(x => x.id != item.id) }}
                                            disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                                        />
                                    }
                                </div>
                            </button>
                        }}
                    />
                    <div className='max-h-[200px] overflow-y-auto'>
                        {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
                            data.data_request_packing?.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item.code}</span>
                                    <button onClick={() => {
                                        data.data_request_packing = data.data_request_packing?.filter(x => x != item);
                                    }}>
                                        {data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
                            data.data_packing_bill?.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item?.code}</span>
                                    <button onClick={() => {
                                        data.data_packing_bill = data.data_packing_bill?.filter(x => x != item);
                                    }}>
                                        {data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        {data.reference_type[0] === item.value && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
                            data.orders_selected.map((item, index) =>
                                <div key={index} className='mx-4 space-x-1 flex flex-row items-center text-blue-400'>
                                    <span>-</span>
                                    <span className='text-blue-400'> {item.code}</span>
                                    <button onClick={() => {
                                        data.orders_selected = data.orders_selected.filter(x => x != item);
                                    }}>
                                        {data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                    </div>
                </div>
            )}
            {errors.reference_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.reference_type.message)}</span>}
        </div>
    )
})

