import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Controller, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS, IngredientProductModel, REFERENCE_RETURN_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, OrderImportwahouseWidthSaleProduct, PackageWarehouseModelExtend, ProductImportExtends, ValidateSeleRefReturnTypeObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, WapperFocus } from "web-components";
import { SelectOrderWareHouse } from "../../../type-option-import/select-order-warehouse";
import { SelectPackageWarehouse } from "../../../type-option-import/select-package-warehouse ";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(ValidateSeleRefReturnTypeObject)

export const ReferenceOptions = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSeleRefReturnTypeObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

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
            props.checkValidateCallBack(onCheck);
        }
        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [check])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear();
        }
    }, [props.clearErrorCallBack])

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

    const onSelectOrderReference = (item: OrderImportwahouseWidthSaleProduct) => {
        if (data.order_list?.find(x => x.id == item.id)) {
            data.order_list = data.order_list?.filter(x => x.id != item.id)
        } else {
            if (item.sales_order_items && item.sales_order_items?.length > 0) {
                item.products = item.sales_order_items.map((obj) => {
                    let newProduct = new ProductImportExtends()
                    newProduct.id = obj.product_id;
                    newProduct.product_id = obj.product_id;
                    newProduct.name = obj.name;
                    newProduct.barcode = obj.barcode;
                    newProduct.sku = obj.sku;
                    newProduct.image_ids = obj.image_ids;
                    newProduct.counting_units = obj.counting_units;
                    newProduct.expected_quantity = []
                    newProduct.return_quantity_items = []
                    if (obj.quantity && obj.quantity.length > 0) {
                        newProduct.expected_quantity = obj.quantity.map((el) => {
                            let newExpectedQty = new IQuantityCompound()
                            newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                            newExpectedQty.quantity = el.qty_ordered;
                            return newExpectedQty
                        })
                        newProduct.return_quantity_items = obj.quantity.map((el) => {
                            let newExpectedQty = new IQuantityCompound()
                            newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                            newExpectedQty.quantity = el.qty_ordered;
                            return newExpectedQty
                        })
                    }
                    return newProduct
                })
                item.rollback_item_refund = JSON.parse(JSON.stringify(item))
            }
            data.order_list = [...data.order_list || [], item]
        }
    }

    const onSelectPackageReference = (pTransport: PackageWarehouseModelExtend[]) => {
        pTransport.forEach(item => {
            if (data.package_list?.find(x => x.package_id == item.package_id)) return
            let newPackage = new PackageWarehouseModelExtend()
            newPackage.id = item.package_id
            newPackage.package_id = item.package_id
            newPackage.transport_id = item.id
            newPackage.package_code = item.package_code
            newPackage.order_info = item.order_info
            newPackage.transport_code = item.transport_code
            newPackage.shipping_address = item.shipping_address
            newPackage.products = item.products.map((obj) => {
                let newProduct = new ProductImportExtends() as ProductImportExtends & IngredientProductModel
                newProduct.id = obj.product_id;
                newProduct.product_id = obj.product_id;
                newProduct.name = obj.product_name;
                newProduct.barcode = obj.product_barcode;
                newProduct.sku = obj.product_sku;
                newProduct.image_ids = obj.product_image_ids;
                newProduct.counting_units = obj.counting_units;
                newProduct.expected_quantity = []
                newProduct.return_quantity_items = []
                if (obj.real_qty && obj.real_qty.length > 0) {
                    newProduct.expected_quantity = obj.real_qty.map((el) => {
                        let newExpectedQty = new IQuantityCompound()
                        newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                        newExpectedQty.quantity = el.qty;
                        return newExpectedQty
                    })
                    newProduct.return_quantity_items = obj.real_qty.map((el) => {
                        let newExpectedQty = new IQuantityCompound()
                        newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                        newExpectedQty.quantity = el.qty;
                        return newExpectedQty
                    })
                }
                return newProduct
            })
            newPackage.rollback_item_refund = JSON.parse(JSON.stringify(newPackage))
            data.package_list = [...data.package_list || [], newPackage]
        })
    }

    const onSelectTransportReference = (pTransport: PackageWarehouseModelExtend[]) => {
        pTransport.forEach(item => {
            if (data.tramsport_code_list?.find(x => x.package_id == item.package_id)) return
            let newPackage = new PackageWarehouseModelExtend()
            newPackage.id = item.id
            newPackage.transport_id = item.id
            newPackage.package_id = item.package_id
            newPackage.package_code = item.package_code
            newPackage.order_info = item.order_info
            newPackage.transport_code = item.transport_code
            newPackage.shipping_address = item.shipping_address
            newPackage.products = item.products.map((obj) => {
                let newProduct = new ProductImportExtends() as ProductImportExtends & IngredientProductModel
                newProduct.id = obj.product_id;
                newProduct.product_id = obj.product_id;
                newProduct.name = obj.product_name;
                newProduct.barcode = obj.product_barcode;
                newProduct.sku = obj.product_sku;
                newProduct.image_ids = obj.product_image_ids;
                newProduct.counting_units = obj.counting_units;
                newProduct.expected_quantity = []
                newProduct.return_quantity_items = []
                if (obj.real_qty && obj.real_qty.length > 0) {
                    newProduct.expected_quantity = obj.real_qty.map((el) => {
                        let newExpectedQty = new IQuantityCompound()
                        newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                        newExpectedQty.quantity = el.qty;
                        return newExpectedQty
                    })
                    newProduct.return_quantity_items = obj.real_qty.map((el) => {
                        let newExpectedQty = new IQuantityCompound()
                        newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                        newExpectedQty.quantity = el.qty;
                        return newExpectedQty
                    })
                }
                return newProduct
            })
            newPackage.rollback_item_refund = JSON.parse(JSON.stringify(newPackage))
            data.tramsport_code_list = [...data.tramsport_code_list || [], newPackage]
        })
    }



    return (
        <div className="w-full flex flex-col mt-4">
            <span className="text-black font-medium">{t("reference")}:</span>
            {dataPlace.map((item, index) =>
                <div key={index}>
                    <WapperFocus className='h-full flex' isFocus={errors.reference_return_type?.errorFocus}>
                        <Controller
                            errorFocus={10}
                            control={control}
                            name={"reference_return_type"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <button
                                    onClick={() => {
                                        if (item.type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER) {
                                            window.alert("Tính năng này đang phát triển")
                                        }
                                        onChange(item.type)
                                    }}
                                    disabled={(data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) ? true : false}
                                    className="flex items-center justify-start space-x-2 space-y-1" key={index}>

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
                                        {data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER && item.type === data.reference_return_type &&
                                            <SelectOrderWareHouse label={t('select_refrence_trasition')!}
                                                // disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                                disabled={true}
                                                ids={data.order_list?.map(x => x.id!)}
                                                onSelect={(item) => { onSelectOrderReference(item) }}
                                                filter={{
                                                    // ship_vendor_code: data.return_by_shipping_vendor_info?.business_code
                                                }}
                                            />
                                        }
                                        {data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE && item.type === data.reference_return_type &&
                                            <SelectPackageWarehouse label={t('select_refrence_trasition')!}
                                                disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                                ids={data.tramsport_code_list?.map(x => x.id!)}
                                                onSelect={(item) => onSelectTransportReference(item)}
                                            />
                                        }
                                        {data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE && item.type === data.reference_return_type &&
                                            <SelectPackageWarehouse label={t('select_refrence_trasition')!}
                                                disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                                ids={data.package_list?.map(x => x.id!)}
                                                onSelect={(item) => onSelectPackageReference(item)}
                                            />
                                        }
                                    </div>
                                </button>
                            }}
                        />
                    </WapperFocus>


                    {item.type === data.reference_return_type && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                        <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                            {data.order_list?.map((item, index) =>
                                <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                    <span className='text-blue-400'>- {item.code}</span>
                                    <button onClick={() => data.order_list = data.order_list?.filter(x => x.id != item.id)}>
                                        {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        </div>
                    }
                    {item.type === data.reference_return_type && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
                        <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                            {data.tramsport_code_list?.map((item, index) =>
                                <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                    <span className='text-blue-400'>- {item.transport_code}</span>
                                    <button onClick={() => data.tramsport_code_list = data.tramsport_code_list?.filter(x => x.id != item.id)}>
                                        {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        </div>
                    }
                    {item.type === data.reference_return_type && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                        <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                            {data.package_list?.map((item, index) =>
                                <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                    <span className='text-blue-400'>- {item.package_code}</span>
                                    <button onClick={() => data.package_list = data.package_list?.filter(x => x.id != item.id)}>
                                        {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                    </button>
                                </div>
                            )}
                        </div>
                    }
                </div>
            )}
            {errors.reference_return_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.reference_return_type?.message)}</span>}
        </div>
    )
})