import classNames from "classnames"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat, currencyFormatToInt } from "core-common"
import { REFFERENCE_EXPENDITURE_TYPE } from "core-model"
import { useCreateExpenditureBillsContext } from "core-modules"
import { ACCCOUNTING_CATEGORY_TYPE, ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT, CategoryInBillDetail } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account"
import { ItemContractAlocation } from "src/modules/accountant/components/income-planning/item-contract-allocation"
import { ItemOrderAllocation } from "src/modules/accountant/components/income-planning/item-order-allocation"
import { Colors } from "web-assets"
import { onChangeToNumber, useWindowSize } from "web-common"
import { CheckBox, DatePickerAnt, IconBase } from "web-components"
import { DropdownSelectAccountingCategory } from "web-container"
import { ModalSelectBankAccount } from "../../../revenue/list/planning-receip-tbill/modal-select-bank-account/modal-select-bank-account"
import { ReceiverInformation } from "../common/receiver-information"
import { SettingPreview } from "../common/setting-preview"
import { ReferenceByContract } from "../component-to-bill-step1/reference-by-contract"
import { ReferenceByOrder } from "../component-to-bill-step1/reference-by-order"
import { ReferenceByOther } from "../component-to-bill-step1/reference-by-other"

export const MakeBillStep1 = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreateExpenditureBillsContext()
    const [width, height] = useWindowSize()
    const modalRef = useRef<any>()

    const addAllovation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        if (category) {
            newAlocation = { ...newAlocation, ...category }
        }
        data.category?.push(newAlocation)
    }
    const contractAllocation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        newAlocation.orderList = data.contractSelect?.order ? data.contractSelect?.order : []
        data.category?.push(newAlocation)
    }

    const removeAllocation = (value) => {
        data.category = data.category?.filter(el => el.uuid != value.uuid)
    }

    const returnCategoriesParentId = () => {
        return ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT.EXPENSE
    }


    return (
        <div className="flex flex-col w-full">
            <div className='w-full '>
                <SettingPreview />
                <div className="p-3 flex flex-col space-y-2 w-full">
                    <div className="flex flex-col space-y-1.5">
                        <span className="text-llg font-medium">
                            {t("information")}
                        </span>
                        <div className="flex flex-col space-y-1 w-full">
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="text-md flex-none">{t("monney_count")}:</span>
                                <div className="w-full flex flex-row">
                                    <input
                                        placeholder={t("enter_real_amount") || ""}
                                        className="w-full border-b border-gray-100 outline-none"
                                        value={currencyFormat((data.expect_bill_amount))}
                                        onChange={(e) => data.expect_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                                    />
                                </div>
                            </div>
                            {data.errorInputAmout && <span className="text-red-500 text-md">{t(data.errorInputAmout)}</span>}
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="text-md flex-none">{t("expense_date")}:</span>
                                <div className="flex flex-row w-full">
                                    <div className="w-full border-b border-gray-100">
                                        <DatePickerAnt
                                            format='DD/MM/YYYY'
                                            value={data.payment_date ? moment(data.payment_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                            onChange={(e) => { data.payment_date = e }}
                                            clearIcon={true}
                                            minimumDate={moment().startOf('date')}
                                            inputClassName="placeholder-gray-400 border-none"
                                            className="p-0"
                                            placeholder={t("chose_date") || ""}
                                        />
                                    </div>
                                </div>
                            </div>
                            {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                        </div>
                        <ReceiverInformation />
                    </div>
                    <div className="flex flex-col space-y-2">
                        <span className="text-lmd font-medium">
                            {t("reference")}
                        </span>
                        {data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER &&
                            <div className="flex flex-row">
                                <ReferenceByOrder />
                            </div>}
                        {data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT &&
                            <div className="flex flex-row">
                                <ReferenceByContract />
                            </div>}
                        {data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER &&
                            <div className="flex flex-row">
                                <ReferenceByOther />
                            </div>}
                    </div>
                    {!data.referenceSubjectTypeToBIll &&
                        <div className="flex flex-row gap-3 text-blue-400 text-xs flex-wrap">
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_EXPENDITURE_TYPE.ORDER }}>{t("order")}</li>
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_EXPENDITURE_TYPE.CONTRACT }}>{t("contract")}</li>
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_EXPENDITURE_TYPE.OTHER }}>{t("other")}</li>
                        </div>}
                    {data.errorSelectRef && <span className="text-red-500 text-md">{t(data.errorSelectRef)}</span>}
                    <div className="flex flex-col space-y-2 text-lmd">
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd font-medium">{t("fund_source")}:</span>
                            <button
                                onClick={() => modalRef.current.open()}
                                className="font-medium text-blue-300">
                                {data.money_account_id ? t("change") : t("choose")}
                            </button>
                        </div>
                        {data.money_account_id && <BankAccountItem
                            showAmmount={true}
                            paymentMethodId={data.payment_method_id}
                            moneyAccountId={data.money_account_id}
                        />}
                    </div>
                    {data?.errorMoneyAccount && <span className="text-red-500 text-md">{t(data?.errorMoneyAccount)}</span>}
                    {data?.errorSelectPaymentMethod && <span className="text-red-500 text-md">{t(data?.errorSelectPaymentMethod)}</span>}
                    {data.referenceSubjectTypeToBIll != undefined && <div className="flex flex-col space-y-2">
                        <div className="flex flex-row items-center">
                            <CheckBox
                                size="xs"
                                onChange={(e) => { data.is_allocation = e }}
                                primary
                                checked={data.is_allocation}
                            />
                            <span className="text-md">{t("revenue_allocation")}</span>
                        </div>
                        {data.is_allocation && <div className="flex flex-col">
                            <div className="text-md font-medium">{t("revenue_allocation")}</div>
                            <div className="w-1/2 flex flex-row justify-between bg-gray-50 p-2 mt-2">
                                <span className="text-lmd">{CURRENCY_MONEY.VND}</span>
                                <span className="text-lmd">{currencyFormat(Number(data.expect_bill_amount))}</span>
                            </div>
                            <div className="flex flex-col">
                                {data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && data.category?.map((item, index) => (
                                    <div className="flex flex-row text-lmd" key={index}>
                                        <ItemContractAlocation
                                            index={index}
                                            lastIndex={data.category!.length - 1}
                                            type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                            categoryParentId={returnCategoriesParentId()}
                                            excludeIds={data.category?.map(x => x.orderSelect?.id!) || []}
                                            onRemove={(value) => removeAllocation(value)}
                                            item={item} />
                                    </div>
                                ))}
                                {(data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER || data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER) && data.category?.map((item, index) => (
                                    <div className="flex flex-row text-lmd" key={index}>
                                        <div className="flex flex-col">
                                            <div className="w-5  border-l border-b flex-1 border-gray-200 ">
                                            </div>
                                            <div className={classNames("w-5 flex-1 border-gray-200",
                                                { "border-l": index != (data.category!.length - 1) },
                                                { "border-none": index == (data.category!.length - 1) }
                                            )}>
                                            </div>
                                        </div>
                                        <div className="pt-2">
                                            <ItemOrderAllocation
                                                type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                                categoryParentId={returnCategoriesParentId()}
                                                onRemove={(value) => removeAllocation(value)}
                                                item={item} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && <div
                                onClick={() => {
                                    contractAllocation()
                                }}
                                className="cursor-pointer flex flex-row items-center space-x-2 pt-2">
                                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                                <span className="text-lmd text-blue-400">{t("add_allocation")}</span>
                            </div>}
                            {(data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER || data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER) &&
                                <div className="py-2">
                                    <DropdownSelectAccountingCategory
                                        exclude_ids={data.category?.map(x => x.id!) || []}
                                        type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                        showButtonAdd={true}
                                        categoryParentId={returnCategoriesParentId()}
                                        onSelect={(category) => addAllovation(category)}
                                    />
                                </div>
                            }
                        </div>}
                        {data?.errorAllocation && <span className="text-red-500 text-md">{t(data?.errorAllocation)}</span>}
                        {data?.errorAllocationAmountToOrder && <span className="text-red-500 text-md">{t(data?.errorAllocationAmountToOrder)}</span>}
                        {data?.errorAllocationAmountToContract && <span className="text-red-500 text-md">{t(data?.errorAllocationAmountToContract)}</span>}
                    </div>}
                    <ModalSelectBankAccount
                        isShowBankAmmount={true}
                        onSelect={({ account, payement }) => {
                            data.money_account_id = account.id
                            data.payment_method_id = payement.id
                            data.payment_method = payement
                            data.money_account_select = account
                        }}
                        ref={modalRef} />
                </div>
            </div>
        </div>
    )
})
