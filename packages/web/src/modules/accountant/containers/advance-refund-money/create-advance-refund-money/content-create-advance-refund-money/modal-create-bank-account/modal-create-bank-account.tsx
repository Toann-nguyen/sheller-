import { Modal } from "antd"
import { useCreateBankAccountStaff } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, CheckBox, IconBase, InputEditing, RadioGroup, Toast } from "web-components"
import { SelecBanks } from "web-container"
import './modal-create-bank-account.css'

interface IProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    getDetailBankAccount?: () => void;
}

export const ModalCreateBankAccount = observer(({ open, setOpen, getDetailBankAccount }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });


    return (
        <Modal
            closable={false}
            open={open !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-create-bank-account"
        >
            <ContentModal
                setOpen={setOpen}
                getDetailBankAccount={getDetailBankAccount}
            />
        </Modal>
        //
    )
})

const ContentModal = observer(({ setOpen, getDetailBankAccount }) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });

    const { data, onSubmit, onClear } = useCreateBankAccountStaff();

    const onClose = () => {
        setOpen(false)
        onClear()
    }

    const onComplete = async () => {
        try {
            showLoading()
            const res = await onSubmit()
            if (res.status) {
                Toast(res.message, 'success')
                await getDetailBankAccount()
                onClose()
            } else {
                Toast(res.message, 'error')
            }
            hideLoading()
        } catch (error) {
            console.error(error)
            hideLoading()
        }
    

    }
    return (
        <div className='flex flex-col w-full h-ful'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('add_account')}</span>
                <div onClick={() => setOpen(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full py-4 px-3 flex flex-col space-y-2">
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[100px] flex-none  text-right text-md text-black mr-2">{t("number_account")}:</span>
                    <div className="w-full">
                        <InputEditing
                            value={data.account_number}
                            className=" text-md"
                            placeholder={t("enter_account_number")!}
                            onChange={value => data.account_number = value}
                        />
                        {/* {errors.number?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.number?.message)}</span>} */}

                    </div>
                </div>
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("bank")}:</span>
                    <div className="w-full">
                        <SelecBanks
                            label={t('enter_bank') || ''}
                            placeholder={t('enter_bank') || ''}
                            onSelect={item => data.banks = item}
                            item={data.banks}
                        />

                        {/* {errors.banks?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.banks?.message)}</span>} */}

                    </div>
                </div>
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[100px] flex-none  font-normal text-right text-lmd text-black mr-2">{t("account_owner")}:</span>
                    <div className="w-full">
                        <InputEditing
                            value={data.account_name}
                            className="font-normal text-lmd"
                            placeholder={t("enter_account_owner")!}
                            onChange={value => data.account_name = value}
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
                            value={data?.is_active}
                            onChange={(value) => data.is_active = value}
                        />


                        {/* {errors.account_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.account_type?.message)}</span>} */}
                    </div>
                </div>

                <div className="w-[100px] flex-none  flex flex-row justify-start ">
                    <span className="w-[100px] font-normal text-end  text-md text-black mb-1">{t("notes")}:</span>
                </div>
                <div className="w-full flex flex-row justify-end ">
                    <textarea
                        value={data.note || ""}
                        onChange={(e) => { data.note = e.target.value }}
                        className=' focus:border-none border border-gray-200 w-[calc(100%-100px)] h-[120px] px-3 py-[10px] resize-none'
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
    )
})