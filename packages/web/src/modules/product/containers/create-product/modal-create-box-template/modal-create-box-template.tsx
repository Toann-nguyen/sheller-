import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { useForm } from "core-common";
import { WarehousePackageTypeModel } from "core-model";
import { useCreateProductContext } from "core-modules";
import { CreateBoxTemplateUnit, CreateBoxTemplateUnitObject, WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, InputEditing, RadioGroup, Toast } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

const resolver = classValidatorResolver(CreateBoxTemplateUnitObject)

export const ModalCreateBoxTemplateProduct = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_create_box_template' });
    const { data, onCreateNewBoxTemplate } = useCreateProductContext();
    const [dataPackageType, setDataPackageType] = useState<WarehousePackageTypeModel[]>([])
    const newArr = dataPackageType.slice();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateBoxTemplateUnitObject>({
        defaultData: data?.create_box_template,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    useEffect(() => {
        getSamplePackageType()
    }, [])

    const getSamplePackageType = async (): Promise<any> => {
        let param = {
            include: "package_materials",
        }
        const res = await WarehouseAPI.getSamplePackageType(param);
        setDataPackageType(res.Data.data)
        if (res.Data.data.length > 0) {
            data.create_box_template.specifications = res.Data.data[0];
            data.create_box_template.material = data.create_box_template.specifications.package_materials.length > 0 ? data.create_box_template.specifications.package_materials[0]?.id : undefined
        }
    }

    const onSubmit = async () => {
        let checkLabel = await onCheck()

        if (checkLabel) {
            clearError();
            let res = await onCreateNewBoxTemplate();
            if (res.status) {
                Toast(t('create_error'), 'error');
                onCloseModal(false);
                onClear()
            } else {
                Toast(res.message, 'error');
            }
        }
    }

    const onClear = () => {
        data.create_box_template = new CreateBoxTemplateUnit()
    }

    const onChangeValue = (value, field) => {
        if (isNaN(value)) {
            data.create_box_template![field] = 0;
        } else {
            data.create_box_template![field] = Number(value)
        }
    }

    const dataPackage = newArr.map((element, index) => {
        return {
            value: index + 1,
            label: element.name
        }
    })

    const onChangeValueDataPackage = (value) => {
        let result = dataPackageType.find((x) => x.id === value)
        data.create_box_template.specifications = result;
        data.create_box_template.material = result && result?.package_materials.length > 0 ? result?.package_materials[0]?.id : undefined
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[44px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                        onClear()
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full py-4 px-4 flex flex-col space-y-2 flex-none'>
                <div className="flex flex-row space-x-2 items-start">
                    <div className="w-[140px] flex-none flex justify-end">
                        <span className="text-llg font-medium text-black">{t('name')}:</span>
                    </div>
                    <div className="w-[520px] flex-none flex flex-col">
                        <InputEditing
                            placeholder={t('name_placeholder') || ''}
                            value={data?.create_box_template?.name}
                            onChange={(value) => data.create_box_template!.name = value}
                            className="placeholder:text-llg placeholder:font-medium placeholder:text-gray-500"
                        />
                        {errors.name?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.name?.message)}</span>}
                    </div>
                </div>
                <div className="flex flex-row space-x-2 items-start">
                    <div className="w-[140px]" />
                    <div className="flex flex-col">
                        <div>
                            <span className='text-lmd'>{t("type_packing")}</span>
                            <RadioGroup
                                data={dataPackage}
                                //Value là giá trị -id- của thằng object specifications
                                value={data.create_box_template.specifications?.id}
                                // Viết một hàm onChange để thay đổi giá trị
                                onChange={onChangeValueDataPackage}
                                primary={true}
                            />
                        </div>
                        <div>
                            <div className='flex space-x-3 '>
                                <span className='text-lmd '>{t("material")}</span>
                            </div>
                            {data.create_box_template.specifications && <RadioGroup
                                data={data.create_box_template.specifications?.package_materials.map((element, index) => {
                                    return {
                                        value: element.id,
                                        label: element.name
                                    }
                                })}
                                value={data.create_box_template.material || undefined}
                                onChange={(value) => (data.create_box_template.material = value)}
                                primary={true}
                            />
                            }
                        </div>
                    </div>
                </div>
                <div className="flex flex-row space-x-2 items-start">

                    <div className="flex flex-row items-center space-x-3">
                        <div className="w-[140px]" />
                        <span>{t('long')}:</span>
                        <div className="flex flex-row space-x-1 items-center">
                            <input
                                onChange={(e) => {
                                    onChangeValue(e.target.value, "long")
                                }}
                                value={data?.create_box_template?.long}
                                className={classNames("h-5 w-14 border-b focus:outline-none text-right", { "border-red-400": errors.long?.message })} />
                            <span>mm</span>
                        </div>
                        <span>{t('width')}:</span>
                        <div className="flex flex-row space-x-1 items-center">
                            <input
                                onChange={(e) => {
                                    onChangeValue(e.target.value, "width")
                                }}
                                value={data?.create_box_template?.width}
                                className={classNames("h-5 w-14 border-b focus:outline-none text-right", { "border-red-400": errors.width?.message })} />
                            <span>mm</span>
                        </div>
                        {/* {type == 'box' &&
                            <> */}
                        <span>{t('height')}:</span>
                        <div className="flex flex-row space-x-1 items-center">
                            <input
                                onChange={(e) => {
                                    onChangeValue(e.target.value, "height")
                                }}
                                value={data?.create_box_template?.height}
                                className={classNames("h-5 w-14 border-b focus:outline-none text-right", { "border-red-400": errors.height?.message })} />
                            <span>mm</span>
                        </div>
                        {/* </>
                        } */}
                    </div>
                </div>
                {/* } */}

                {/* {(type && type == 'box') && */}
                <div className="flex flex-row space-x-5 items-center">
                    <div className="w-[140px] flex-none" />
                    <img src="/images/app/box.png" alt="" />
                    <div className="flex flex-col">
                        <span className="text-lxs text-gray-500">{t('note_label')}</span>
                        <span className="text-lxs text-gray-500">{t('dbox')}</span>
                        <span className="text-lxs text-gray-500">{t('rbox')}</span>
                        <span className="text-lxs text-gray-500">{t('cbox')}</span>
                    </div>
                </div>
                {/* } */}
                {/* {(type && type == 'file') &&
                    <div className="flex flex-row space-x-5 items-center">
                        <div className="w-[140px] flex-none" />
                        <img src="/images/app/file.png" alt="" />
                        <div className="flex flex-col">
                            <span className="text-lxs text-gray-500">{t('note_label')}</span>
                            <span className="text-lxs text-gray-500">{t('dfile')}</span>
                            <span className="text-lxs text-gray-500">{t('rfile')}</span>
                        </div>
                    </div>
                } */}
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => {
                    onCloseModal(false)
                    onClear()
                }}
                />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('save') || ''}
                    onClick={onSubmit}
                    iconLeft="add-outline"
                />
            </div>
        </div>
    );
})
