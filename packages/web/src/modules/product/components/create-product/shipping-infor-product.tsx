import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { useCreateProductContext } from "core-modules";
import { CreateProductInforShippingObject, UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { dataProductCharacteristic } from "web-common";
import { CheckBox, IconBase, WapperFocus } from "web-components";
import { SelectUnitsCreateProductContainer } from "../../containers/select-units-container";
import { CountingUnitsTable } from "../counting-units-table";

const resolver = classValidatorResolver(CreateProductInforShippingObject)

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const ShippingInforProduct = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateProductContext();
    const [show, setShow] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors },
        container,
    } = useForm<CreateProductInforShippingObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    useEffect(() => {
        reset(data);
    }, [data])

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        // return await check();
        return true;
    }, [check])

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

    let listCharacteristicActive = dataProductCharacteristic.slice(0, 10)

    let listCharacteristicHide = dataProductCharacteristic.slice(10, 23)

    const addUnit = (item) => {
        let newUnit = new UnitsCreateProduct();
        newUnit.counting_unit = item;
        data!.units = [...data?.units!, newUnit]
        data!.units[0]!.qty = 1;

        let itDefault = data.units.find(x => x.is_default == true);
        if (!itDefault) {
            data!.units[0]!.is_default = true;
        }
    }

    const onSelectDacTinh = (key) => {
        if (data?.characteristics?.includes(key)) {
            data!.characteristics = data!.characteristics.filter(x => x != key);
        } else {
            data!.characteristics = [...data?.characteristics || [], key]
        }

        return data?.characteristics;
    };

    const menus: MenuProps['items'] = [
        {
            key: 'default',
            label: t('set_default')
        },
        {
            key: 'delete',
            label: t('delete')
        },
    ];

    const onSelectType = (key, item) => {
        if (key == 'delete') {
            data.units = data.units?.filter(x => x !== item)
        } else {
            let itOldDefault = data.units?.findIndex(x => x.is_default == true);
            if (itOldDefault! > -1 && data?.units) {
                data.units[itOldDefault!].is_default = false;
            }
            let itNewDefault = data.units?.findIndex(x => x == item);
            if (itNewDefault! > -1 && data?.units) {
                data.units[itNewDefault!].is_default = true;
            }
        }
    }

    return (
        <div className="w-full px-3 py-[10px] flex flex-col space-y-3">
            <span className="text-md text-red-300">{t('unit_note')}</span>

            <div className="w-full flex flex-row items-center space-x-3">
                <div className="flex flex-none">
                    <span className="font-medium text-lmd text-gray-900">{t('list_product_unit')}:</span>
                </div>
                {data?.units?.map((itUnit, ind) =>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: menus.filter(x => itUnit.is_default ? x?.key !== 'default' : x),
                            selectable: true,
                            onClick: ({ key }) => {
                                onSelectType(key, itUnit)
                            },
                            style: {
                                borderRadius: 0,
                                padding: 0
                            }

                        }}
                    >
                        <button key={ind} className={classNames("flex items-center justify-center px-2 py-[2px] border border-green-500",
                            { 'bg-green-500': itUnit?.is_default }
                        )}>
                            <span className={classNames("text-lxs text-green-500", { 'text-white': itUnit?.is_default })}>{itUnit?.counting_unit?.name}</span>
                        </button>
                    </Dropdown>
                )}
                <div className="flex flex-row space-x-2 items-center">
                    <SelectUnitsCreateProductContainer
                        placeholder={t('add_unit') || ''}
                        onSelect={(value) => addUnit(value)}
                        excludeIds={data?.units?.map(x => x.counting_unit?.id!)}
                    />
                    {errors.units?.message && <span className='flex-none font-normal text-lsm text-red-300'>{t(errors.units?.message)}</span>}
                </div>
            </div>

            {data?.units?.length! > 0 &&
                <CountingUnitsTable units={data?.units} boxTemplate={true} is_service={data?.is_service} />
            }

            <span className="font-medium text-lmd text-gray-900">{t('characteristic')}</span>

            <WapperFocus className='flex flex-wrap' isFocus={errors.characteristics?.errorFocus}>
                <Controller
                    control={control}
                    name={"characteristics"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <>
                            {listCharacteristicActive.map(x =>
                                <div className="w-1/5 flex flex-row items-center space-x-1">
                                    <CheckBox primary
                                        size="xs"
                                        checked={!!value?.includes(x.id)}
                                        onChange={() => {
                                            let value = onSelectDacTinh(x.id)
                                            onChange(value)
                                        }}
                                    />
                                    <IconBase icon={x.icon} size={12} color={Colors.black} />
                                    <span className="text-md text-gray-900">{t(x.label)}</span>
                                </div>
                            )}
                            {show && listCharacteristicHide.map(x =>
                                <div className="w-1/5 flex flex-row items-center space-x-1">
                                    <CheckBox primary
                                        size="xs"
                                        checked={(value?.includes(x.id)) ? true : false}
                                        onChange={() => {
                                            let value = onSelectDacTinh(x.id)
                                            onChange(value)
                                        }}
                                    />
                                    <IconBase icon={x.icon} size={12} color={Colors.black} />
                                    <span className="text-md text-gray-900">{t(x.label)}</span>
                                </div>
                            )}
                        </>
                    }}
                />
            </WapperFocus>
            {/* {errors.characteristics?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.characteristics?.message)}</span>} */}

            <button className="flex flex-row items-center space-x-1 mt-2" onClick={() => setShow(!show)}>
                <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400">{show ? t('hidden_characteristic') : t('show_more_characteristic')}</span>
            </button>
        </div>
    );
})