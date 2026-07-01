import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { REFFERENCE_EXPENDITURE_TYPE } from "core-model";
import { usePlanningExpenseBillDetailContext } from "core-modules";
import { ACCCOUNTING_CATEGORY_TYPE, ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT, CategoryInBillDetail } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { ItemContractAlocation } from "src/modules/accountant/components/income-planning/item-contract-allocation";
import { ItemOrderAllocation } from "src/modules/accountant/components/income-planning/item-order-allocation";
import { Colors } from "web-assets";
import { firstLetterUppercase, onChangeToNumber } from "web-common";
import { CheckBox, DatePickerAnt, IconBase, InputEditing } from "web-components";
import { DropdownSelectAccountingCategory, SelectCityDistrictWard } from "web-container";
import { ModalSelectBankAccount } from "../../revenue/list/planning-receip-tbill/modal-select-bank-account/modal-select-bank-account";
import { DetailContract } from "./detail-contract";
import { DetailOrder } from "./detail-order";
import { DetailOther } from "./detail-other";
interface IProps {

}
export const AccountantExpenditure = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = usePlanningExpenseBillDetailContext();
    const modalBankRef = useRef<any>(null)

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

    const returnCategoriesParentId = () => {
        return ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT.EXPENSE
    }

    return <div className="w-full h-full flex flex-col text-gray-900 overflow-y-auto gap-3 pb-3">
        <div className="h-10 w-full flex-none bg-gray-50 flex flex-row items-center px-3 justify-between">
            <span className=" text-llg font-medium">{t('expenditure')}</span>
            <div className="flex flex-row space-x-2 items-center">
                <div className="rounded-[999px] w-5 h-5 flex flex-col items-center justify-center text-sm  px-2 bg-purple-400 text-white">
                    <span>{firstLetterUppercase(data.billDetail?.spender.fullname)}</span>
                </div>
                <span className=" text-llg font-medium">{data.billDetail?.spender.fullname}</span>
            </div>
        </div>
        {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER &&
            <DetailOrder />
        }
        {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT &&
            <DetailContract />
        }
        {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER &&
            <DetailOther />
        }
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className={classNames(
                "flex flex-row items-center space-x-2",
                {
                    "bg-red-50": Number(data.billDetail?.real_bill_amount) > Number(data.billDetail?.amount)
                }
            )}>
                <span className="flex-none font-medium">{t("expense_amount")}:</span>
                <div className="flex flex-row w-full">
                    <input
                        className="w-1/2 border-b border-gray-100 focus:outline-none text-left bg-transparent placeholder-gray-500"
                        value={currencyFormat(Number(data.billDetail?.real_bill_amount)) || ""}
                        onChange={(e) => data.billDetail!.real_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                        placeholder={t("enter_real_amount") || ""}
                    />
                </div>
            </div>
            {data.billDetail?.errorInputAmout && <span className="text-lmd text-red-500">{t(data.billDetail.errorInputAmout)}</span>}
            {Number(data.billDetail?.real_bill_amount) > Number(data.billDetail?.expected_amount) && <span className="text-lmd text-red-500 bg-red-50 p-1">{t("over_inplan")}</span>}
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none font-medium">{t("expense_date")}:</span>
                <div className="flex flex-row w-full">
                    <div className="w-1/2">
                        <DatePickerAnt
                            format="DD/MM/YYYY"
                            inputClassName="text-left placeholder-gray-500 bg-transparent"
                            value={data.billDetail?.payment_date ? moment(data.billDetail?.payment_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(values) => data.billDetail!.payment_date = values}
                            clearIcon={false}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("beneficiary")}:</span>
                <InputEditing
                    placeholder={t("enter_beneficiary") || ""}
                    onChange={(value) => { data.billDetail!.receiverInformation.receiver_name = value || "" }}
                    value={data.billDetail?.receiverInformation.receiver_name}
                />
            </div>
            {data.billDetail?.errorPayername && <span className="text-lmd text-red-500">{t(data.billDetail.errorPayername)}</span>}
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("address_specific")}:</span>
                <InputEditing
                    placeholder={t("enter_address_specific") || ""}
                    onChange={(e) => { data.billDetail!.receiverInformation!.address!.address = e }}
                    value={data.billDetail?.receiverInformation?.address?.address}
                />
            </div>
            {data.billDetail?.errorSpecialAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errorSpecialAddress)}</span>}
            <div className="flex flex-row space-x-2 items-center">
                <span className="flex-none">{t("address")}:</span>
                <SelectCityDistrictWard
                    placeholder={t("enter_address")!}
                    onSelect={(province, district, ward) => {
                        data.billDetail!.receiverInformation!.address!.district = district.name
                        data.billDetail!.receiverInformation!.address!.province = province.name
                        data.billDetail!.receiverInformation!.address!.ward = ward.name
                        data.billDetail!.receiverInformation!.address!.district_gso_id = district.gso_id
                        data.billDetail!.receiverInformation!.address!.province_gso_id = province.gso_id
                        data.billDetail!.receiverInformation!.address!.ward_gso_id = ward.gso_id
                    }}
                    provinceProps={data.billDetail?.receiverInformation!.address?.province}
                    districtProps={data.billDetail?.receiverInformation!.address?.district}
                    wardProps={data.billDetail?.receiverInformation!.address?.ward}
                    displayValue={data.billDetail?.receiverInformation?.address?.province ? `${data.billDetail?.receiverInformation!.address?.province} - ${data.billDetail?.receiverInformation!.address?.district} - ${data.billDetail?.receiverInformation!.address?.ward}` : undefined}
                />
            </div>
            {data.billDetail?.errorAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errorAddress)}</span>}
        </div>
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-lmd font-medium">{t("expense_payment_method")}:</span>
                <button
                    onClick={() => modalBankRef.current.open()}
                    className="font-medium text-blue-300">
                    {data.billDetail?.money_account_id ? t("change") : t("select")}
                </button>
            </div>
            {data.billDetail?.money_account_id && <BankAccountItem
                showAmmount={true}
                paymentMethodId={data.billDetail?.payment_method_id}
                moneyAccountId={data.billDetail?.money_account_id}
            />}
            {data.billDetail?.errorSelectPaymentMethod && <span className="text-lmd text-red-500">{t(data.billDetail.errorSelectPaymentMethod)}</span>}
            {data.billDetail?.errorMoneyAccount && <span className="text-lmd text-red-500">{t(data.billDetail.errorMoneyAccount)}</span>}
        </div>
        <div className="flex flex-col px-3">
            <div className="flex flex-row items-center">
                <CheckBox
                    size="xs"
                    primary
                    checked={data.billDetail?.isAllocation}
                    onChange={() => data.billDetail!.isAllocation = !data.billDetail!.isAllocation}
                />
                <span className="text-md">{t("allocate_this_expense")}</span>
            </div>
            {data.billDetail?.isAllocation && <>
                <div className="text-md font-medium">{t("allocate_this_expense")}</div>
                <div className="w-1/2 flex flex-row justify-between bg-gray-50 p-2">
                    <span className="text-lmd">{CURRENCY_MONEY.VND}</span>
                    <span className="text-lmd">{currencyFormat(Math.round(Number(data.billDetail?.real_bill_amount)))}</span>
                </div>
                <div className="flex flex-col">
                    {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && data.billDetail?.category?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemContractAlocation
                                index={index}
                                lastIndex={data.billDetail?.category && data.billDetail?.category!.length - 1}
                                type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                categoryParentId={returnCategoriesParentId()}
                                excludeIds={data.billDetail?.category?.map(x => x.orderSelect?.id!) || []}
                                onRemove={(value) => removeAllocation(value)}
                                item={item} />
                        </div>
                    ))}
                    {(data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER) && data.billDetail?.category?.map((item, index) => (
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
                                    type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                    categoryParentId={returnCategoriesParentId()}
                                    onRemove={(value) => removeAllocation(value)}
                                    item={item} />
                            </div>
                        </div>
                    ))}
                </div>
                {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && <div
                    onClick={() => {
                        contractAllocation()
                    }}
                    className="cursor-pointer flex flex-row items-center space-x-2">
                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                    <span className="text-lmd text-blue-400">{t("add_allocation")}</span>
                </div>}
                {(data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER) &&
                    <div className="py-2">
                        <DropdownSelectAccountingCategory
                            exclude_ids={data.billDetail?.category?.map(x => x.id!) || []}
                            type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                            showButtonAdd={true}
                            addButtonLabel={t("add_allocation") || ""}
                            onSelect={(category) => addAllovation(category)}
                        />
                    </div>
                }

            </>}
            {data?.billDetail?.errorAllocation && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocation)}</span>}
            {data?.billDetail?.errorAllocationAmountToOrder && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocationAmountToOrder)}</span>}
            {data?.billDetail?.errorAllocationAmountToContract && <span className="text-red-500 text-md">{t(data?.billDetail?.errorAllocationAmountToContract)}</span>}
        </div>
        <ModalSelectBankAccount
            isShowBankAmmount={true}
            onSelect={({ account, payement }) => {
                data.billDetail!.money_account_id = account.id
                data.billDetail!.payment_method_id = payement.id
                data.billDetail!.money_account_select = account
                data.billDetail!.payment_method = payement
            }}
            ref={modalBankRef} />
    </div>
})