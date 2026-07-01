import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { Controller, currencyFormat, currencyFormatToInt, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseOrderProductsContextType, useCreateOrderWarehouseContext } from "core-modules";
import { CountingUnitModel, ICountingUnit, ORDER_WAREHOUSE_STATUS, ProductModel, ValidateItemProductOrderWarehouse, ValidateVendorOrderWarehouse } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useContext, useEffect, useMemo, useRef } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView, WapperFocus } from "web-components";
import { SelectTaxesContainer, SelectVendorsProductContainer } from "web-container";

interface IProps {
    index: number;
    item: ProductModel;
    context?: any;
}

const resolver = classValidatorResolver(ValidateVendorOrderWarehouse)

export const ItemCreateProduct = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const [tCreateWarehouse] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { removeProductItem } = useContext(context) as WarehouseOrderProductsContextType;
    const { data } = useCreateOrderWarehouseContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateVendorOrderWarehouse>({
        defaultData: item,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
            // item.isValidated = validated;
        }
    })

    let callbackArray: (() => Promise<boolean>)[] = []
    const setValidateUnitPrice = (callback) => {
        callbackArray.push(callback)
    }

    const handleCallbackResult = async () => {
        let promiseArray: any[] = []
        callbackArray.forEach(func => {
            promiseArray.push(func())
        })
        let check1 = await check()
        let check2 = await Promise.all(promiseArray)
        let subCheck2 = check2.every(el => el == true)
        if (check1 && subCheck2 && check2.length > 0 && item.unit.length > 0) {
            item!.isValidated = true

        } else {
            item!.isValidated = false
        }
    }

    useEffect(() => {
        clearError()
        if (data?.isCheckValidate) {
            handleCallbackResult()
        }
    }, [data?.isCheckValidate])

    let dataUnit: ICountingUnit[] = [];
    item.counting_units?.forEach((temp) => {
        if (!item?.unit?.find(x => x.counting_unit?.id === temp.id)) {
            dataUnit.push(temp)
        }
    })

    const addUnitComboToProduct = (object: ProductModel, value: IValueCountingUnit) => {
        let newExpectedQty = new CountingUnitModel();
        newExpectedQty.expected_qty = Number(value.quantity)
        newExpectedQty.import_price = Number(value.price)
        newExpectedQty.counting_unit = value.counting_unit;
        object.unit = [...object.unit, newExpectedQty]
    }

    return (
        <div
            className={classNames('w-full flex flex-row group2 pl-3')}
        >
            <div className="w-full relative flex flex-col pr-3 py-2 border-b border-gray-100">
                <div className="w-full flex flex-row space-x-6">
                    <div className="w-5/12">
                        <div className="flex flex-col">
                            <div className="flex flex-row space-x-[6px] items-start">
                                {item?.image_ids && item?.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                    :
                                    <img className="w-16 h-9 border"
                                        src="/images/logo.png"
                                    />
                                }
                                <div className="flex flex-col flex-1 text-left">
                                    <span className="text-lmd font-medium text-black mb-1">{item?.name}</span>
                                    <span className="text-lxs">SKU: {item?.sku}</span>
                                    <span className="text-lxs">{item?.purchase_code}</span>
                                </div>
                                <Barcode value={item.barcode || item.sku || ""} displayValue={true} fontSize={10} background="transparent" width={1} height={38} margin={0} />
                            </div>
                            {data?.status! < INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                                <button className="max-w-max" onClick={() => removeProductItem(item)}>
                                    <span className="text-lxs text-red-300 mt-3">{t('delete_product')}</span>
                                </button>
                            }
                        </div>
                    </div>
                    <div className="w-2/12">
                        <span className="text-xs text-gray-500">{t("vendor")}</span>
                        <WapperFocus className='flex flex-col' isFocus={errors.vendors?.errorFocus}>
                            <Controller
                                errorFocus={6}
                                control={control}
                                name={"vendors"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <SelectVendorsProductContainer
                                        label={t('enter_search_vendor') || ''}
                                        placeholder={t('enter_search_vendor') || ''}
                                        onSelect={onChange}
                                        item={value}
                                        disabled={data?.status! < INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? false : true}
                                    />
                                }}
                            />
                            {errors.vendors?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.vendors?.message)}</span>}
                        </WapperFocus>
                    </div>
                    <div className="w-5/12">
                        <div className="flex flex-row justify-end pr-6 text-left space-x-1">
                            <span className="text-xs w-[180px] text-gray-500">{t("quantity")}</span>
                            <span className="text-xs w-[180px] text-right text-gray-500">{t("price")}</span>
                            <span className="text-xs w-[180px] text-right text-gray-500">{t("total_price")}</span>
                        </div>
                        <div className="flex flex-col space-y-1 w-full">
                            {item?.unit.map((itemUnit, i) => <ItemUnit key={i} itemUnit={itemUnit} item={item} checkValidateCallBack={setValidateUnitPrice} />)}
                        </div>
                        {item.unit.length == 0 && <span className=' font-normal text-lsm text-red-300'>{tCreateWarehouse("error_unit_compound")}</span>}
                        {dataUnit.length > 0 &&
                            <div className="group2-hover:visible group2-focus-within:visible invisible py-2">
                                <DropdownAddUnit data={dataUnit}
                                    onSelect={(value) => addUnitComboToProduct(item, value)}
                                    showPrice
                                />
                                <div className="w-[500px]" />
                            </div>
                        }
                    </div>
                </div>
                <div className="w-full">
                    {item?.taxes?.map((itemTax, index) =>
                        <div key={index} className="w-full flex flex-row items-center justify-end">
                            <div className="flex flex-row space-x-2">
                                <span>{t('gst')}</span>
                                <div className="w-[180px]">
                                    {itemTax?.name} ({itemTax.rate}%)
                                </div>
                            </div>
                            <div className="w-[130px] flex flex-row justify-end">
                                <div className="w-full group2 flex flex-row justify-end items-center space-x-1">
                                    <span className="line-clamp-1 truncate">{currencyFormat(itemTax?.rate! * Math.round(item?.total_unit / 100))}</span>
                                    {data.status != ORDER_WAREHOUSE_STATUS.STATUS_FINISHED ? <button className="group2-hover:visible group2-focus-within:visible invisible "
                                        onClick={() => item!.taxes = item?.taxes.filter(x => x !== itemTax)}>
                                        <IconBase icon="delete-outline" size={16} />
                                    </button> : <div className="w-6"></div>}
                                </div>
                            </div>
                        </div>

                    )}
                    {data?.status! < INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                        <div className="w-full flex flex-row items-end justify-end space-x-4 mt-2">
                            <div className="flex flex-row space-x-2">
                                <span>{t('gst')}</span>
                                <div className="w-[180px]">
                                    <SelectTaxesContainer
                                        placeholder={t('enter_search_tax') || ''}
                                        label={t('tax_label') || ''}
                                        onSelect={(value) => item.taxes = [...item.taxes, value]}
                                        excludeIds={item?.taxes?.map(x => x.id!)}
                                    />
                                </div>
                            </div>
                            <div className="w-[130px] flex justify-end">
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
})

