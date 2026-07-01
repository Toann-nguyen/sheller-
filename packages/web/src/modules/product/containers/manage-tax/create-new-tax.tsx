import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { ManageTaxContextType, useCreateTaxContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, InputEditing, Toast } from "web-components";

interface IProps {
    context: any
}
// const resolver = classValidatorResolver(CreateUnitObject)

export const CreateNewTax = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_tax' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as ManageTaxContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateTaxContext()
    const [InputText, setInputText] = useState("")


    const handleTaxNameChange = (value) => {
        data.name = value
    }

    const handleChangeActive = (value) => {
        data.is_active = value
    }

    const handleTaxRateChange = (value) => {
        data.rate = value
    }

    const checkValidate = async () => {
        data.error_name = undefined
        data.error_tax_rate = undefined

        let isCheck = true
        if (data.name === "") {
            data.error_name = "err_name"
            isCheck = false
        }
        if (data.rate != "0" && !Number(data.rate)) {
            data.error_tax_rate = "err_tax_rate"
            isCheck = false
        }
        return isCheck
    }

    const onSubmitUnit = async () => {
        try {
            let check = await checkValidate()
            if (!check) return;
            let res;
            showLoading()
            if (itemUpdate) {
                res = await onUpdate();
            } else {
                res = await onSubmit();
            }
            if (res.status) {
                Toast(res.message, 'success');
                setCreate(false)
                setItemUpdate(undefined)
                onRefresh();
            } else {
                Toast(res.message, 'error');
            }
            hideLoading()
        }
        catch (error) {
            console.log(error)
            hideLoading()
        }
    }

    const handleSetTaxDefault = () => {
        if (data.is_default === 1) {
            data.is_default = 0
        } else {
            data.is_default = 1
        }
    }

    const radioGroupData = [
        { value: 0, label: t("lock") },
        { value: 1, label: t("active") }
    ]
    return (
        <div className="w-full">
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('header')}</span>
            </div>

            <div className="w-[50%] py-4 flex flex-col space-y-3">
                {/* content */}
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-llg text-black mr-2">{t("tax_name")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.name}
                            className="font-medium text-llg"
                            placeholder={t("enter_tax_name") || ""}
                            onChange={handleTaxNameChange}
                        />
                        {data.error_name && <span className=' font-normal text-lsm text-red-300'>{t(data.error_name)}</span>}

                    </div>
                </div>

                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-normal text-right text-md text-black mr-2">{t("rate")}(%):</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={String(data.rate)}
                            className="font-normal text-md"
                            placeholder={t("enter_tax_percent") || ""}
                            onChange={handleTaxRateChange}
                        />
                        {data.error_tax_rate && <span className=' font-normal text-lsm text-red-300'>{t(data.error_tax_rate)}</span>}

                    </div>
                </div>

                <div className="w-full flex flex-row items-center">
                    <span className="w-[133px] font-normal text-right text-md text-black mr-2">{t("status")}:</span>
                    {radioGroupData.map((item, index) =>
                        <div>
                            <button onClick={() => handleChangeActive(item.value)}
                                className="flex items-center space-x-1" key={index}>
                                <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                    {item.value !== data.is_active ?
                                        <Icon path={mdiRadioboxBlank}
                                            size={"12px"} color={Colors.gray[800]}
                                        />
                                        :
                                        <Icon path={mdiRadioboxMarked}
                                            size={"12px"} color={Colors.blue[600]}
                                        />
                                    }
                                </div>
                                <div className='flex space-x-1 items-center'>
                                    <span className={item.value === data.is_active ? "text-black text-md" : "text-gray-900 text-md"}>{item.label}</span>
                                </div>
                            </button>
                        </div>
                    )}
                </div>

                <div className="w-full flex flex-row ">
                    <span className="w-[133px] font-normal text-right text-md text-black mr-2">{t("note")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <textarea
                            value={data?.description || ""}
                            onChange={(e) => {
                                data.description = e.target.value;
                            }}
                            className='border border-gray-200 w-full h-20 px-3 resize-none'
                            placeholder={t("enter_description") || ""}
                        />
                        <CheckBox
                            onChange={() => handleSetTaxDefault()}
                            checked={Boolean(data.is_default)}
                            primary
                            label={t("put_default_tax") || ""}
                        />
                    </div>
                </div>
            </div>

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
                    onClick={onSubmitUnit}
                    type='button'
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    )
})