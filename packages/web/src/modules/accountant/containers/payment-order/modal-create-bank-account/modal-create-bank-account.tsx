import { Modal } from "antd"
import { BANK_ACCOUNT_TYPE, DataBankAccountCreateState } from "core-model"
import { BankAccountAPI } from "core-server"
import { OBJECT_TYPE_BANK_ACCOUNT } from "core/src/models/bank-account-model"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, CheckBox, IconBase, InputEditing, RadioGroup, Toast } from "web-components"
import { SelecBanks } from "web-container"
import './modal-create-bank-account.css'

interface IProps {
    open: boolean;
    object_id: number;
    object_type: OBJECT_TYPE_BANK_ACCOUNT;
    setOpen: (value: boolean) => void;
    trigger: (id?: number) => void;
}

export const ModalCreateBankAccount = observer(({
    open,
    setOpen,
    trigger,
    object_id,
    object_type }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    const [provider, setProvider] = useState(new DataBankAccountCreateState())

    const onClose = () => {
        setOpen(false)
    }

    const onComplete = async () => {
        showLoading()
        // let pass = await checkInput()
        let params = {
            account_number: provider.account_number,
            account_name: provider.account_name,
            account_type: provider.account_type,
            bank_id: provider?.banks?.id,
            bank_name: provider?.banks?.name,
            bank_code: provider?.banks?.code,
            bank_bin: provider?.banks?.bin,
            bank_short_name: provider?.banks?.shortName,
            bank_logo: provider?.banks?.logo,
            bank_transfer_supported: provider?.banks?.transferSupported,
            bank_lookup_supported: provider?.banks?.lookupSupported,
            object_type: object_type,
            object_id: object_id
        }
        const res = await BankAccountAPI.createBankAccount(params)
        if (res.Status) {
            Toast(res.Message, 'success')
            trigger(res.Data.data.id)
            setOpen(false)
        } else {
            Toast(res.Message, 'error')
        }
        hideLoading()
    }

    return (
        <Modal
            closable={false}
            open={open !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            width={900}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="modal-add-new-bank-account"
        >
            <div className='flex flex-col w-full h-ful'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('add_account')}</span>
                    <div onClick={() => setOpen(false)}>
                        <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                    </div>
                </div>
                <div className="w-full py-4 px-3 flex flex-col space-y-2">
                    <div className="w-full flex flex-row items-center ">
                        <span className="w-[100px] flex-none  text-right text-md text-black mr-2">{t("number_account")}:</span>
                        <div className="w-full">
                            <InputEditing
                                value={provider.account_number}
                                className=" text-md"
                                placeholder={t("enter_account_number")!}
                                onChange={value => provider.account_number = value}
                            />
                            {/* {errors.number?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.number?.message)}</span>} */}

                        </div>
                    </div>
                    <div className="w-full flex flex-row items-center ">
                        <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("bank")}:</span>
                        <div className="w-full">
                            <SelecBanks
                                label={t('enter_bank') || ''}
                                placeholder={t('enter_bank') || ''}
                                onSelect={item => provider.banks = item}
                                item={provider.banks}
                            />

                            {/* {errors.banks?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.banks?.message)}</span>} */}

                        </div>
                    </div>
                    <div className="w-full flex flex-row items-center ">
                        <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("account_owner")}:</span>
                        <div className="w-full">
                            <InputEditing
                                value={provider.account_name}
                                className="font-normal text-lmd"
                                placeholder={t("enter_account_owner")!}
                                onChange={value => provider.account_name = value}
                            />
                            {/* {errors.owner?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.owner?.message)}</span>} */}

                        </div>
                    </div>
                    <div className="w-full flex flex-row items-center ">
                        <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black">{t("status")}:</span>
                        <div className="flex flex-col w-full">
                            <RadioGroup
                                data={[
                                    { value: 1, label: t("active") },
                                    { value: 2, label: t("inactive") }
                                ]}
                                value={provider?.is_active}
                                onChange={(value) => provider.is_active = value}
                            />

                            {/* {errors.account_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.account_type?.message)}</span>} */}
                        </div>
                    </div>
                    <div className="w-full flex flex-row items-center ">
                        <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black">{t("type")}:</span>
                        <div className="flex flex-col w-full">
                            <RadioGroup
                                data={[
                                    { value: BANK_ACCOUNT_TYPE.PERSONAL, label: t("personal") },
                                    { value: BANK_ACCOUNT_TYPE.COMPANY, label: t("company") }
                                ]}
                                value={provider?.account_type}
                                onChange={(value) => provider.account_type = value}
                            />

                            {/* {errors.account_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.account_type?.message)}</span>} */}
                        </div>
                    </div>

                    <div className="w-[100px] flex-none  flex flex-row justify-start ">
                        <span className="w-[100px] font-normal text-end  text-md text-black mb-1">{t("notes")}:</span>
                    </div>
                    <div className="w-full flex flex-row justify-end ">
                        <textarea
                            value={provider.note || ""}
                            onChange={(e) => { provider.note = e.target.value }}
                            className='outline-none border border-gray-200 w-[calc(100%-100px)] h-[120px] px-3 py-[10px] resize-none'
                            placeholder={"Nhập ghi chú"}
                        />
                    </div>
                    <div className="pl-3">
                        <CheckBox
                            primary
                            size="xs"
                            label={t("default_account")!}
                            checked={provider.is_default ? true : false}
                            onChange={(value) => provider.is_default = value}
                        />
                    </div>
                </div>
                <div className={`flex flex-row  gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100 justify-end`}>

                    <ButtonBase
                        label={t('cancel')!}
                        size="xs"
                        template="ActionBase"
                        onClick={() => {
                            onClose()
                        }}
                    />
                    <ButtonBase
                        type="submit"
                        label={t('add_account')!}
                        size="xs"
                        iconLeft="complete"
                        template="ActionBlue"
                        onClick={() => {
                            onComplete()
                        }}
                    />
                </div>
            </div>
        </Modal>
        //
    )
})
