import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { useForm } from "core-common";
import { useProductDetailContext } from "core-modules";
import { CreateProductItemUnitsObject, UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CollapseExtend, IconBase, InputEditing, Toast } from "web-components";
import { BarUpdateProductDetail } from "../../components/bar-update";
import { SelectBoxTemplateContainer } from "../../containers/dropdown-select-box-template";

interface IProps {
    units?: UnitsCreateProduct[];
    boxTemplate?: boolean;
    is_service?: number;
}

export const TableSpecificationPackagingProductDetail = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    // units={data?.units} boxTemplate={true} is_service={data?.detailProduct?.is_service}
    const divRef = useRef<HTMLDivElement>(null)
    const { dataDetail, onUpdateProduct, onValidateProductItem, getDataDetail, stateEditProductDetail, setStateEditProductDetail, onCloseStateEdit } = useProductDetailContext()

    const onSubmited = async () => {
        showLoading()
        const validate = await onValidateProductItem()
        if (validate) {
            const res = await onUpdateProduct()
            if (res.status) {
                Toast(res.message, 'success')
                setStateEditProductDetail({ key: '', value: 'default' })
            } else {
                Toast(res.message, 'error')
            }
            await getDataDetail()
        } else {
            Toast(t('please_fill_in_the_required_fields'), 'error')
        }
        hideLoading()

    }
    return (
        <div>
            <div className="mx-3 border border-gray-100">
                <div className="flex items-center justify-between">
                    <div className="text-llg font-medium p-3">{t('specification_packaging')}</div>
                    {(stateEditProductDetail.value === 'default') && <ButtonBase
                        label={t('edit')!}
                        className="text-blue-400 text-lmd"
                        size="small"
                        template="ActionBgNone"
                        onClick={() => setStateEditProductDetail({ key: 'packing', value: 'edit' })}
                    />}
                </div>
                <div className="flex flex-row px-3 pb-3 pt-1">
                    <div className="w-[170px] flex flex-col flex-none border-t border-l border-gray-100">
                        <div className="w-full h-[56px] relative flex items-center border-b border-gray-100">
                            <span className="font-medium text-lmd px-3 line-clamp-1 text-gray-700">{t('unit')}</span>
                        </div>
                        {dataDetail.units?.map((itUnit, index) =>
                            <div key={index} className="w-full h-[56px] flex items-center border-b border-gray-100">
                                <span className="font-medium text-lmd line-clamp-1 px-3">{itUnit?.counting_unit?.name}</span>
                            </div>
                        )}

                        {
                            dataDetail.units?.length === 0 && <div className="w-full h-[56px] flex items-center border-b border-gray-100">
                                <span className=" text-lmd text-gray-500 line-clamp-1 px-3">{t('unit')} 1</span>
                            </div>
                        }
                    </div>
                    <div className="flex flex-col border border-gray-100 ">
                        <div className="h-[56px] flex flex-row">
                            {props.units?.map((itUnit, index) =>
                                <div key={index} className="w-[140px] flex flex-row space-x-1 flex-none items-center justify-center border-r border-gray-100">
                                    <IconBase icon="fourarrows-outline" size={16} color={Colors.gray[500]} />
                                    <span className="font-medium text-lmd line-clamp-1 px-3 text-gray-700">{itUnit?.counting_unit?.name}</span>
                                </div>
                            )}
                            {
                                <>
                                    <div className="w-[140px] flex flex-row gap-1 text-gray-700 flex-none items-center justify-center border-r border-gray-100">
                                        <span className="font-medium text-lmd text-gray-700">{t('weight')}</span>
                                        <span className="text-md text-gray-400">(gram)</span>
                                    </div>
                                    <div className={classNames("flex flex-col text-gray-700 border-gray-100", { ' border-r': props.boxTemplate })}>
                                        <div className="h-full flex justify-center items-center py-1">
                                            <span className="font-medium text-lmd text-gray-700">{t('packing')}
                                                <span className="text-gray-400">{' (mm)'}
                                                </span>
                                            </span>
                                        </div>
                                        <div className="h-full flex flex-row">
                                            <div className="w-[140px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                                <span className="text-lmd text-gray-700 font-medium">{t('long')}</span>
                                            </div>
                                            <div className="w-[140px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                                <span className="text-lmd text-gray-700 font-medium">{t('width')}</span>
                                            </div>
                                            <div className="w-[140px] flex flex-col flex-none justify-center items-center">
                                                <span className="text-lmd text-gray-700 font-medium">{t('height')}</span>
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

                        {dataDetail.units?.map((itUnitVertical, index1) =>
                            <ItemSettingUnitProduct key={index1} units={props.units}
                                itUnitVertical={itUnitVertical} index1={index1}
                                boxTemplate={props.boxTemplate}
                                is_service={props.is_service}
                                openButtonUpdate={() => setStateEditProductDetail({ key: 'packing', value: 'edit' })}
                                stateEditProductDetail={stateEditProductDetail}
                            />
                        )}

                        {
                            dataDetail.units?.length === 0 && <div className=" h-[56px] flex flex-row border-t border-gray-100">
                                {
                                    [1, 2, 3].map(item => {
                                        return (
                                            <div key={item} className="w-[140px] h-[56px] flex flex-col flex-none items-center justify-center border-r border-gray-100">
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        }
                    </div>
                </div>

                <CollapseExtend isOpen={!!(stateEditProductDetail.key === 'packing' && stateEditProductDetail.value === 'edit')}>
                    <BarUpdateProductDetail
                        onSubmited={onSubmited}
                        closeButton={() => onCloseStateEdit()}
                    />
                </CollapseExtend>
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
    openButtonUpdate?: () => void
    stateEditProductDetail: { key: string, value: string }
}

const resolver = classValidatorResolver(CreateProductItemUnitsObject)

export const ItemSettingUnitProduct = observer(({ units, itUnitVertical, index1, boxTemplate, is_service, stateEditProductDetail }: IProps2) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });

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

    const isDisabled = stateEditProductDetail.key === 'packing' && stateEditProductDetail.value === 'edit' ? false : true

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
            {(is_service !== 1) &&
                <>
                    <div className="w-[140px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className=" w-full outline-none text-center"
                            onChange={(value) => {
                                itUnitVertical.weight = value
                            }}
                            value={itUnitVertical?.weight}
                            disabled={isDisabled}
                        />
                    </div>
                    <div className="w-[140px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className="w-full outline-none text-center"
                            onChange={(value) => {
                                itUnitVertical.long = value
                            }}
                            value={itUnitVertical?.long}
                            disabled={isDisabled}
                        />
                    </div>
                    <div className="w-[140px] px-4 flex flex-col flex-none items-center justify-center border-r border-gray-100">
                        <InputEditing className="w-full outline-none text-center"
                            onChange={(value) => {
                                itUnitVertical.width = value
                            }}
                            value={itUnitVertical?.width}
                            disabled={isDisabled}
                        />
                    </div>
                    <div className={classNames("w-[140px] px-4 flex flex-col flex-none items-center justify-center",
                        { ' border-r border-gray-100': boxTemplate }
                    )}>
                        <InputEditing className="w-full outline-none text-center"
                            onChange={(value) => {
                                itUnitVertical.height = value
                            }}
                            value={itUnitVertical?.height}
                            disabled={isDisabled}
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
