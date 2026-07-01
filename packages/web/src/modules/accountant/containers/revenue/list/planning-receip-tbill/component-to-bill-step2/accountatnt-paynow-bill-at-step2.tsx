import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { REFFERENCE_RECEIPT_TYPE } from "core-model";
import { useCreateReceiptBillsContext } from "core-modules";
import { ACCCOUNTING_CATEGORY_TYPE, ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT, CategoryInBillDetail } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { ItemContractAlocation } from "src/modules/accountant/components/income-planning/item-contract-allocation";
import { ItemOrderAllocation } from "src/modules/accountant/components/income-planning/item-order-allocation";
import { Colors } from "web-assets";
import { firstLetterUppercase } from "web-common";
import { CheckBox, DatePickerAnt, IconBase, InputEditing } from "web-components";
import { DropdownSelectAccountingCategory } from "web-container";
import { ModalSelectBankAccount } from "../modal-select-bank-account/modal-select-bank-account";
interface IProps {
}
export const AccountPaynowBillStep2 = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = useCreateReceiptBillsContext()
    const modalBankRef = useRef<any>(null)

    const addAllovation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        if (category) {
            newAlocation = { ...newAlocation, ...category }
        }
        data.collection.category?.push(newAlocation)
    }
    const contractAllocation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        newAlocation.orderList = data.collection.contract?.order || []
        data.collection.category?.push(newAlocation)
    }

    const removeAllocation = (value) => {
        data.collection.category = data.collection.category?.filter(el => el.uuid != value.uuid)
    }

    const returnCategoriesParentId = () => {
        if (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            return ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT.CONTRACT
        }
        if (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER) {
            return ACCOUNTING_RECEIPT_CATEGORY_SYSTEM_DEFAULT.ORDER
        }
        return undefined
    }


    return <div className="w-full h-full flex flex-col text-gray-900 overflow-y-auto">
        <div className="h-10 w-full flex-none bg-gray-50 flex flex-row items-center px-3 justify-between">
            <span className=" text-llg font-medium">{t('payoff')}</span>
            <div className="flex flex-row space-x-2 items-center">
                <div className="rounded-[999px] w-5 h-5 flex flex-col items-center justify-center text-sm  px-2 bg-purple-400 text-white">
                    <span>{firstLetterUppercase(data.collection?.collecter.fullname)}</span>
                </div>
                <span className=" text-llg font-medium">{data.collection?.collecter.fullname}</span>
            </div>
        </div>
        <div className="px-3 py-3 flex flex-col space-y-2 text-lmd">
            <div className={classNames(
                "flex flex-row items-center space-x-2",
            )}>
                <span className="flex-none font-medium">{t("amount_received")}:</span>
                <div className="flex flex-row w-full">
                    <span>{currencyFormat(Number(data.collection?.real_bill_amount))}</span>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none font-medium">{t("pay_date")}:</span>
                <div className="flex flex-row w-full">
                    <div className="w-1/2">
                        <DatePickerAnt
                            disabled
                            format="DD/MM/YYYY"
                            inputClassName="text-left placeholder-gray-500 bg-transparent"
                            value={data.collection!.collected_date ? moment(data.collection?.collected_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(values) => data.collection!.collected_date = values}
                            clearIcon={false}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("payer")}:</span>
                <InputEditing
                    disabled
                    placeholder={t("enter_payer") || ""}
                    onChange={(value) => { data.collection.payerInformation.name = value! }}
                    value={data.collection.payerInformation?.name}
                />
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("address_specific")}:</span>
                <InputEditing
                    disabled
                    placeholder={t("enter_address_specific") || ""}
                    onChange={(e) => { data.collection!.payerInformation!.address!.address = e! }}
                    value={data.collection!.payerInformation?.address?.address}
                />
            </div>
            <div className="flex flex-row space-x-2 items-center">
                <span className="flex-none">{t("address")}:</span>
                <span>{`${data.collection!.payerInformation!.address?.province} - ${data.collection!.payerInformation!.address?.district} - ${data.collection!.payerInformation!.address?.ward}`}</span>
            </div>
        </div>
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-lmd font-medium">{t("payment_method")}:</span>
                <button
                    onClick={() => modalBankRef.current.open()}
                    className="font-medium text-blue-300">
                    {data.collection?.money_account_id ? t("change") : t("select")}
                </button>
            </div>
            {data.collection?.money_account_id && <BankAccountItem
                paymentMethodId={data.collection?.payment_method_id}
                moneyAccountId={data.collection?.money_account_id}
            />}
            {data?.collection?.errorSelectPaymentMethod && <span className="text-red-500 text-md">{t(data?.collection?.errorSelectPaymentMethod)}</span>}
        </div>
        <div className="flex flex-col p-3">
            <div className="flex flex-row items-center">
                <CheckBox
                    size="xs"
                    primary
                    onChange={(value) => data.collection!.isAllocation = value}
                    checked={data.collection.isAllocation}
                />
                <span className="text-md">{t("revenue_allocation")}</span>
            </div>
            <div className="flex flex-col gap-2">
                <div className="text-md font-medium">{t("revenue_allocation")}</div>
                <div className="w-1/2 flex flex-row justify-between bg-gray-50 p-2">
                    <span className="text-lmd">{CURRENCY_MONEY.VND}</span>
                    <span className="text-lmd">{currencyFormat(Number(data.collection?.real_bill_amount))}</span>
                </div>
            </div>
            <div className="flex flex-col ">
                {data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT && data.collection?.category?.map((item, index) => (
                    <div className="flex flex-row text-lmd" key={index}>
                        <ItemContractAlocation
                            index={index}
                            type={ACCCOUNTING_CATEGORY_TYPE.REVENUE}
                            lastIndex={data.collection!.category!.length - 1}
                            categoryParentId={returnCategoriesParentId()}
                            excludeIds={data.collection?.category?.map(x => x.orderSelect?.id!) || []}
                            onRemove={(value) => removeAllocation(value)}
                            item={item} />
                    </div>
                ))}
                {(data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER || data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) && data.collection?.category?.map((item, index) => (
                    <div className="flex flex-row text-lmd pl-2" key={index}>
                        <div className="flex flex-col">
                            <div className="w-10  border-l border-b flex-1 border-gray-200 ">
                            </div>
                            <div className={classNames("w-10 flex-1 border-gray-200",
                                { "border-l": index != (data.collection?.category!.length - 1) },
                                { "border-none": index == (data.collection?.category!.length - 1) }
                            )}>
                            </div>
                        </div>
                        <div className="pt-2 flex w-full" >
                            <ItemOrderAllocation
                                categoryParentId={returnCategoriesParentId()}
                                onRemove={(value) => removeAllocation(value)}
                                item={item} />
                        </div >
                    </div>
                ))}
            </div>
            {data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT && <div
                onClick={() => {
                    contractAllocation()
                }}
                className="cursor-pointer flex flex-row items-center space-x-2">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-lmd text-blue-400">{t("add_allocation")}</span>
            </div>}
            {(data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER || data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) &&
                <div className="py-2">
                    <DropdownSelectAccountingCategory
                        exclude_ids={data.collection?.category?.map(x => x.id!) || []}
                        type={ACCCOUNTING_CATEGORY_TYPE.REVENUE}
                        categoryParentId={returnCategoriesParentId()}
                        showButtonAdd={true}
                        onSelect={(category) => addAllovation(category)}
                    />
                </div>
            }
            {data?.collection?.errorAllocation && <span className="text-red-500 text-md">{t(data?.collection?.errorAllocation)}</span>}
            {data?.collection?.errorAllocationAmountToOrder && <span className="text-red-500 text-md">{t(data?.collection?.errorAllocationAmountToOrder)}</span>}
            {data?.collection?.errorAllocationAmountToContract && <span className="text-red-500 text-md">{t(data?.collection?.errorAllocationAmountToContract)}</span>}
        </div>
        <ModalSelectBankAccount
            onSelect={({ account, payement }) => {
                data.collection!.money_account_id = account.id
                data.collection!.payment_method_id = payement.id
                data.collection!.payment_method = payement
                data.collection!.money_account_select = account
            }}
            ref={modalBankRef} />
    </div>
})