const resolver2 = classValidatorResolver(ValidateItemProductOrderWarehouse)

interface Iprops {
    itemUnit: CountingUnitModel,
    item: ProductModel,
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

const ItemUnit = observer(({ itemUnit, item, checkValidateCallBack }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateOrderWarehouseContext();
    const refInputQty = useRef<any>();
    const refInputPrice = useRef<any>();
    const changQty = (value) => {
        itemUnit!.expected_qty = value;
        if (itemUnit?.expected_qty && !isNumeric(itemUnit?.expected_qty)) {
            itemUnit!.expected_qty = 0;
            setTimeout(() => {
                refInputQty.current?.clearInput();
            }, 200)
        } else {
            itemUnit!.expected_qty = Number(value);
        }
        return itemUnit?.expected_qty;

    }
    const changPrice = (value) => {
        itemUnit!.import_price = value;
        if (itemUnit?.import_price && !currencyFormat(itemUnit?.import_price)) {
            itemUnit!.import_price = 0;
            setTimeout(() => {
                refInputPrice.current?.clearInput();
            }, 200)
        } else {
            itemUnit!.import_price = itemUnit!.import_price = currencyFormatToInt(value);
        }
        return itemUnit?.import_price;
    }

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateItemProductOrderWarehouse>({
        defaultData: itemUnit,
        resolver: resolver2,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const deleteUnitComboFromProduct = (object: ProductModel, element: CountingUnitModel) => {
        object.unit = object.unit.filter(el => el != element)
    }

    const onCheckUnitprive = useCallback(async () => {
        let check1 = await check()
        if (check1) {
            return true
        } else {
            return false
        }
    }, [check]);

    useMemo(async () => {
        if (checkValidateCallBack) {
            checkValidateCallBack(onCheckUnitprive);
        }
    }, [check, checkValidateCallBack])
    return (
        <div className="flex flex-row w-full justify-end space-x-1">
            <div className="w-[180px] flex flex-col">
                <div className="flex flex-row space-x-1 items-center">
                    {data?.status! < INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                        <WapperFocus className='flex flex-col' isFocus={errors.expected_qty?.errorFocus}>
                            <Controller
                                errorFocus={8}
                                control={control}
                                name={"expected_qty"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <input
                                        ref={refInputQty}
                                        // placeholder={t('enter_qty') || ''}
                                        onChange={(e) => {
                                            let qty = changQty(e.target.value);
                                            onChange(qty);
                                        }}
                                        value={String(value || "")}
                                        className={classNames("w-10 text-center focus:outline-none bg-transparent border-b focus:ring-2 focus:ring-transparent hover:none ", { "border-red-300": errors.expected_qty?.message })}
                                    />
                                }}
                            />
                        </WapperFocus>
                        :
                        <span className="line-clamp-1 truncate text-md text-black">{itemUnit?.expected_qty}</span>
                    }
                    <span className="text-md text-black">{itemUnit?.counting_unit?.name}</span>
                </div>
                {errors.expected_qty?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.expected_qty?.message)}</span>}
            </div>
            <div className="w-[180px] flex flex-col items-end">
                <div className="flex flex-col justify-end">
                    {data?.status! < INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                        <WapperFocus className='flex flex-col' isFocus={errors.import_price?.errorFocus}>
                            <Controller
                                errorFocus={9}
                                control={control}
                                name={"import_price"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <input
                                        ref={refInputPrice}
                                        placeholder={t('enter_price') || ''}
                                        onChange={(e) => {
                                            let price = changPrice(e.target.value);
                                            onChange(price);
                                        }}
                                        value={String(value) !== "0" ? currencyFormat(value) : ""}
                                        className={classNames("w-24 text-right focus:outline-none bg-transparent border-b focus:ring-2 focus:ring-transparent hover:none ", { "border-red-300": errors.import_price?.message })}
                                    />
                                }}
                            />
                            {errors.import_price?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.import_price?.message)}</span>}
                        </WapperFocus>
                        :
                        <span className="line-clamp-1 truncate text-md text-black">{currencyFormat(itemUnit?.import_price)}</span>
                    }
                </div>
            </div>
            <div className="w-[180px] flex flex-col items-end">
                <div className="w-full flex justify-end">
                    {(itemUnit?.import_price && itemUnit?.expected_qty) &&
                        <span className="line-clamp-1 truncate text-md text-black">{currencyFormat(itemUnit?.total_amount)}</span>
                    }
                </div>
            </div>
            {data.status != ORDER_WAREHOUSE_STATUS.STATUS_FINISHED ? <button className="group2-hover:visible group2-hover:text-gray-60 group2-focus-within:visible invisible w-6 flex flex-col items-start"
                onClick={() => deleteUnitComboFromProduct(item, itemUnit)}>
                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
            </button> : <div className="w-6"></div>}
        </div>
    );
})