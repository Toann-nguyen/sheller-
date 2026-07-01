import { ManageVendorContextType, UploadFileCase, useCreateVendorContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading, uploadProcessService } from "web-common";
import { ButtonBase, InputEditing, RadioGroup, Toast, UploadSingleImage } from "web-components";
import { SelectAdress } from "web-container";
import { SelectContry } from "../manage-units/select-country";

interface IProps {
    context: any
}

export const CreateNewVendor = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_vendor' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, isCreate } = useContext(context) as ManageVendorContextType;
    const { data, onSubmit, onClear, onUpdate, initDataUpdate, validateInput } = useCreateVendorContext()

    const dataRadioStatusVendor = [
        {
            value: 0,
            label: t('lock')
        },
        {
            value: 1,
            label: t('active')
        }
    ];

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    const handleSubmitVendor = async () => {
        try {
            let check = await validateInput()
            if (!check) return
            let res;
            if (itemUpdate) {
                res = await onUpdate();
            } else {
                res = await onSubmit();
            }
            if (!res.status) {
                Toast(res.message, 'error');
            } else {
                Toast(res.message, 'success');
                onRefresh();
                setItemUpdate(undefined)
                setCreate(false)
            }
        } catch (e) {
            console.warn(e)
        }
    }


    const readFile = async (file) => {
        let uc = new UploadFileCase(file, file.name);
        showLoading()
        await uploadProcessService.doJob(uc, true).then(async (resFile) => {
            let item = {
                image: file,
                image_link: URL.createObjectURL(file),
                id: resFile.id
            }
            data.image_id = [resFile.id]
        })
        hideLoading()
    }
    return (
        <div className="w-full">
            {/* title */}
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('vemdor_add_new')}</span>
            </div>

            <div className="flex flex-row py-2">
                {/* content */}
                {/* infor */}
                <div className="flex-[1] py-4 flex flex-col space-y-2">
                    {/* content */}
                    {/* name */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-medium text-right text-llg text-black ">{t("vendor_name")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.name}
                                onChange={(value) => data.name = value}
                                className="font-medium text-llg"
                                placeholder={t("enter_name") || ""}
                            />
                            {data.errName && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errName)}</span>
                            )}
                        </div>
                    </div>

                    <div className="w-full flex flex-row items-center space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("date_create")}:</span>
                        <span className="font-normal text-right text-md text-black">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                    </div>

                    {/* city */}
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[215px] flex flex-row justify-end flex-none '>
                            <span className="font-normal text-right text-md text-black">{t("province")}/{t("city")}:</span>
                        </div>
                        <div className='w-full'>
                            <div className='w-full'>
                                <SelectAdress
                                    type='city'
                                    callbackAdress={(value) => {
                                        if (value != data.province) {
                                            data.district = undefined;
                                            data.wards = undefined;
                                        }
                                        data.province = value.name;
                                        data.province_gso_id = value.gso_id
                                    }}
                                    value={data.province_gso_id}
                                />
                                {data.errProvince && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errProvince)}</span>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* dítrict */}
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[215px] flex flex-row justify-end flex-none '>
                            <span className="font-normal text-right text-md text-black">{t('district')}/{t('district_1')}:</span>
                        </div>
                        <div className='w-full'>
                            <div className='w-full'>
                                {data.province != undefined && (
                                    <SelectAdress
                                        type='district'
                                        disable={!data.province}
                                        provinceId={data.province_gso_id?.toString()}
                                        value={data.district_gso_id}
                                        callbackAdress={(value) => {
                                            if (value !== data.district) {
                                                data.wards = undefined;
                                            }
                                            data.district = value.name;
                                            data.district_gso_id = value.gso_id
                                        }}
                                    />
                                )}
                            </div>
                            {data.errDistrict && data.province != undefined && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errDistrict)}</span>
                            )}
                        </div>
                    </div>
                    {/* ward */}
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[215px] flex flex-row justify-end flex-none '>
                            <span className="font-normal text-right text-md text-black">{t('ward')}/{t('commune')}:</span>
                        </div>
                        <div className='w-full'>
                            <div className='w-full'>
                                {data.district != undefined && (
                                    <SelectAdress
                                        type='wards'
                                        disable={!data.district}
                                        districtId={data.district_gso_id?.toString()}
                                        callbackAdress={(value) => {
                                            data.wards = value.name;
                                            data.ward_gso_id = value.gso_id
                                        }}
                                        value={data.ward_gso_id}
                                    />
                                )}
                            </div>
                            {data.errWards && data.district != undefined && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errWards)}</span>
                            )}
                        </div>
                    </div>
                    {/* address */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("specific_address")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.address}
                                onChange={(value) => data.address = value}
                                placeholder={t("enter") + " " + t("specific_address").toLocaleLowerCase() || ""}
                            />
                            {data.errAddress && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errAddress)}</span>
                            )}
                        </div>
                    </div>
                    {/* country */}
                    <div className="w-full flex flex-row items-center space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("nation")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <SelectContry
                                label={t('select_nation') || ''}
                                placeholder={t('enter_search_nation') || ""}
                                onSelect={(value) => data.country = value}
                                item={data.country}
                            />
                        </div>
                    </div>
                    {/* Zip */}
                    <div className="w-full flex flex-row items-center space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("zip")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.zipcode}

                                onChange={(value) => data.zipcode = value}
                                placeholder={t("enter") + " " + t("zip").toLocaleLowerCase() || ""}
                            />
                        </div>
                    </div>
                    <div className="w-full flex flex-row items-center space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("tax_code")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.tax_code}
                                onChange={(value) => data.tax_code = value}
                                placeholder={t("enter") + " " + t("tax_code").toLocaleLowerCase() || ""}
                            />
                            {data.errTaxCode && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errTaxCode)}</span>
                            )}
                        </div>
                    </div>
                    {/* contact person name */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("contact_person_name")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.contact_name}

                                onChange={(value) => data.contact_name = value}
                                placeholder={t("enter") + " " + t("contact_person_name").toLocaleLowerCase() || ""}
                            />
                            {data.errComtactName && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errComtactName)}</span>
                            )}
                        </div>
                    </div>
                    {/* phone */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("phone_number")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.phone_number}

                                onChange={(value) => data.phone_number = value}
                                placeholder={t("enter_contact_phone") || ""}
                            />
                            {data.errPhoneNumber && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errPhoneNumber)}</span>
                            )}
                        </div>
                    </div>
                    {/* fax */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("fax")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.fax}

                                onChange={(value) => data.fax = value}
                                placeholder={t("enter_contact_fax") || ""}
                            />
                        </div>
                    </div>
                    {/* email */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">{t("email")}:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.email}

                                onChange={(value) => data.email = value}
                                placeholder={t("enter_contact_email") || ""}
                            />
                            {data.errEmail && (
                                <span className=' font-normal text-lsm text-red-300'>{t(data.errEmail)}</span>
                            )}
                        </div>
                    </div>
                    {/* url */}
                    <div className="w-full flex flex-row items-start space-x-2 ">
                        <span className="w-[215px] font-normal text-right text-md text-black ">URL:</span>
                        <div className="w-[calc(100%-215px)]">
                            <InputEditing
                                value={data.url}

                                onChange={(value) => data.url = value}
                                placeholder={t("enter_url_vendor") || ""}
                            />
                        </div>
                    </div>
                    {/* description */}
                    <div className="w-full flex flex-col ">
                        <span className="w-[215px] font-normal text-right text-md text-black mb-1">{t("description")}:</span>
                        <div className="text-right">
                            <textarea
                                value={data.description || ""}
                                onChange={(e) => data.description = e.target.value}
                                className='border border-gray-200 w-[calc(100%-175px)] h-20 px-3 py-[10px] resize-none'
                                placeholder={t("enter_description") || ""}
                            />
                        </div>
                    </div>
                </div>


                {/* upload image */}
                <div className="flex-[1] flex flex-col justify-center items-center space-y-2">
                    {isCreate &&
                        <UploadSingleImage
                            onChangeImage={(file) => {
                                file && readFile(file)
                            }}
                            id={data.image_id?.length > 0 ? data.image_id[0] : undefined}
                            className='w-[320px] h-[160px] text-lsm object-cover'
                        />
                    }
                    {data.errImage && (
                        <span className=' font-normal text-lsm text-red-300'>{t(data.errImage)}</span>
                    )}
                    <div className='w-full flex flex-row space-x-2 justify-center'>
                        <span className='font-normal'>{t('status')}:</span>
                        <RadioGroup
                            primary
                            data={dataRadioStatusVendor}
                            value={data.is_active}
                            onChange={(value) => (data.is_active = value)}
                        />
                    </div>
                </div>
            </div>

            {/* footer */}
            <div className='w-full flex flex-row items-center justify-end px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        setCreate(false)
                        onClear()
                    }
                    }
                />
                <ButtonBase
                    label={data.id ? t("update") || "" : t('add_new') || ""}
                    iconLeft='add-outline'
                    size='xs'
                    onClick={handleSubmitVendor}
                    type='button'
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    )
})