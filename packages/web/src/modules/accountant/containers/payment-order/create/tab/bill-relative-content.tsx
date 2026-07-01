import { CURRENCY_MONEY } from 'core-assets'
import { currencyFormatRound, currencyFormatToInt } from 'core-common'
import { ExpensePrintTemplateModal, SpendingPlanModel } from 'core-model'
import { useCreatePaymentOrderBillContext } from 'core-modules'
import { observer } from 'mobx-react'
import moment from 'moment'
import { useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { onChangeToNumber } from 'web-common'
import { CheckBox, InputEditing } from 'web-components'
import { DropdownSelectExpensePlan } from 'web-container'
import { ModalPreviewExpensediture } from '../../../expenditure/planning-expenditure-tbill/modal-preview-expense/modal-preview-expense'

export const BilRelativeContent = observer(() => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const { data } = useCreatePaymentOrderBillContext()

    const modalPreviewRef = useRef<any>();

    let dataPrint = useMemo(() => {
        let dataPrint: ExpensePrintTemplateModal = {
            header: {
                code: data.detailExpenseBill?.code,
                created_at: data.detailExpenseBill?.payment_at ? moment(data.detailExpenseBill?.payment_at) : moment(),
                amount: data.detailExpenseBill?.amount,
            },
            code: data.detailExpenseBill?.code,
            created_at: moment(data.detailExpenseBill?.payment_at),
            amount: data.detailExpenseBill?.amount,
            order: {
                code: data.detailExpenseBill?.order?.code,
            },
            contract: data.detailExpenseBill?.contract,
            receiver_name: data.detailExpenseBill?.receiver_name,
            descriptions: data.detailExpenseBill?.descriptions,
            receiver_address: data.detailExpenseBill?.receiver_address,
            province: data.detailExpenseBill?.province,
            district: data.detailExpenseBill?.district,
            ward: data.detailExpenseBill?.ward,
            created_by: {
                id: data.detailExpenseBill?.receiver_information?.user_id,
                fullname: data.detailExpenseBill?.receiver_information?.user_name,
            },
            money_account: data.detailExpenseBill?.money_account,
            payment_method: data.detailExpenseBill?.payment_method,
        }
        return dataPrint
    }, [JSON.stringify(data.detailExpenseBill)])

    let senddingStatus = data.expenseSheet?.money_transfer ? 2 : 1
    let returnStatusString = () => {
        switch (senddingStatus) {
            case 1:
                return <span
                    onClick={() => {
                        data.isOpenModalTransferBill = true
                    }}
                    className="text-xs text-blue-500 cursor-pointer">{t("transfer_money")}</span>
            case 2:
                return <span className="text-xs text-green-500">{t("money_transferred")}</span>
            default:
                return null
        }
    }

    const handleSelectSpendingPlan = (value: SpendingPlanModel) => {
        data.spendingPlanSelect = value
        data.money_amount = value.expected_amount ? value.expected_amount.toString() : ""
        data.content = value.descriptions!
    }

    return (
        <div className='flex flex-col p-2 gap-1.5' >
            <div className='flex flex-row items-center gap-2'>
                <div className='min-w-[110px]'>
                    <CheckBox
                        size='xs'
                        primary
                        disabled={data.step > 1}
                        checked={data.isCheckSpendingPlan}
                        label={t("spending_plan") || ""}
                        onChange={() => {
                            data.isCheckSpendingPlan = !data.isCheckSpendingPlan
                        }}
                    />
                </div>
                <div className='w-1/2 flex flex-col gap-2'>
                    {data.isCheckSpendingPlan && <DropdownSelectExpensePlan
                        value={data.spendingPlanSelect}
                        // isFirstSearch={true}
                        disabled={data.step > 1}
                        enter_text={t("select_spending_plan")}
                        onSelect={(value) => {
                            handleSelectSpendingPlan(value)
                        }}
                    />}
                </div>
                {data.error_select_expense_plan && <span className='text-red-300 text-xs'>{t(data.error_select_expense_plan)}</span>}
            </div>
            {data.isCheckSpendingPlan && <div className='flex flex-row items-center gap-2'>
                <div className='min-w-[110px]'>

                </div>
                <div className='w-1/2 flex flex-col gap-2'>
                    {data.spendingPlanSelect &&
                        <button
                            className="text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 bg-gray-50 space-x-1.5 border-b border-gray-100">
                            <div className="flex flex-col space-y-1 items-start w-full ">
                                <div className="flex flex-row space-x-2 items-center justify-between text-gray-900">
                                    <span
                                        className='text-llg font-medium'
                                    >
                                        #{data.spendingPlanSelect?.code}
                                    </span>
                                    <span className="text-llg font-medium">{currencyFormatRound(data.spendingPlanSelect.expected_amount)}</span>
                                </div>
                                <div className="flex text-lmd flex-col items-start w-full text-gray-700 gap-1">
                                    <span>{t("content")}: {data.spendingPlanSelect.descriptions}</span>
                                    <span>{t("spending_deadline")}: {moment(data.spendingPlanSelect?.expected_date).format("DD/MM/YYYY")}</span>
                                    <span>{t("beneficiary")}: {data.spendingPlanSelect.receiver_name}</span>
                                </div>
                            </div>
                        </button>
                    }
                </div>

            </div>}
            <div className='flex flex-row gap-2 items-start'>
                <div className='min-w-[110px] text-right'>
                    <span>{t("amount")} ({CURRENCY_MONEY.VND}):</span>
                </div>

                <div className='flex flex-col gap-2'>
                    <input
                        disabled={data.step > 1}
                        placeholder={t("enter_amount") || ""}
                        className='outline-none border-b border-gray-100'
                        value={currencyFormatRound(data.money_amount)}
                        onChange={(e) => {
                            data.money_amount = onChangeToNumber(currencyFormatToInt(e.target.value))
                        }}
                    />
                    {data.error_enter_money && <span className='text-red-300 text-xs'>{t(data.error_enter_money)}</span>}
                </div>
            </div>
            <div className='flex flex-row gap-2 items-center'>
                <div className='min-w-[110px] text-right'>
                    <span>{t("content")}:</span>
                </div>

                <div className='w-1/2'>
                    <InputEditing
                        placeholder={t("enter_content") || ""}
                        className=''
                        disabled={data.step > 1}
                        value={data.content}
                        onChange={(value) => {
                            data.content = value!
                        }}
                    />
                </div>
            </div>
            {data.step >= 3 && <div className='flex flex-crow items-center gap-2'>
                <div className='min-w-[110px] text-right'>{t("payment_receipt")}:</div>
                <div className='w-1/2 flex flex-row items-center gap-2'>
                    <span className='text-blue-400 cursor-pointer'
                        onClick={() => modalPreviewRef.current.open()}
                    >{data.expenseSheet?.code}</span>
                    {returnStatusString()}
                </div>
            </div>}
            <ModalPreviewExpensediture dataBill={dataPrint} ref={modalPreviewRef} />
        </div>
    )
})
