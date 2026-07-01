import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { STATUS_ACCOUNT_TYPE, STATUS_LIST_ACCOUNT } from "core-model";
import { ListAccountContextType, ValidateInforAccount, useCreateListAccountContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CheckBox, InputEditing, RadioGroup, Toast, WapperFocus } from "web-components";
import { SelecBanks, SelectPaymentsMethodContainer } from "web-container";
interface IProps {
    context: any
}
const resolver = classValidatorResolver(ValidateInforAccount)
export const CreateListAccount = observer((props: IProps) => {
    const { t, i18n, ready } = useTranslation("payments", { keyPrefix: "list_account" });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as ListAccountContextType;
    const { data, onSubmit, onClear, onUpdate } = useCreateListAccountContext();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateInforAccount>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })
    useEffect(() => {
        reset(data)
    }, [data])


    const onClose = () => {
        clearError()
        onClear();
        setItemUpdate(undefined);
        setCreate(false);

    }
    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onSubmitData = async () => {
        try {
            if (!await onCheck()) {
                return;
            }
            let res;
            if (itemUpdate) {
                res = await onUpdate();
            } else {
                res = await onSubmit();
            }
            if (res.status) {
                Toast(t("save_success"), 'success');
                onClose()
                onRefresh()
            } else {
                Toast(res.message, 'error');
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    if (data.is_active == undefined) {
        data.is_active = STATUS_LIST_ACCOUNT.ACTIVE
    }
    const radioGroupData = [
        { value: STATUS_ACCOUNT_TYPE.LOCK, label: t("lock") },
        { value: STATUS_ACCOUNT_TYPE.ACTIVE, label: t("active") }
    ]

    return <div className="w-full">
        <div className='w-full px-3 py-[14px] border-b border-gray-100'>
            <span className='font-medium text-llg'>{itemUpdate ? t('update') : t("add")} </span>
        </div>
        <div className="w-2/4 py-4 flex flex-col space-y-2">
            {/* content */}
            <div className="w-full flex flex-row items-start ">
                <span className="w-[200px] flex-none  text-right text-md text-black mr-2">{t("name&number_account")}:</span>
                <div className="w-[calc(100%-133px)]">
                    <WapperFocus className='h-full flex' isFocus={errors.number?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"number"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <InputEditing
                                    value={value}
                                    className=" text-md"
                                    placeholder={t("enter_name&number_account")!}
                                    onChange={onChange}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.number?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.number?.message)}</span>}

                </div>
            </div>
            <div className="w-full flex flex-row items-start ">
                <span className="w-[200px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("bank")}:</span>
                <div className="w-[calc(100%-133px)]">
                    <WapperFocus className='h-full flex' isFocus={errors.banks?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"banks"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelecBanks
                                    label={t('enter_bank') || ''}
                                    placeholder={t('enter_bank') || ''}
                                    onSelect={onChange}
                                    item={value}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.banks?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.banks?.message)}</span>}

                </div>
            </div>
            <div className="w-full flex flex-row items-start ">
                <span className="w-[200px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("account_owner")}:</span>
                <div className="w-[calc(100%-133px)]">
                    <WapperFocus className='h-full flex' isFocus={errors.owner?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"owner"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <InputEditing
                                    value={value}
                                    className="font-normal text-lmd"
                                    placeholder={t("enter_account_owner")!}
                                    onChange={onChange}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.owner?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.owner?.message)}</span>}

                </div>
            </div>
            <div className="w-full flex flex-row items-center ">
                <span className="w-[200px] flex-none  font-normal text-right text-lmd text-black">{t("account_type")}:</span>
                <div className="flex flex-col w-[calc(100%-133px)]">
                    <RadioGroup
                        data={[
                            { value: 1, label: t("personal") },
                            { value: 2, label: t("company") }
                        ]}
                        value={data?.account_type?.id}
                        onChange={(value) => data!.account_type = { id: value, text: value == 1 ? t("personal") || '' : t("company") || '' }}
                    />


                    {errors.account_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.account_type?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-center ">
                <span className="w-[200px] flex-none font-normal text-right text-lmd text-black mr-2">{t("payment_method")}:</span>
                <div className="w-[calc(100%-133px)]">
                    <div className="flex flex-col">
                        <WapperFocus className='h-full flex' isFocus={errors.payment_methods?.errorFocus}>
                            <Controller
                                errorFocus={1}
                                control={control}
                                name={"payment_methods"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <SelectPaymentsMethodContainer
                                        label={t('enter_payment_method') || ''}
                                    />
                                }}
                            />
                        </WapperFocus>

                        {errors.payment_methods?.message &&
                            <div>
                                <div className="w-[200px] mr-2" />
                                <span className=' font-normal text-lsm text-red-300'>{t(errors.payment_methods?.message)}</span>
                            </div>
                        }
                    </div>

                </div>
            </div>

            <div className="w-full flex flex-row items-center">
                <span className="w-[200px] flex-none  font-normal text-right text-md text-black mr-2">{t("status")}:</span>
                <RadioGroup
                    primary
                    onChange={(value) => data.is_active = value}
                    value={data.is_active}
                    data={radioGroupData}
                />
            </div>
            <div className="w-[200px] flex-none  flex flex-row justify-start ">
                <span className="w-[200px] font-normal text-end  text-md text-black mb-1">{t("notes")}:</span>
            </div>
            <div className="w-full flex flex-row justify-end ">
                <textarea
                    value={data.description || ""}
                    onChange={(e) => { data.description = e.target.value }}
                    className=' focus:border-none border border-gray-200 w-[calc(100%-151px)] h-[120px] px-3 py-[10px] resize-none'
                    placeholder={"Nhập ghi chú"}
                />
            </div>
            <div className="pl-3">
                <CheckBox
                    primary
                    size="xs"
                    label={t("default_account")!}
                    checked={data.is_default}
                    onChange={(value) => data.is_default = value}
                />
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


const CheckBoxGrop = ({ data, onChange }) => {
    return (
        <input type="checkbox" checked={data} onChange={onChange} />
    )
}