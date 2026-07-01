import { Modal } from "antd"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
import { useCreateTransferWithdrawalMoneyContext, useManagementTransferWithdrawMoneyContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ListSourceAccountTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/list-source-account-transfer-withdrawal-money"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, IconBase, ImageView, Toast } from "web-components"
import './modal-create-transfer-withdrawal-money.css'

export const ModalCreateTransferWithdrawalMoney = observer(({ open, setOpen }) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });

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
            className="custome-modal-create-transfer-money"
        >
            <ContentModal
                setOpen={setOpen}
            />
        </Modal>
        //
    )
})

const ContentModal = observer(({ setOpen }) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { data, onSelectRefenecSubject, clearData, onValidate, onCreateTransferMoney } = useCreateTransferWithdrawalMoneyContext();
    const { setCreateOrUpdate, onRefresh } = useManagementTransferWithdrawMoneyContext()
    const onClose = () => {
        clearData()
        setCreateOrUpdate(false)
        setOpen(false)
        onRefresh()
    }

    const onSubmit = async () => {
        try {
            if (!onValidate()) return;
            showLoading()
            const rs = await onCreateTransferMoney();
            if (rs.status) {
                Toast(rs.message || "", "success")
                onClose()
            } else {
                Toast(rs.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='flex flex-col w-full h-ful'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('transfer_money')}</span>
                <button className="h-7 w-7 hover:bg-gray-50 rounded-full" onClick={() => setOpen(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </button>
            </div>
            <div className='flex flex-col gap-1 p-3 w-[100%]'>
                <div className="flex flex-row gap-1 items-center">
                    <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                        {t('bill')}:
                    </span>
                    <span className="">#{data?.code}</span>
                </div>
                <div className="flex flex-col w-[600px] ">
                    <div className="flex flex-row items-center justify-between w-full">
                        <div className="flex items-center gap-1">
                            <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                                {t('price')} {CURRENCY_MONEY.VND}:
                            </span>
                            <div className="">
                                {currencyFormat(Number(data?.amount))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                        {t('transfer_content')}:
                    </span>
                    <span className="line-clamp-1">{data?.content ? data?.content : t("no_content")}</span>
                </div>
                {data?.destination_account?.id && <>
                    <div className="flex items-center pb-1">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('receiver_account')}:
                        </span>
                    </div>
                    <div className="bg-gray-50 rounded-sm w-[335px] h-[50px] flex items-center justify-between gap-2 p-3">
                        <div className="flex items-center gap-2">
                            <ImageView src={data?.destination_account?.bank_logo} className="bg-white border border-gray-100  px-0.5 py-1 w-[78px] h-[34px] object-cover" />
                            <div className="flex flex-col gap-1">
                                <span className="text-lmd font-medium text-gray-900 line-clamp-1">{data?.destination_account?.owner}</span>
                                <span className="text-lmd text-gray-500">{data?.destination_account?.number}</span>
                            </div>
                        </div>
                        <IconBase icon="bankaccountsystem-outline" size={44} color="#03703C21" />
                    </div>
                </>}
                <div className="flex flex-col gap-2 my-1">
                    <span className={`text-lmd w-[120px] flex-none text-gray-900 text-right`}>
                        {t('source_account')}:
                    </span>
                    <ListSourceAccountTransferWithdrawalMoney classNameItem="min-w-[282px] w-[30%]" />
                </div>
            </div>
            <div className={`flex flex-row  gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100 justify-end`}>
                <ButtonBase
                    label={t('close')!}
                    size="xs"
                    template="ActionBase"
                    onClick={() => {
                        onClose()
                    }}
                />
                <ButtonBase
                    type="submit"
                    label={t('confirmation')!}
                    size="xs"
                    iconLeft="complete"
                    template="ActionBlue"
                    onClick={() => {
                        onSubmit()
                    }}
                />
            </div>
        </div>
    )
})