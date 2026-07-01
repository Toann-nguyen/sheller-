import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { ManageGauranteeContextType, useCreateGauranteeContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, InputEditing, Toast } from "web-components";

interface IProps {
    context: any
}
// const resolver = classValidatorResolver(CreateUnitObject)

export const CreateNewGaurantee = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_gaurantee' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as ManageGauranteeContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateGauranteeContext()

    const validate = () => {
        data.error_name = ""
        data.error_month = ""

        let isCheck = true
        if (data.name === "") {
            data.error_name = "err_name"
            isCheck = false
        }
        if (!Number(data.duration_in_months)) {
            data.error_month = "err_number"
            isCheck = false
        }
        if (data.duration_in_months === "") {
            data.error_month = "err_month"
            isCheck = false
        }
        return isCheck
    }

    const handleChangeActive = (value) => {
        data.is_active = value
    }

    const onSubmitUnit = async () => {
        try {
            let check = await validate()
            if (check) {
                let res;
                if (itemUpdate) {
                    res = await onUpdate();
                } else {
                    res = await onSubmit();
                }
                if (res.status) {
                    Toast(t(res.message), 'success');
                    setCreate(false)
                    setItemUpdate(undefined)
                    onRefresh();
                } else {
                    Toast(res.message, 'error');
                }
            }
        }
        catch (e) {
            console.log(e)
        }
    }

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    useEffect(() => {

    })
    const radioGroupData = [
        { value: 0, label: t("lock") },
        { value: 1, label: t("active") }
    ]
    return (
        <div className="w-full">
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('header')}</span>
            </div>
            <div className="w-[50%] py-4 pl-[23px] flex flex-col space-y-2">
                {/* content */}
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-llg text-black mr-2">{t("gaurantee_name")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.name}
                            className="font-medium text-llg"
                            placeholder={t("enter_gaurantee_name") || ""}
                            onChange={(value) => data.name = value}
                        />
                        {data.error_name && <span className=' font-normal text-lsm text-red-300'>{t(data.error_name)}</span>}

                    </div>
                </div>

                <div className="w-full flex flex-row items-center ">
                    <span className="w-[133px] font-normal text-right text-md text-black mr-2">{t("date_create")}:</span>
                    <span className="font-normal text-right text-md text-black">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                </div>

                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-md text-black mr-2">{t("gaurantee_months")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.duration_in_months}
                            className="font-medium text-llg"
                            placeholder={t("enter_months") || ""}
                            onChange={(value) => {
                                value ? data.duration_in_months = value : undefined
                            }}
                        />
                        {data.error_month && <span className=' font-normal text-lsm text-red-300'>{t(data.error_month)}</span>}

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