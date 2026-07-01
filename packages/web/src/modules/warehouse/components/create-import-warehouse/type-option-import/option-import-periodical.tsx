import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, OrderWarehouseModelExtend, ProductImportExtends, ValidateSelectVendorObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase, WapperFocus } from "web-components";
import { SelectVendorsContainer } from "web-container";
import { SelectBillBookingWarehouseContainer } from "./select-bill-booking-warehouse";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(ValidateSelectVendorObject)

export const OptionImportPeriodical = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSelectVendorObject>({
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

    // useEffect(() => {
    //     if (props.clearErrorCallBack) {
    //         onClear();
    //     }
    // }, [props.clearErrorCallBack])

    const onRemoveItem = (item) => {
        data.purchase_order_lists = data.purchase_order_lists.filter(x => x.id != item.id)
    }

    const onSelectItem = (items) => {
        items.forEach(item => {
            if (data.purchase_order_lists?.find(x => x.id == item.id)) {
                return
            } else {
                item.products = item.products.map((obj) => {
                    let p = Object.assign(new ProductImportExtends(), obj)
                    p.expected_quantity = obj.expected_qty?.map(el => {
                        let newExpectedQty = new IQuantityCompound();
                        newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                        newExpectedQty.quantity = el.qty;
                        newExpectedQty.value_total = el.value_total;
                        newExpectedQty.price = Number(el.price);
                        return newExpectedQty
                    })
                    p.primary_expected_qty = obj.expected_qty?.length
                    p.taxes = obj.tax
                    return p
                })
                let model = Object.assign(new OrderWarehouseModelExtend(), item)
                data.purchase_order_lists = [...data.purchase_order_lists || [], model];
            }
        });
    }

    const onClearBill = () => {
        data.purchase_order_lists = data.purchase_order_lists?.filter(x => x.type_temp === "other");
    }

    return (
        <div className="w-full flex flex-col bg-gray-50 p-3">
            <WapperFocus className='' isFocus={errors.vendor?.errorFocus}>
                <Controller
                    errorFocus={7}
                    control={control}
                    name={"vendor"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <SelectVendorsContainer
                            label={data?.vendor ? (t('other_vendor') || '') : (t('more_vendor') || '')}
                            placeholder={t('enter_search_vendor') || ''}
                            onSelect={(value) => {
                                onChange(value)
                            }}
                            item={value}
                            disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        />
                    }}
                />
            </WapperFocus>
            {errors.vendor?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.vendor?.message)}</span>}
            <span className='font-medium'>{t('reference')}</span>
            <div>
                <div className='flex flex-row space-x-1 items-center'>
                    <CheckBox label={t("order_slip_reference")!}
                        size="xs"
                        disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                        checked={data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST)}
                        onChange={() => {
                            if (data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST)) {
                                data.reference_type = data.reference_type.filter(x => x != IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST)
                                onClearBill()
                            } else
                                data.reference_type = [...data.reference_type || [], IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST]
                        }} />
                    {data.reference_type!.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST) &&
                        <SelectBillBookingWarehouseContainer label={t('select_refrence_trasition')!}
                            disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                            ids={data.purchase_order_lists?.map(x => x.id!)}
                            onSelect={onSelectItem}
                            onRemove={onRemoveItem}
                        />
                    }
                </div>
                <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                    {data.purchase_order_lists?.filter(x => x.type_temp !== "other").map((item, index) =>
                        <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                            <span className='text-blue-400'>- {item.code}</span>
                            <button onClick={() => data.purchase_order_lists = data.purchase_order_lists?.filter(x => x.id != item.id)}>
                                {data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                            </button>
                        </div>
                    )}
                </div>
                <CheckBox label={t("periodic")!}
                    size="xs"
                    disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
                    checked={data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_RECURRING)}
                    onChange={() => {
                        if (data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_RECURRING))
                            data.reference_type = data.reference_type.filter(x => x != IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_RECURRING)
                        else
                            data.reference_type = [...data.reference_type || [], IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_RECURRING]
                    }} />
                <CheckBox label={t("other_suggestion")!}
                    size="xs"
                    disabled={data?.step! != INVENTORY_IMPORT_STATUS.STATUS_NEW ? true : false}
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