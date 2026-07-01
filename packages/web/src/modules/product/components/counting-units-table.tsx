import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { useForm } from "core-common";
import { CreateProductItemUnitsObject, UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { IconBase, InputEditing } from "web-components";
import { SelectBoxTemplateContainer } from "../containers/dropdown-select-box-template";

interface IProps {
    units?: UnitsCreateProduct[];
    boxTemplate?: boolean;
    is_service?: number;
}

export const CountingUnitsTable = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'units_table' });
    return (
        <div className="flex flex-row">
            <div className="w-[170px] flex flex-col flex-none border-t border-l border-gray-100">
                <div className="w-full h-[56px] relative border-b border-gray-100">
                    <div className="w-[178px] h-[1px] bg-gray-200  origin-top-left rotate-[17.2deg]" />
                    <div className="h-[28px]">
                        <span className="font-medium text-lmd line-clamp-1 absolute right-[6px] top-[6px] text-gray-700">{t('unit')}</span>
                    </div>

                    <div className="h-[28px]">
                        <span className="font-medium text-lmd line-clamp-1 absolute bottom-[6px] left-[6px] text-gray-700">{t('convert_adj')}</span>
                    </div>

                </div>
                {props.units?.map((itUnit, index) =>
                    <div key={index} className="w-full h-[56px] flex items-center border-b border-gray-100">
                        <span className="font-medium text-lmd line-clamp-1 px-[6px]">1 {itUnit?.counting_unit?.name}</span>
                    </div>
                )}
            </div>
            <div className="flex flex-col border border-gray-100 overflow-x-auto">
                <div className="h-[56px] flex flex-row">
                    {props.units?.map((itUnit, index) =>
                        <div key={index} className="w-[122px] flex flex-row space-x-1 flex-none items-center justify-center border-r border-gray-100">
                            <IconBase icon="fourarrows-outline" size={16} color={Colors.gray[500]} />
                            <span className="font-medium text-lmd line-clamp-1 px-[6px] text-gray-700">{itUnit?.counting_unit?.name}</span>
                        </div>
                    )}
                    {(props.is_service !== 1) &&
                        <>
                            <div className="w-[122px] flex flex-col text-gray-700 flex-none items-center justify-center border-r border-gray-100">
                                <span className="font-medium text-lmd text-gray-700">{t('weight')}</span>
                                <span className="text-md text-gray-400">(gram)</span>
                            </div>
                            <div className={classNames("flex flex-col text-gray-700 border-gray-100", { ' border-r': props.boxTemplate })}>
                                <div className="h-full flex justify-center items-center border-b border-gray-100 py-1">
                                    <span className="font-medium text-lmd text-gray-700">{t('packing')} <span className="text-gray-400">{t('drc')}</span></span>
                                </div>
                                <div className="h-full flex flex-row">
                                    <div className="w-[122px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                        <span className="text-lmd text-gray-700">{t('long')}</span>
                                        <span className="text-lmd text-gray-300">{t('mm')}</span>
                                    </div>
                                    <div className="w-[122px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                        <span className="text-lmd text-gray-700">{t('width')}</span>
                                        <span className="text-lmd text-gray-300">{t('mm')}</span>
                                    </div>
                                    <div className="w-[122px] flex flex-col flex-none justify-center items-center">
                                        <span className="text-lmd text-gray-700">{t('height')}</span>
                                        <span className="text-lmd text-gray-300">{t('mm')}</span>
                                    </div>
                                </div>
                            </div>
                            {props.boxTemplate &&
                                <div className="w-[190px] flex flex-none justify-center items-center">
                                    <span className="font-medium text-lmd">{t('box_template')}</span>
                                </div>
                            }
                        </>
                    }
                </div>

                {props.units?.map((itUnitVertical, index1) =>
                    <ItemSettingUnitProduct key={index1} units={props.units}
                        itUnitVertical={itUnitVertical} index1={index1}
                        boxTemplate={props.boxTemplate}
                        is_service={props.is_service}
                    />
                )}
            </div>
        </div>
    );
})

interface IProps2 {
    units?: UnitsCreateProduct[];
    boxTemplate?: boolean;
    itUnitVertical: UnitsCreateProduct
    index1: number
    is_service?: number
}

const resolver = classValidatorResolver(CreateProductItemUnitsObject)

