import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
import { AccountTransferMoneyModel, BanksModel, PaymentMethodInPaymenOrderType, TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_STATUS, TRANSFER_WITHDRAWAL_MONEY_TYPE } from "core-model"
import { useCreatePaymentOrderBillContext, useCreateTransferWithdrawalMoneyContext } from "core-modules"
import { observer } from "mobx-react"
import { useCallback, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { ListSourceAccountTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/list-source-account-transfer-withdrawal-money"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, IconBase, ImageView, Toast } from "web-components"

export const PaymentOrderTransferMoneyContentRight = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const { data, initData } = useCreatePaymentOrderBillContext()
    const { onCreateTrnasferExpenseBillQuick, clearData: cleardataCreate, data: dataCreate } = useCreateTransferWithdrawalMoneyContext();

    const onSubmit = async () => {
        showLoading()
        const res = await onCreateTrnasferExpenseBillQuick()
        if (res.status) {
            Toast(res.message || "", "success")
            initData()
            onClose()
        } else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    const mappingToBankModel = (item?: AccountTransferMoneyModel) => {
        let newData = new BanksModel();
        newData.id = item?.vietqr_bank_id as number;
        newData.name = item?.bank_name;
        newData.bin = item?.bank_bin;
        newData.logo = item?.bank_logo;

        return newData;
    };

    const mappingReceiverInformation = (type, item?: any) => {
        let newData = Object.assign(new AccountTransferMoneyModel(), item);
        newData.type = TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL;
        return newData;
    }

    const onMappingData = useCallback(() => {
        dataCreate.type = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
        dataCreate.status = TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED;
        dataCreate.code = data.detailExpenseBill?.code;
        dataCreate.expense_sheet_id = data.detailExpenseBill?.id;
        dataCreate.expanse_sheets = data.detailExpenseBill;
        dataCreate.amount = data.detailExpenseBill?.amount ? String(data.detailExpenseBill?.amount) : "0";
        dataCreate.bank = mappingToBankModel(data.receiver_bank_account);
        dataCreate.owner = data.receiver_bank_account?.owner;
        dataCreate.account_number = data.receiver_bank_account?.number;
        dataCreate.fee = "0"; // Phí chuyển
        dataCreate.content = data.detailExpenseBill?.descriptions;
        dataCreate.destination_account = data.receiver_bank_account;
        dataCreate.receiver_information = mappingReceiverInformation(data.receiverInformation.payment_order_receipt_type, data.receiver_info);

    }, [JSON.stringify(data), JSON.stringify(data.detailExpenseBill), JSON.stringify(dataCreate)]);

    const onClose = () => {
        cleardataCreate()
        data.isOpenModalTransferBill = false
    }

    useEffect(() => {
        onMappingData();
    }, [onMappingData]);
    return (
        <div className="w-1/3 h-full flex flex-col text-gray-900 ">
            <div className="px-3 py-2.5 bg-gray-50 w-full">
                <span className="text-llg font-medium">{t("transfer_money")}</span>
            </div>
            <div className="p-3 flex flex-col gap-1 overflow-y-auto">
                <div className="flex items-center gap-1 text-md">
                    <span>{t("expenditure_bill")}:</span>
                    <span className="">#{dataCreate?.expanse_sheets?.code}</span>
                </div>
                <div className="flex items-center gap-1 text-md">
                    <span>{t("amount")} ({CURRENCY_MONEY.VND}):</span>
                    <span className="">{currencyFormat(Number(dataCreate?.amount))}</span>
                </div>
                <div className="flex items-center gap-1 text-md">
                    <span className="flex-none">{t("transfer_content")}:</span>
                    <span className="line-clamp-1 w-full">{dataCreate?.content}</span>
                </div>
                {data?.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_CASH &&
                    <div className="flex items-center gap-1 text-md">
                        <span>Hình thức thanh toán:</span>
                        <span className="">{t('cash')}</span>
                    </div>
                }
                {data?.payment_method_type === PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER &&
                    <div className="flex flex-col mt-2 gap-2">
                        <span className="text-lmd font-medium">{t("receiver_account")}:</span>
                        <div className="bg-gray-50 rounded-sm w-[335px] h-[50px] flex items-center justify-between gap-2 p-3">
                            <div className="flex items-center gap-2">
                                <ImageView src={dataCreate?.destination_account?.bank_logo} className="bg-white border border-gray-100  px-0.5 py-1 w-[78px] h-[34px] object-cover" />
                                <div className="flex flex-col gap-1">
                                    <span className="text-lmd font-medium text-gray-900">{dataCreate?.destination_account?.owner}</span>
                                    <span className="text-lmd text-gray-500">{dataCreate?.destination_account?.number}</span>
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
                    onClick={() => { onSubmit() }}
                    size="small"
                />
            </div>
        </div>

    )
})
