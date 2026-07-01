import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Modal } from "antd";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { useCreateProductContext } from "core-modules";
import { CreateProductBasicInforObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputCKediter, InputEditing, RadioGroup, WapperFocus } from "web-components";
import { ModalChooseCategories } from "../../containers/create-product/modal-choose-categories/modal-choose-categories";
import "../../containers/create-product/modal-choose-categories/modal-choose-categories.css";
import { CreateProductImages } from "./create-product-images";
import { CreateProductVideo } from "./create-product-video";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(CreateProductBasicInforObject)

export const BasicInforProduct = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateProductContext();
    const [closeModal, onCloseModal] = useState<boolean>(false)

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors },
        container
    } = useForm<CreateProductBasicInforObject>({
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
        console.log('errors', errors)
        let isCheck = await check();
        console.log('isCheck', isCheck)
        return isCheck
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
    return (
        <div className="w-full">
            <div className="flex flex-row px-3 pt-4">
                <div className="w-3/4 flex flex-col flex-none space-y-4">
                    <div className="w-full flex flex-row space-x-2">
                        <div className="w-[218px] flex-none text-right">
                            <span className="text-md text-black">{t('product_img')}: </span>
                        </div>
                        <div className="flex flex-col">
                            <CreateProductImages />
                            {errors.images?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.images?.message)}</span>}
                        </div>
                    </div>
                    <div className="w-full flex flex-row space-x-2">
                        <div className="w-[218px] flex-none text-right">
                            <span className="text-md text-black">{t('product_video')}: </span>
                        </div>
                        <CreateProductVideo />
                    </div>
                    <div className="w-3/4 flex flex-col flex-none space-y-2">
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-llg font-medium text-black">{t('product_name')}: </span>
                            </div>
                            <div className="w-[340px] flex flex-col flex-none">
                                <WapperFocus className='h-full flex' isFocus={errors.name?.errorFocus}>
                                    <Controller
                                        errorFocus={1}
                                        control={control}
                                        name={"name"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputEditing
                                                autoFocus
                                                placeholder={t('product_name_placeholder') || ''}
                                                onChange={(value) => onChange(value)}
                                                value={value}
                                                maxLength={120}
                                                className="font-medium text-llg text-black"
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                {errors.name?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.name?.message)}</span>}
                            </div>
                        </div>
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('category')}: </span>
                            </div>
                            <div className="w-[340px] flex-none">
                                <WapperFocus className='flex flex-col' isFocus={errors.category?.errorFocus}>
                                    <button className={classNames("w-full flex flex-row space-x-1 border-b-[1px] border-gray-100",
                                        { ' justify-between': data.category_data?.length === 0 }
                                    )}
                                        onClick={() => onCloseModal(true)}
                                    >
                                        {data.category_data?.length === 0 &&
                                            <>
                                                <span className="text-md text-gray-400">{t('choose_category')}</span>
                                                <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} /></>
                                        }
                                        {data.category_data && data.category_data?.length > 0 && data.category_data?.map((it, i) =>
                                            <span className="text-black text-md">{it?.name} {i < data.category_data!.length - 1 ? ' > ' : ''}</span>
                                        )}
                                    </button>
                                </WapperFocus>
                                {errors.category?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.category?.message)}</span>}
                            </div>
                        </div>
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('product_type')}: </span>
                            </div>
                            <div className="w-[340px] flex flex-col flex-none">
                                <RadioGroup
                                    data={[
                                        {
                                            label: t('product_type1'),
                                            value: 0
                                        },
                                        {
                                            label: t('product_type2'),
                                            value: 1
                                        }
                                    ]}
                                    value={data?.is_service}
                                    className='text-md text-black'
                                    onChange={(value) => data.is_service = value}
                                />
                            </div>
                        </div>
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('sku')}: </span>
                            </div>
                            <div className="w-[340px] flex flex-col flex-none">
                                <WapperFocus className='h-full flex' isFocus={errors.sku?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"sku"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputEditing
                                                maxLength={15}
                                                autoFocus
                                                placeholder={t('sku_placeholder') || ''}
                                                onChange={onChange}
                                                value={value}
                                                className="text-black"
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                {errors.sku?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.sku?.message)}</span>}
                            </div>
                        </div>
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('barcode')}: </span>
                            </div>
                            <div className="w-[340px] flex flex-col flex-none">
                                <WapperFocus className='h-full flex' isFocus={errors.barcode?.errorFocus}>
                                    <Controller
                                        errorFocus={4}
                                        control={control}
                                        name={"barcode"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputEditing
                                                autoFocus
                                                placeholder={t('barcode_placeholder') || ''}
                                                onChange={onChange}
                                                value={value}
                                                className="text-black"
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                {errors.barcode?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.barcode?.message)}</span>}
                            </div>
                        </div>
                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('imei')}: </span>
                            </div>
                            <div className="w-[340px] flex flex-col flex-none">
                                <WapperFocus className='h-full flex' isFocus={errors.imei?.errorFocus}>
                                    <Controller
                                        errorFocus={4}
                                        control={control}
                                        name={"imei"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputEditing
                                                autoFocus
                                                placeholder={t('imei_placeholder') || ''}
                                                onChange={onChange}
                                                value={value}
                                                className="text-black"
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                {/* {errors.sku?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.barcode?.message)}</span>} */}
                            </div>
                        </div>

                        <div className="w-full flex flex-row space-x-2">
                            <div className="w-[218px] flex-none text-right">
                                <span className="text-md text-black">{t('product_desc')}: </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-row flex-none mb-3">
                <div className="w-[133px] flex-none">
                </div>
                <div className="w-3/6 flex flex-col flex-none">
                    <WapperFocus className='h-full border border-gray-100' isFocus={errors.description?.errorFocus}>
                        <Controller
                            errorFocus={5}
                            control={control}
                            name={"description"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <div className="w-full h-[200px]">
                                    <InputCKediter
                                        onChange={onChange}
                                        value={value}

                                    />
                                </div>
                            }}
                        />
                    </WapperFocus>
                    {errors.description?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.description?.message)}</span>}
                </div>
            </div>

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                // onCancel={() => {
                //     onCloseModal(false);
                // }}
                className='ant-choose-categories'
            >
                <ModalChooseCategories onCloseModal={(value) => onCloseModal(value)}
                    onSelected={(categories) => {
                        data.category_data = categories;
                        data.category = categories?.map(x => x.parentId)
                    }}
                    categories={data.category}
                />
            </Modal>
        </div>
    );
})