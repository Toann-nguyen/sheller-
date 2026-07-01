import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { ManageCustomerGroupContextType, useCreateCustomerGroupContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, InputEditing, Toast } from "web-components";

interface IProps {
    context: any
}

export const CreateNewCustomerGroup = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'manage_customer_group' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as ManageCustomerGroupContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateCustomerGroupContext()

    const checkInputName = () => {
        if (data.name === "") {
            data.error_name = "err_name"
            return false
        }
        data.error_name = ""
        return true
    }

    const handleChangeActive = (value) => {
        data.is_active = value
    }

    const handleChangeInput = (value) => {
        data.name = value
    }

    const onSubmitCustomerGroup = async () => {
        try {
            let check = await checkInputName()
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
        catch (error) {
            console.log(error)
        }
    }

    const handleTextChange = (e) => {
        data.description = e.target.value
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
            <div className="w-[50%] py-4 flex flex-col space-y-2">
                {/* content */}
                <div className="w-full flex flex-row space-x-2 items-start ">
                    <span className="w-[180px] font-medium text-right text-llg text-black ">{t("group_name")}:</span>
                    <div className="w-[calc(100%-180px)]">
                        <InputEditing
                            value={data.name}
                            className="font-medium text-llg "
                            placeholder={t("enter_group_name") || ""}
                            onChange={handleChangeInput}
                        />
                        {data.error_name !== "" && <span className=' font-normal text-lsm text-red-300'>{t("err_name")}</span>}

                    </div>
                </div>

                <div className="w-full flex flex-row space-x-2 items-center">
                    <span className="w-[180px] font-normal text-right text-md text-black ">{t("status")}:</span>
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

                <div className="w-full flex flex-row space-x-2 ">
                    <span className="w-[180px] font-normal pt-[2px] text-right text-md text-black ">{t("note")}:</span>
                    <textarea
                        value={data.description || ""}
                        onChange={handleTextChange}
                        className='border border-gray-100 w-[calc(100%-180px)] h-20 px-3 py-1 resize-none outline-none rounded-md'
                        placeholder={t("enter_description") || ""}
                    />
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
                    onClick={onSubmitCustomerGroup}
                    type='button'
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    )
})