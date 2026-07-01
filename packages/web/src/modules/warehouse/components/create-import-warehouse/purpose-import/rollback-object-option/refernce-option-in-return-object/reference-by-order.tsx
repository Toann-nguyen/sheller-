import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Controller, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS, REFERENCE_EXCULDE, REFERENCE_RETURN_TYPE, RETURN_OBJ_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, OrderImportwahouseWidthSaleProduct, ProductImportExtends, ValidateSeleRefReturnTypeObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, WapperFocus } from "web-components";
import { SelectOrderWareHouse } from "../../../type-option-import/select-order-warehouse";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(ValidateSeleRefReturnTypeObject)

export const ReferenceByOrder = observer((props: Iprops) => {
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
    ]

    const onFilter = () => {
        if (data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER) {
            return {
                customer_id: data.customer_switch_type == "customer" ? data.return_by_customer_info?.id : undefined,
                lead_id: data.customer_switch_type == "lead" ? data.return_by_customer_info?.id : undefined,
                reference_exclude: REFERENCE_EXCULDE.REFERENCE_EXCULDE_IMPORT
            }
        }
        return undefined
    }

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
                                                disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                                                ids={data.order_list?.map(x => x.id!)}
                                                returnOptionType={data.return_object_type}
                                                onSelect={(item) => { onSelectOrderReference(item) }}
                                                filter={onFilter()}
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
                </div>
            )}
            {errors.reference_return_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.reference_return_type?.message)}</span>}

        </div>
    )
})