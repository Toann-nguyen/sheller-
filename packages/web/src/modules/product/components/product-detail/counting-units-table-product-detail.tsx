import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { useForm } from "core-common";
import { useProductDetailContext } from "core-modules";
import { CreateProductItemUnitsObject, UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { isNumeric } from "web-common";
import { InputEditing } from "web-components";
import { ModalConfirmationProductDetail } from "./modal-confirmation.tsx/modal-confirmation-product-detail";

interface IProps {
    units?: UnitsCreateProduct[];
    boxTemplate?: boolean;
    is_service?: number;
}

export const CountingUnitsTableProductDetail = observer((props: IProps) => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-row">
            <div className="w-[190px] flex flex-col flex-none border-t border-l border-gray-100">
                <div className="w-full h-[56px] relative border-b border-gray-100">
                    <div className="w-[197px] h-[1px] bg-gray-200  origin-top-left rotate-[16deg]" />
                    <div className="h-[28px]">
                        <span className="font-medium text-lmd line-clamp-1 absolute right-[12px] top-[6px] text-gray-700">{t('unit')}</span>
                    </div>
                    <div className="h-[28px]">
                        <span className="font-medium text-lmd line-clamp-1 absolute bottom-[6px] left-[12px] text-gray-700">{t('convert_adj')}</span>
                    </div>

                </div>
                {props.units?.map((itUnit, index) =>
                    <div key={index} className="w-full h-[56px] flex items-center border-b border-gray-100">
                        <span className="font-medium text-lmd line-clamp-1 px-[12px]">1 {itUnit?.counting_unit?.name}</span>
                    </div>
                )}
            </div>
            <div className="flex flex-col border border-gray-100 overflow-x-auto">
                <div className="h-[56px] flex flex-row">
                    {props.units?.map((itUnit, index) =>
                        <div key={index} className="w-[132px] flex flex-row space-x-1 flex-none items-center justify-center border-r border-gray-100">
                            <span className="font-medium text-lmd line-clamp-1 px-[12px] text-gray-700">{itUnit?.counting_unit?.name}</span>
                        </div>
                    )}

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
    const { t } = useTranslation('product', { keyPrefix: 'detail' });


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
                <ItemCountingUnitTable units={units} itUnitVertical={itUnitVertical} index1={index1} itUnitCell={itUnitCell} index2={index2} />
            )}
        </div>
    )
})


interface IProps3 {
    units: UnitsCreateProduct[];
    itUnitVertical: UnitsCreateProduct
    index1: number
    itUnitCell: UnitsCreateProduct;
    index2: number;
}

export const ItemCountingUnitTable = observer(({ units, itUnitVertical, index1, itUnitCell, index2 }: IProps3) => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    const refInputQty = useRef<any>();
    const [qty, setQty] = useState<any>();
    const [open, setOpen] = useState<boolean>(false);
    const { stateEditProductDetail, setStateEditProductDetail } = useProductDetailContext();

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

    const validateInput = (idx: number, newValue: number): boolean => {
        if (idx === 0) return true;

        const largerUnitValue = units?.[idx - 1]?.qty;
        if (newValue <= largerUnitValue!) {
            units[idx].error_qty = 'error_qty';
            setOpen(true)
            return false;
        }
        units[idx].error_qty = '';
        return true;

    };

    const handleChange = (id: number, value) => {
        itUnitCell!.qty = value;
        // setOpenButtonUpdate({
        //     id: 1,
        //     isOpen: true
        // })
        if (itUnitCell?.qty && !isNumeric(itUnitCell?.qty)) {
            itUnitCell!.qty = 0;
            setOpen(true)
            setTimeout(() => {
                refInputQty.current?.clearInput();
            }, 200)
        } else {
            if (validateInput(id, value)) {
                itUnitCell!.qty = Number(value);
            }
        }
    };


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
        <div className={classNames("w-[132px] px-4 flex flex-none items-center justify-center border-r border-gray-100 ",
            { ' bg-gray-100': index2 <= index1 }, { 'border border-red-300': itUnitCell?.error_qty && index2 > index1 && index1 == 0 }
        )}>
            {(index2 > index1 && index1 == 0) &&
                <>
                    <div className="flex flex-col">
                        <InputEditing
                            className="h-full w-full outline-none text-center text-md"
                            ref={refInputQty}
                            onBlur={(value) => {
                                // svaluetOpen(true)
                                // changQty(value)
                                handleChange(index2, value)
                            }}
                            value={itUnitCell?.qty?.toString()}
                            disabled={!(stateEditProductDetail.key === 'unit' && stateEditProductDetail.value === 'edit')}
                        // value={refInputQty.current?.value}
                        />
                    </div>
                    {
                        open &&
                        <ModalConfirmationProductDetail
                            setOpen={setOpen}
                            open={open}
                            modalLabel={t('warning')}
                            modalTitle={t('warning')}
                            modalContent={`${t('unit')} "${units?.[index2].counting_unit?.name}" ${t('lesser')?.toLocaleLowerCase()} ${units?.[index2 - 1].counting_unit?.name}, ${t('so_the_conversion_rate_is_one')} ${itUnitVertical.counting_unit?.name} ${t('to')?.toLocaleLowerCase()} ${units?.[index2 - 1].counting_unit?.name} ${t('must_be_bigger')}.`}
                            btnSubmit={t('ok')}
                            handleSubmit={() => setOpen(false)}
                        />
                    }
                </>
            }
            {(index2 > index1 && index1 > 0) &&
                <span className="">{qty}</span>
            }
        </div>
    )
})