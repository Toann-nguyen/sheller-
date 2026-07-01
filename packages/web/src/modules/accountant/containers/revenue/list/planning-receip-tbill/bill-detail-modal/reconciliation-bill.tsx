import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { AccountantBillConfirmType, BILL_RECONCIALIATION_FAIL_REASON, REFFERENCE_RECEIPT_TYPE } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { ACCCOUNTING_CATEGORY_TYPE, ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT, CategoryInBillDetail } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { ItemContractAlocation } from "src/modules/accountant/components/income-planning/item-contract-allocation";
import { ItemOrderAllocation } from "src/modules/accountant/components/income-planning/item-order-allocation";
import { Colors } from "web-assets";
import { onChangeToNumber } from "web-common";
import { CheckBox, DatePickerAnt, IconBase, RadioGroup } from "web-components";
import { DropdownSelectAccountingCategory } from "web-container";
import { ModalSelectBankAccount } from "../modal-select-bank-account/modal-select-bank-account";
interface IProps {
}
export const ReconciliationBill = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, onReconciliation } = usePlanningReceiptBillDetailContext();
    const [type, setType] = useState();
    const modalBankRef = useRef<any>(null)
    const { sessionStore, cacheStore } = useCoreStores();

    const addAllovation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        if (category) {
            newAlocation = { ...newAlocation, ...category }
        }
        data.billDetail?.category?.push(newAlocation)
    }

    const contractAllocation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        newAlocation.orderList = data.billDetail?.contract?.order ? data.billDetail?.contract?.order : []
        data.billDetail?.category?.push(newAlocation)
    }

    const removeAllocation = (value) => {
        data.billDetail!.category = data.billDetail?.category?.filter(el => el.uuid != value.uuid)
    }

    const dataReconfirmReason = [
        {
            label: t("incorrect_amount")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_CORRECT_AMOUNT
        },
        {
            label: t("incorrect_account")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_CORRECT_ACCOUNT
        },
        {
            label: t("other")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.OTHER
        },
    ]
    const dataConFirmFail = [
        {
            label: t("no_payment_at_account")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_RECEIVED_ANY_MONEY
        },
        {
            label: t("insufficient_information_for_reconciliation")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.NOT_ENOUGH_INFO
        },
        {
            label: t("other")!,
            type: BILL_RECONCIALIATION_FAIL_REASON.OTHER
        },
    ]

    const returnCategoriesParentId = () => {
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            return ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT.CONTRACT
        }
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER) {
            return ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT.ORDER
        }
        return undefined
    }



    const addCategory = (category) => {
        let newCategory = { ...new CategoryInBillDetail(), ...category }
        data.billDetail?.category?.push(newCategory)
    }

    return <div className="w-full h-full overflow-y-auto flex flex-col text-gray-900">
        <div className="h-10 w-full flex-none bg-gray-50 flex flex-row items-center px-3">
            <span className=" text-llg font-medium">{t('reconciliation')}</span>
        </div>
        <div className="p-3 flex flex-col border-b border-gray-100 space-y-3">
            <div className="bg-gray-50 rounded flex flex-col px-3 py-2 space-y-2">
                <span className="text-lmd font-medium">{t("request_confirmation")}</span>
                <div className="text-lmd flex flex-row justify-between">
                    <span className="">{t("money_sale_confirm")}:</span>
                    <span className="">{currencyFormat(Number(data.billDetail?.income_sheet_tmp?.sales_receipt))} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="text-lmd flex flex-row justify-between">
                    <span className="">{t("sale_staff")}:</span>
                    <span className="">{data.billDetail?.income_sheet_tmp?.payer_information?.collecter_name}</span>
                </div>
                <div className="text-lmd flex flex-row justify-between">
                    <span className="">{t("payer_name")}:</span>
                    <span className="">{data.billDetail?.income_sheet_tmp?.payer_name}</span>
                </div>
                <div className="text-lmd flex flex-row justify-between">
                    <span className="">{t("payment_date_by_sale")}:</span>
                    <span className="">{data.billDetail?.income_sheet_tmp?.sales_receipt_at ? moment(data.billDetail?.income_sheet_tmp?.sales_receipt_at).format('DD/MM/YYYY') : ""}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                <span className="font-medium text-lmd">{t("payment_method")}</span>
                <BankAccountItem
                    moneyAccountId={Number(data.billDetail?.income_sheet_tmp?.money_account?.id)}
                    paymentMethodId={Number(data.billDetail?.income_sheet_tmp?.payment_method?.id)}
                />
            </div>
        </div>
        <div className="flex flex-col p-3 space-y-3">
            <span className="text-lmd font-medium">{t("confirm")}:</span>
            <div className="">
                <RadioGroup
                    primary
                    value={data.billDetail?.accoutantConfirmType}
                    size="xs"
                    onChange={(value) => {
                        data.billDetail!.accoutantConfirmType = value;
                        data.billDetail!.select_confirm_reason = []
                    }}
                    data={[
                        { label: t('pay_full_correct'), value: AccountantBillConfirmType.PAY_FULL_CORRECT },
                        { label: t('reconfirm'), value: AccountantBillConfirmType.RECONFIRM },
                    ]}
                />
            </div>

        </div>
        {data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.PAY_FULL_CORRECT &&
            <div className="flex flex-col space-y-3 px-3">
                <div className="bg-gray-50 rounded flex flex-col space-y-2 p-3">
                    <div className="flex flex-row text-lmd justify-between">
                        <span>{t("accountant")}: </span>
                        <span className="">{data.billDetail?.controller.fullname}</span>
                    </div>
                    <div className="flex flex-row text-lmd items-center justify-between">
                        <span className="flex-none">{t("real_amount")}:</span>
                        <span>{currencyFormat(Number(data.billDetail?.real_bill_amount))}</span>
                    </div>
                    <div className="flex flex-row text-lmd items-center justify-between">
                        <span className="flex flex-none">{t("real_payment_date")}:</span>
                        <div className=" border-b flex justify-end">
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                value={data.billDetail?.collected_date ? moment(data.billDetail?.collected_date) : undefined}
                                onChange={(value) => data.billDetail!.collected_date = value}
                                className="bg-transparent p-0"
                                clearIcon={false}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col text-lmd space-y-5">
                        <span>{t("money_account")}:</span>
                        <BankAccountItem
                            moneyAccountId={Number(data.billDetail?.income_sheet_tmp?.money_account?.id)}
                            paymentMethodId={Number(data.billDetail?.income_sheet_tmp?.payment_method?.id)}
                            shade="medium" />
                    </div>
                    <div className="flex flex-row justify-between text-lmd">
                        <span>{t("discrepancy")}: </span>
                        <span>{currencyFormat(Number(data.billDetail?.real_bill_amount) - Number(data.billDetail.income_sheet_tmp?.amount))}</span>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 pb-3">
                    <div className="flex flex-row items-center">
                        <CheckBox
                            size="xs"
                            primary
                            checked={data.billDetail?.isAllocation}
                            onChange={() => data.billDetail!.isAllocation = !data.billDetail!.isAllocation}
                        />
                        <span className="text-md">{t("revenue_allocation")}</span>
                    </div>
                    {data.billDetail?.isAllocation && <>
                        <div className="text-md font-medium">{t("revenue_allocation")}</div>
                        <div className="flex flex-col">
                            <div className="w-1/2 flex flex-row justify-between bg-gray-50 p-2">
                                <span className="text-lmd">{CURRENCY_MONEY.VND}</span>
                                <span className="text-lmd">{currencyFormat(Math.round(Number(data.billDetail?.real_bill_amount)))}</span>
                            </div>
                            <div className="flex flex-col pl-2">
                                {(data.billDetail.contract_id || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) && data.billDetail?.category?.map((item, index) => (
                                    <div className="flex flex-row text-lmd" key={index}>
                                        <ItemContractAlocation
                                            index={index}
                                            lastIndex={data.billDetail!.category!.length - 1}
                                            type={ACCCOUNTING_CATEGORY_TYPE.REVENUE}
                                            categoryParentId={returnCategoriesParentId()}
                                            excludeIds={data.billDetail?.category?.map(x => x.orderSelect?.id!) || []}
                                            onRemove={(value) => removeAllocation(value)}
                                            item={item} />
                                    </div>
                                ))}
                                {(data.billDetail.order_id || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) && data.billDetail?.category?.map((item, index) => (
                                    <div className="flex flex-row text-lmd" key={index}>
                                        <div className="flex flex-col">
                                            <div className="w-5  border-l border-b flex-1 border-gray-200 ">
                                            </div>
                                            <div className={classNames("w-5 flex-1 border-gray-200",
                                                { "border-l": index != (data.billDetail!.category!.length - 1) },
                                                { "border-none": index == (data.billDetail!.category!.length - 1) }
                                            )}>
                                            </div>
                                        </div>
                                        <div className="pt-2">
                                            <ItemOrderAllocation
                                                categoryParentId={returnCategoriesParentId()}
                                                onRemove={(value) => removeAllocation(value)}
                                                item={item} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {(data.billDetail.contract_id || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) && <div
                                onClick={() => {
                                    contractAllocation()
                                }}
                                className="cursor-pointer flex flex-row items-center space-x-2 py-2">
                                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                                <span className="text-lmd text-blue-400">{t("add_allocation")}</span>
                            </div>}
                            {(data.billDetail.order_id || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER || data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) &&
                                <div className="py-2">
                                    <DropdownSelectAccountingCategory
                                        exclude_ids={data.billDetail?.category?.map(x => x.id!) || []}
                                        type={ACCCOUNTING_CATEGORY_TYPE.REVENUE}
                                        showButtonAdd={true}
                                        categoryParentId={returnCategoriesParentId()}
                                        addButtonLabel={t("add_allocation") || ""}
                                        onSelect={(category) => addAllovation(category)}
                                    />
                                </div>
                            }
                        </div>
                    </>}
                    {data?.billDetail?.errorAllocation && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocation)}</span>}
                    {data?.billDetail?.errorAllocationAmountToOrder && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocationAmountToOrder)}</span>}
                    {data?.billDetail?.errorAllocationAmountToContract && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocationAmountToContract)}</span>}
                </div>
            </div>
        }
        {data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.RECONFIRM &&
            <div className="flex flex-col space-y-3 px-1 w-full">
                <div className="bg-gray-50 rounded flex flex-col space-y-2 p-3 text-lmd border border-red-300">
                    <span>{t("reason")}:</span>
                    <div className="grid grid-cols-2">
                        {dataReconfirmReason.map((item, index) => (
                            <CheckBox
                                key={index}
                                checked={data.billDetail?.select_confirm_reason.includes(item.type)}
                                onChange={() => {
                                    if (data.billDetail?.select_confirm_reason.includes(item.type)) {
                                        data.billDetail!.select_confirm_reason = data.billDetail?.select_confirm_reason.filter(x => x != item.type)
                                    } else {
                                        data.billDetail!.select_confirm_reason.push(item.type)
                                    }
                                }}
                                label={item.label} size="xs" primary />
                        ))}
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="flex-none">{t("accountant")}:</span>
                        <span>{data.billDetail.controller.fullname}</span>
                    </div>
                    <div className="flex flex-row w-full items-center justify-between">
                        <span className="flex-none">{t("real_amount")}:</span>
                        <input
                            className="w-1/2 border-b border-gray-200 focus:outline-none text-right bg-transparent placeholder-gray-500"
                            value={currencyFormat(Number(data.billDetail?.real_bill_amount)) || ""}
                            onChange={(e) => data.billDetail!.real_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                            placeholder={t("enter_real_amount") || ""}
                        />
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="flex-none">{t("real_payment_date")}:</span>
                        <div className="w-1/2 border-b ">
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                value={data.billDetail?.collected_date ? moment(data.billDetail?.collected_date) : undefined}
                                onChange={(value) => data.billDetail!.collected_date = value}
                                inputClassName="bg-transparent border-none text-right"
                                clearIcon={false}
                                className="p-0"
                            />
                        </div>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <span className="">{t("payment_method")}:</span>
                        <button
                            onClick={() => modalBankRef.current.open()}
                            className=" text-blue-300">
                            {data.billDetail?.money_account_id ? t("change") : t("select")}
                        </button>
                    </div>
                    {data.billDetail?.money_account_id && <BankAccountItem shade="medium"
                        moneyAccountId={data.billDetail?.money_account_id}
                        paymentMethodId={data.billDetail?.payment_method_id}
                    />}
                    <ModalSelectBankAccount
                        onSelect={({ account, payement }) => {
                            data.billDetail!.money_account_id = account.id
                            data.billDetail!.payment_method_id = payement.id
                            // data.billDetail!.payment_method = payement
                        }}
                        ref={modalBankRef} />
                    <div className="flex flex-row justify-between items-center">
                        <span>{t("discrepancy")}:</span>
                        <span>{currencyFormat(Number(data.billDetail?.real_bill_amount) - Number(data.billDetail.income_sheet_tmp?.amount))}</span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <span className="flex-none">{t("confirm_message")}:</span>
                        <textarea
                            value={data.billDetail?.confirm_mesage}
                            onChange={(e) => data.billDetail!.confirm_mesage = e.target.value}
                            className="border p-2 rounded focus:outline-none w-full bg-transparent"
                            placeholder={t("enter_confirm_message")!}
                        />
                    </div>
                    {data?.billDetail.errorConfirmMessage && <span className="text-red-500 text-md">{t(data?.billDetail.errorConfirmMessage)}</span>}
                </div>
            </div>
        }

        {data.billDetail?.accoutantConfirmType === AccountantBillConfirmType.REJECT &&
            <div className="flex flex-col px-1">
                <div className="bg-gray-50 border-red-300 border rounded flex flex-col space-y-2 px-3 py-2">
                    <span>{t("reason")}:</span>
                    <div className="grid grid-cols-1 -mx-2">
                        {dataConFirmFail.map((item, index) => (
                            <CheckBox
                                key={index}
                                checked={data.billDetail?.select_confirm_reason.includes(item.type)}
                                onChange={() => {
                                    if (data.billDetail?.select_confirm_reason.includes(item.type)) {
                                        data.billDetail!.select_confirm_reason = data.billDetail?.select_confirm_reason.filter(x => x != item.type)
                                    } else {
                                        data.billDetail!.select_confirm_reason.push(item.type)
                                    }
                                }}
                                label={item.label} size="xs" primary />
                        ))}
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <span className="flex-none">{t("accountant")}: {data.billDetail.controller.fullname}</span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <span className="flex-none">{t("confirm_message")}:</span>
                        <textarea
                            value={data.billDetail?.confirm_mesage}
                            onChange={(e) => data.billDetail!.confirm_mesage = e.target.value}
                            className="border p-2 rounded focus:outline-none w-full bg-transparent"
                            placeholder={t("enter_confirm_message")!}
                        />
                    </div>
                    {data?.billDetail.errorConfirmMessage && <span className="text-red-500 text-md">{t(data?.billDetail.errorConfirmMessage)}</span>}
                </div>
            </div>
        }
    </div>
})