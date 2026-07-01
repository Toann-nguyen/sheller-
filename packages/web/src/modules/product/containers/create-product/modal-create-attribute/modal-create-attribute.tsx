import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Dropdown } from "antd";
import { useForm } from "core-common";
import { useCreateProductContext } from "core-modules";
import { ATTRIBUTE_TYPE, CreateAttributeTemplate, CreateAttributeTemplateObject, ItemAttributeTemplate } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, InputEditing, Toast, WapperFocus } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

const resolver = classValidatorResolver(CreateAttributeTemplateObject)

export const ModalCreateAttribute = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_create_attribute' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { data, onCreateAttribute } = useCreateProductContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateAttributeTemplateObject>({
        defaultData: data?.create_attribute,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const dataSelect = [
        { id: 1, icon: 'active', label: ATTRIBUTE_TYPE.TYPE_SELECT },
        { id: 2, icon: 'checkbox-outline', label: ATTRIBUTE_TYPE.TYPE_MULTI_SELECT },
        { id: 3, icon: 'beginday-outline', label: ATTRIBUTE_TYPE.TYPE_DATE },
        { id: 4, icon: 'text-color-outline', label: ATTRIBUTE_TYPE.TYPE_TEXT },
    ]

    const onSelectType = (item) => {
        data!.create_attribute!.type = item.label;
    }

    const addItemSelect = () => {
        let newIT = new ItemAttributeTemplate();
        newIT!.id = data?.create_attribute?.select_template?.length
        data!.create_attribute!.select_template = [...data?.create_attribute?.select_template!, newIT]
    }

    const onRemoveItem = (item) => {
        data!.create_attribute!.select_template = data?.create_attribute?.select_template?.filter(x => x != item);
    }

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const checkOption = () => {
        let check = true
        if (data?.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_SELECT || data?.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_MULTI_SELECT) {
            if (data.create_attribute.select_template?.length! < 2) {
                check = false;
                data.create_attribute.error_option = 'error_option_length'
            }
        }
        return check;
    }

    const onSubmit = async () => {
        let checkLabel = await onCheck()
        let checkOpt = await checkOption();

        if (checkOpt && checkLabel) {
            clearError();

            let res = await onCreateAttribute();
            if (res.status) {
                Toast(t('create_success'), 'success');
                onClear()
                onCloseModal(false);
            } else {
                Toast(res.message, 'error');
            }
        }
    }

    const onClear = () => {
        data.create_attribute = new CreateAttributeTemplate()
    }

    const renderDropdown = () => {
        return (
            <div className='flex-none w-full bg-white h-[110px] shadow-lg'>
                {dataSelect.map((item, index) => (
                    <button
                        key={index}
                        className='flex flex-row items-center space-x-1 px-4 py-1'
                        onClick={() => {
                            onSelectType(item);
                            setActiveDropdonw(false);
                        }}
                    >
                        <IconBase icon={item.icon} size={16} color={Colors.gray[900]} />
                        <span className="text-md text-gray-900">{t(item.label)}</span>
                    </button>
                ))}
            </div>
        );
    };

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[44px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                        onClear()
                    }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full h-40 py-3 flex flex-col space-y-3 flex-none overflow-y-auto'>
                <div className="flex flex-row items-center space-x-8 px-14">
                    <div className="flex-1 flex flex-row items-start space-x-2">
                        <span className="flex flex-none text-llg font-medium text-black">{t('label')}: </span>
                        <div className="flex flex-col space-y-1">
                            <WapperFocus className='w-full' isFocus={errors.label?.errorFocus}>
                                <InputEditing
                                    className="placeholder:text-llg placeholder:font-medium placeholder:text-gray-500"
                                    placeholder={t('placeholder') || ''}
                                    onChange={(value) => data.create_attribute!.label = value}
                                    value={data?.create_attribute?.label}
                                />
                            </WapperFocus>
                            {errors.label?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.label?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex-1 flex flex-row items-start space-x-2">
                        <span className="flex flex-none text-md text-black">{t('type')}: </span>
                        <div className="w-full flex flex-col space-y-1">
                            <Dropdown
                                dropdownRender={() => renderDropdown()}
                                open={isActiveDropdonw}
                                placement='bottom'
                                trigger={['click']}
                                arrow={{ pointAtCenter: true }}
                                onOpenChange={(value) => {
                                    setActiveDropdonw(value)
                                }}
                            >
                                <button className="w-full flex flex-row justify-between items-center border-b border-gray-100">
                                    <span className="text-md text-gray-500">{data?.create_attribute?.type ? t(data?.create_attribute?.type) : t('choose')}</span>
                                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                                </button>
                            </Dropdown>
                            {errors.type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.type?.message)}</span>}
                        </div>
                    </div>
                </div>
                {(data?.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_SELECT || data?.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_MULTI_SELECT) &&
                    <div className="w-full flex flex-col space-y-1 px-14">
                        {data?.create_attribute?.select_template?.map((itSelect, i) =>
                            <div key={i} className="flex flex-row items-center space-x-2">
                                <input placeholder={t('placeholder_item') || ''}
                                    className="w-[500px] border-b border-gray-100 focus:outline-none"
                                    value={itSelect.value}
                                    onChange={(e) => itSelect.value = e.target.value}
                                />
                                <button>
                                    <IconBase icon="fourarrows-outline" size={16} />
                                </button>
                                <button onClick={() => onRemoveItem(itSelect)}>
                                    <IconBase icon="delete-outline" size={16} />
                                </button>
                            </div>
                        )}

                        <div className="flex flex-none">
                            <button className="flex flex-row space-x-1 items-center"
                                onClick={addItemSelect}
                            >
                                <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                                <span className="text-lxs text-blue-400">{t('title')}</span>
                            </button>
                        </div>
                        {data?.create_attribute?.error_option && <span className=' font-normal text-lsm text-red-300'>{t(data?.create_attribute?.error_option)}</span>}
                    </div>
                }
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={() => {
                        onCloseModal(false)
                        onClear()
                    }}
                />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('save') || ''}
                    onClick={onSubmit}
                />
            </div>
        </div>
    );
})
