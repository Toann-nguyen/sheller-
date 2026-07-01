import classNames from "classnames"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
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
import { useWindowSize } from "web-common"
import { ReferenceByContract } from "../component-to-bill-step1/reference-by-contract"
import { ReferenceByOrder } from "../component-to-bill-step1/reference-by-order"
import { ReferenceByOther } from "../component-to-bill-step1/reference-by-other"

export const MakeBillStep3 = observer(() => {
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
                <div
                    onClick={() => { }}
                    className="bg-gray-50 flex flex-row justify-between cursor-pointer hover:bg-blue-50 p-3 text-md font-medium">
                    <span>{t("complete")}</span>
                </div>
                <div className="p-3 flex flex-col space-y-2 w-full">
                    <div className="flex flex-col space-y-1.5">
                        <span className="text-llg font-medium">
                            {t("information")}
                        </span>
                        <div className="flex flex-col space-y-1 w-full">
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="text-md flex-none">{t("monney_count")}:</span>
                                <div className="w-full flex flex-row">
                                    <span>{currencyFormat((data.expect_bill_amount))}</span>
                                </div>
                            </div>
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="text-md flex-none">{t("expense_date")}:</span>
                                <div className="flex flex-row w-full">
                                    <span>{moment(data.payment_date).format("DD/MM/YYYY")}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col space-y-1.5 text-md">
                            <div className="flex flex-row items-center space-x-2">
                                <span className="flex-none">{t("receiver")}:</span>
                                <span>{data.receiverInformation?.receiver_name}</span>
                            </div>
                            <div className="flex flex-row items-center space-x-2">
                                <span className="flex-none">{t("address_specific")}:</span>
                                <span>{data.receiverInformation?.address?.address}</span>
                            </div>
                            <div className="flex flex-row space-x-2 items-center">
                                <span className="flex-none">{t("address")}:</span>
                                <span>{data.receiverInformation?.address?.province ? `${data.receiverInformation!.address?.province} - ${data.receiverInformation!.address?.district} - ${data.receiverInformation!.address?.ward}` : undefined}</span>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <span>{t("expense_details")}:</span>
                                <textarea
                                    disabled={true}
                                    placeholder={t("enter_expense_details") || ""}
                                    onChange={(e) => { data.receiverInformation!.reason_for_payment = e.target.value }}
                                    value={data.receiverInformation?.reason_for_payment}
                                    rows={5}
                                    className="outline-none border border-gray-100 w-full p-2"
                                />
                            </div>
                        </div>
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
                    <div className="flex flex-col space-y-2 text-lmd pt-6">
                        {data.money_account_id && <BankAccountItem
                            showAmmount={true}
                            paymentMethodId={data.payment_method_id}
                            moneyAccountId={data.money_account_id}
                        />}
                    </div>
                    {data.referenceSubjectTypeToBIll != undefined && <div className="flex flex-col">
                        {data.is_allocation && <>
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
                                            type={ACCCOUNTING_CATEGORY_TYPE.REVENUE}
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
                                                disabled={true}
                                                categoryParentId={returnCategoriesParentId()}
                                                onRemove={(value) => removeAllocation(value)}
                                                item={item} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>}
                    </div>}
                </div>
            </div>
        </div>
    )
})