export const ItemSettingUnitProduct = observer(({ units, itUnitVertical, index1, boxTemplate, is_service }: IProps2) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'units_table' });

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateProductItemUnitsObject>({
        defaultData: itUnitVertical,
        resolver,
        validateOnBlur: false,
        onDataStatus: (validated: boolean) => {
            itUnitVertical!.isValidated = validated;
        }
    })

    useEffect(() => {
        if (itUnitVertical.isValidated) {
            clearError()
        }
        check()
    }, [itUnitVertical.isValidated])

    useEffect(() => {
        if (itUnitVertical?.qty && itUnitVertical?.weight && itUnitVertical?.long && itUnitVertical?.height && itUnitVertical?.width) {
            itUnitVertical!.isValidated = true;
        } else {
            itUnitVertical!.isValidated = false;
        }
    }, [itUnitVertical?.qty, itUnitVertical?.weight, itUnitVertical?.long, itUnitVertical?.height, itUnitVertical?.width])

    return (
        <div className="h-[56px] flex flex-row border-t border-gray-100">
            {units?.map((itUnitCell, index2) =>
                <ItemCountingUnitTable itUnitVertical={itUnitVertical} index1={index1} itUnitCell={itUnitCell} index2={index2} />
            )}
            {(is_service !== 1) &&
                <>
                    <div className="w-[122px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className="text-right"
                            onChange={(value) => itUnitVertical.weight = value}
                            value={itUnitVertical?.weight}
                        />
                    </div>
                    <div className="w-[122px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className="text-right"
                            onChange={(value) => itUnitVertical.long = value}
                            value={itUnitVertical?.long}
                        />
                    </div>
                    <div className="w-[122px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className="text-right"
                            onChange={(value) => itUnitVertical.width = value}
                            value={itUnitVertical?.width}
                        />
                    </div>
                    <div className={classNames("w-[123px] px-4 flex flex-col flex-none items-center justify-center",
                        { ' border-r border-gray-100': boxTemplate }
                    )}>
                        <InputEditing className="text-right"
                            onChange={(value) => itUnitVertical.height = value}
                            value={itUnitVertical?.height}
                        />
                    </div>
                    {boxTemplate &&
                        <div className="w-[190px] px-4 flex flex-col flex-none items-center justify-center">
                            <SelectBoxTemplateContainer placeholder={t('choice_template') || ''}
                                id={itUnitVertical.box_type_id}
                                onSelect={(item) => {
                                    itUnitVertical.box_type_id = item?.id;
                                    itUnitVertical.width = item.width;
                                    itUnitVertical.height = item.height;
                                    itUnitVertical.long = item.long;
                                }}
                                clearable
                                onClear={() => {
                                    itUnitVertical.box_type_id = undefined;
                                    itUnitVertical.width = undefined;
                                    itUnitVertical.height = undefined;
                                    itUnitVertical.long = undefined;
                                }}
                            />
                        </div>
                    }
                </>
            }
        </div>
    )
})


interface IProps3 {
    itUnitVertical: UnitsCreateProduct
    index1: number
    itUnitCell: UnitsCreateProduct;
    index2: number;
}

export const ItemCountingUnitTable = observer(({ itUnitVertical, index1, itUnitCell, index2 }: IProps3) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'units_table' });
    const refInputQty = useRef<any>();
    const [qty, setQty] = useState<any>();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateProductItemUnitsObject>({
        defaultData: itUnitCell,
        resolver,
        validateOnBlur: false,
        onDataStatus: (validated: boolean) => {
            itUnitCell!.isValidated = validated;
        }
    })

    const changQty = (value) => {
        itUnitCell!.qty = value;
        if (itUnitCell?.qty && !isNumeric(itUnitCell?.qty)) {
            itUnitCell!.qty = 0;
            setTimeout(() => {
                refInputQty.current?.clearInput();
            }, 200)
        } else {
            itUnitCell!.qty = Number(value);
        }
    }

    const runQtyRender = () => {
        if (itUnitCell?.qty && itUnitVertical?.qty) {
            let qtyRender = parseFloat((itUnitCell.qty / itUnitVertical.qty).toFixed(2));
            setQty(qtyRender);
        } else {
            setQty(undefined)
        }
    }

    useEffect(() => {
        runQtyRender()
    }, [itUnitCell?.qty, itUnitVertical?.qty])

    return (
        <div className={classNames("w-[122px] px-4 flex flex-none items-center justify-center border-r border-gray-100",
            { ' bg-gray-100': index2 <= index1 }
        )}>
            {(index2 > index1 && index1 == 0) &&
                <div className="flex flex-col">
                    <InputEditing className="h-full text-right" ref={refInputQty}
                        onChange={(value) => changQty(value)}
                        value={String(itUnitCell?.qty || '')}
                    />
                    {itUnitCell?.error_qty && <span className=' font-normal text-lsm text-red-300'>{t(itUnitCell?.error_qty)}</span>}
                </div>
            }
            {(index2 > index1 && index1 > 0) &&
                <span className="">{qty}</span>
            }
        </div>
    )
})