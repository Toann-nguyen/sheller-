import { Modal } from "antd"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
import { ADVANCE_REFUND_MONEY_TYPE } from "core-model"
import { useCreateAdvanceRefundMoneyContext, useCreateTransferWithdrawalMoneyContext, useManagementAdvanceMoneyContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ListSourceAccountTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/list-source-account-transfer-withdrawal-money"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, IconBase, ImageView, Toast } from "web-components"
const {confirm} = Modal

export const AdvanceTransferMoneyContentRight = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const { itemUpdate, setOpenModalTransferMoney, setItemUpdate } = useManagementAdvanceMoneyContext()
    const { clearData } = useCreateAdvanceRefundMoneyContext()
    const { onCreateTransferMoneyForAdvance, clearData: clearDataTransfer } = useCreateTransferWithdrawalMoneyContext();

    const onSubmit = async () => {
        showLoading()
        const rs = await onCreateTransferMoneyForAdvance()
        if (rs.status) {
            setItemUpdate({ ...itemUpdate, expense_sheet: {
                ...itemUpdate?.expense_sheet,
                money_transfer: {
                    id: 99999
                }
            } })
            Toast(rs.message || "", "success")
            // clearData()
            clearDataTransfer()
            setOpenModalTransferMoney(false)
        } else {
            Toast(rs.message || "", "error")
        }
        hideLoading()
    }

    const onClose = () => {
        setOpenModalTransferMoney(false)
        clearData()
        clearDataTransfer()
    }

    const onConfirm = () => {
        confirm({
            style: {zIndex: 9999999},
            title: t("warning")!,
            icon: <IconBase icon={"warning"} />,
            content: t("are_you_sure_to_transfer_money")!,
            onOk() {
                onSubmit()
            },
            onCancel() {
                
            }
            }
        )
    }

    return (
        <div className="w-full h-full flex flex-col text-gray-900 ">
            <div className="px-3 py-2.5 bg-gray-50 w-full">
                <span className="text-llg font-medium">{t("transfer_money")}</span>
            </div>
            <div className="p-3 flex flex-col gap-1 overflow-y-auto">
                <div className="flex items-center gap-1 text-md">
                    <span>{t("expenditure_bill")}:</span>
                    <span className="">#{itemUpdate?.expense_sheet?.code}</span>
                </div>
                <div className="flex items-center gap-1 text-md">
                    <span>{t("amount")} ({CURRENCY_MONEY.VND}):</span>
                    <span className="">{currencyFormat(Number(itemUpdate?.amount))}</span>
                </div>
                <div className="flex items-center gap-1 text-md">
                    <span className="flex-none">{t("transfer_content")}:</span>
                    <span className="line-clamp-1 w-full">{itemUpdate?.content}</span>
                </div>
                {itemUpdate?.type === ADVANCE_REFUND_MONEY_TYPE.CASH &&
                    <div className="flex items-center gap-1 text-md">
                        <span>{t('payment_method')}:</span>
                        <span className="">{t('cash')}</span>
                    </div>
                }
                {itemUpdate?.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER &&
                    <div className="flex flex-col mt-2 gap-2">
                        <span className="text-lmd font-medium">{t("receiver_account")}:</span>
                        <div className="bg-gray-50 rounded-sm w-[335px] h-[50px] flex items-center justify-between gap-2 p-3">
                            <div className="flex items-center gap-2">
                                <ImageView src={itemUpdate?.receiver_bank_account?.bank_logo} className="bg-white border border-gray-100  px-0.5 py-1 w-[78px] h-[34px] object-cover" />
                                <div className="flex flex-col gap-1">
                                    <span className="text-lmd font-medium text-gray-900">{itemUpdate?.receiver_bank_account?.owner}</span>
                                    <span className="text-lmd text-gray-500">{itemUpdate?.receiver_bank_account?.number}</span>
                                </div>
                            </div>
                            <IconBase icon="bankaccountsystem-outline" size={44} color="#03703C21" />
                        </div>
                    </div>
                }
                <div className="flex flex-col mt-2 gap-2">
                    <span className="text-lmd font-medium">{t("source_account")}:</span>
                    {/* <ListSourceAccountAdvanceMoney value={itemUpdate?./> */}
                    <ListSourceAccountTransferWithdrawalMoney classNameContainer="h-auto" />
                </div>
            </div>
            <div className="flex items-center gap-3 justify-end py-2.5 px-3 border-t border-gray-100">
                <ButtonBase
                    className="text-[16px]"
                    label={t("transfer_later")!}
                    template='ActionBase'
                    onClick={() => { onClose() }}
                    size="xs"
                />
                <ButtonBase
                    className="text-[16px]"
                    iconLeft={"arrowright"}
                    label={t("transfer_money")!}
                    template='ActionBlue'
                    onClick={() => { onConfirm() }}
                    size="small"
                />
            </div>
        </div>

    )
})
