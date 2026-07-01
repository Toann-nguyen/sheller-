import { STATUS_ACCOUNT_TYPE } from "core-model";
import { AccountTypeContextType, useCreateAccountTypeContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, InputEditing, RadioGroup, Toast } from "web-components";
interface IProps {
    context: any
}
export const CreateAccountType = observer((props: IProps) => {
    const { t, i18n, ready } = useTranslation("payments", { keyPrefix: "payment_method" });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as AccountTypeContextType;
    const { data, onSubmit, onClear, onUpdate } = useCreateAccountTypeContext();
    const radioGroupData = [
        { value: STATUS_ACCOUNT_TYPE.LOCK, label: t("lock") },
        { value: STATUS_ACCOUNT_TYPE.ACTIVE, label: t("active") }
    ]
    const onClose = () => {
        onClear();
        setItemUpdate(undefined);
        setCreate(false);

    }
    const validateForm = () => {
        let isCheck = true
        if (data.name === "" || data.name == undefined) {
            data.error_name = "error_name_account"
            isCheck = false
        }
        return isCheck
    }

    const onSubmitData = async () => {
        try {
            let check = await validateForm()
            if (check) {
                let res;
                if (itemUpdate) {
                    res = await onUpdate();
                } else {
                    res = await onSubmit();
                }
                if (res.status) {
                    Toast(res.message, 'success');
                    setCreate(false)
                    onUpdate()
                    onRefresh()
                } else {
                    Toast(res.message, 'error');
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    if (data.is_active == undefined) {
        data.is_active = STATUS_ACCOUNT_TYPE.ACTIVE
    }

    return <div className="w-full">
        <div className='w-full px-3 py-[14px] border-b border-gray-100'>
            <span className='font-medium text-llg'>{t('header')}</span>
        </div>
        <div className="w-2/4 py-4 flex flex-col space-y-2">
            {/* content */}
            <div className="w-full flex flex-row items-start ">
                <span className="w-[200px] font-medium text-right text-llg text-black mr-2">{t("name_account")}:</span>
                <div className="w-[calc(100%-133px)]">
                    <InputEditing
                        value={data.name}
                        className="font-medium text-llg"
                        placeholder={t("enter_name_account")!}
                        onChange={(value) => data.name = value}
                    />
                    {data.error_name && <span className=' font-normal text-lsm text-red-300'>{t(data.error_name)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-center">
                <span className="w-[185px] font-normal text-right text-md text-black mr-2">{t("status")}:</span>
                <RadioGroup
                    primary
                    onChange={(value) => data.is_active = value}
                    value={data.is_active}
                    data={radioGroupData}
                />
            </div>
            <div className="w-full flex space-x-3  ">
                <span className="w-[227px] font-normal text-right text-md text-black mb-1">{t("notes")}:</span>
                <div className=" w-full ">
                    <textarea
                        value={data.description || ""}
                        onChange={(e) => { data.description = e.target.value }}
                        className='border border-gray-200 w-[calc(100%-84px)] h-20 px-3 py-[10px] resize-none'
                        placeholder={"Nhập ghi chú"}
                    />
                </div>
            </div>
        </div>
        <div className='w-full flex flex-row items-center justify-end px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
            <ButtonBase label={t('cancel')!}
                size='xs'
                type='button'
                onClick={() => {
                    onClose()
                }
                }
            />
            <ButtonBase
                label={data.id ? t("edit_account") || "" : t('add_account') || ""}
                iconLeft='add-outline'
                size='xs'
                onClick={() => onSubmitData()}
                type='button'
                template='ActionBlueOutline'
            />
        </div>
    </div>

})
