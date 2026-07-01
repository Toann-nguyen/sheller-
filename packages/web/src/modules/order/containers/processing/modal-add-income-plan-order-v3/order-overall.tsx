import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useOrderPlanDetailContext } from "core-modules";
import { CreateInComePlanDataModel, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { onChangeToNumber } from "web-common";
import { DatePickerAnt, IconBase, InputEditing } from "web-components";

export const OrderOerall = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const [tSale, i18n, ready] = useTranslation("sale-order-detail");
    const { data } = useOrderPlanDetailContext()
    let totalTax = data?.OrderReferenceInComePlan!.sales_order_items?.map(x => x.tax_amount).reduce((a, b) => Number(a) + Number(b), 0);
    let totalDiscount = data?.OrderReferenceInComePlan!.sales_order_items?.map(x => x.discount).reduce((a, b) => Number(a) + Number(b), 0);

    const addEmtyPlan = () => {
        let newBlankPlan = new CreateInComePlanDataModel()
        newBlankPlan!.idUpdate = v4()
        data!.OrderReferenceInComePlan!.income_plan = [...data.OrderReferenceInComePlan?.income_plan!, newBlankPlan]
    }

    const returnShippingFee = () => {
        if (data.OrderReferenceInComePlan?.shipping_fee_pay_type == SHIPPING_FEE_PAY_TYPE.BOTH || data.OrderReferenceInComePlan?.shipping_fee_pay_type == SHIPPING_FEE_PAY_TYPE.BUYER) {
            if (data.OrderReferenceInComePlan.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
                return currencyFormat(Number(data.OrderReferenceInComePlan.shipping_fee?.buyer_fee))
            } else {
                return currencyFormat(0)
            }
        } else {
            return currencyFormat(0)
        }
    }

    return (
        <div className='w-full flex flex-row '>
            <div className="w-2/5 p-4 gap-3 flex flex-col text-lmd">
                <span className="font-medium">{t("paymentInformation")}</span>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{tSale("total_price_product")} ({data?.OrderReferenceInComePlan!.sales_order_items && data?.OrderReferenceInComePlan!.sales_order_items!.length} {tSale("product")})</span>
                    <span className="text-gray-700">{currencyFormat(data?.OrderReferenceInComePlan!.grand_total)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{tSale("vat")}:</span>
                    <span className="text-gray-700">{currencyFormat(totalTax)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{tSale("fee_delivery")}:</span>
                    <span className="text-gray-700">{returnShippingFee()} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{tSale("discount_product")}:</span>
                    <span className="text-gray-700">{currencyFormat(totalDiscount || 0)} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{tSale("discount_order")}:</span>
                    <span className="text-gray-700">{data?.OrderReferenceInComePlan!.discount_amount && data?.OrderReferenceInComePlan!.discount_amount > 0 ? `${currencyFormat(data?.OrderReferenceInComePlan!.discount_amount)}` : 0} {CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <span className="text-gray-700">{ }</span>
                    <span className="text-gray-700 w-1/2 border-b border-gray-100">{ }</span>
                </div>
                <div className="flex flex-row font-medium text-llg items-center justify-between">
                    <span>{tSale("total_amount")}:</span>
                    <span>{currencyFormat(Number(data?.OrderReferenceInComePlan!.value_total!)
                    )} {CURRENCY_MONEY.VND}</span>
                </div>
            </div>
            <div className="w-3/5 bg-gray-50 border-l border-gray-200">
                <div className="w-full p-4">
                    {t("payment_planning")}
                </div>
                <div className="flex flex-col bg-white text-lmd">
                    <div className="border-b h-[36px] border-gray-100 flex flex-row gap-2">
                        <div className="px-4 flex-1 flex items-center justify-center">{t('payment_due_date')}</div>
                        <div className="px-4 flex-1 flex items-center justify-end">{t("receivables")}</div>
                        <div className="px-4 flex-[2] flex items-center justify-start">{t("reason")}</div>
                    </div>
                    {data?.OrderReferenceInComePlan?.income_plan?.map((el, index) =>
                        <div key={index} className="flex flex-col">
                            {!el.idUpdate ?
                                <div className="flex flex-row h-[36px] gap-2 border-b border-gray-100 items-center">
                                    <div className="flex-1 px-4 flex flex-row gap-2 items-center justify-center">
                                        <IconBase icon="dot" size={20} color={Colors.green[500]} />
                                        <span className="w-full">{moment(el.expected_date).format("DD/MM/YYYY")}</span>
                                    </div>
                                    <div className="flex-1 px-4 flex flex-row gap-2 items-center justify-end">
                                        <span>{currencyFormat(Math.round(Number(el.expected_amount)))}</span>
                                    </div>
                                    <div className="flex-[2] px-4 flex flex-row  gap-10 items-center">
                                        <span>{el.reason}</span>
                                        <span></span>
                                    </div>

                                </div>
                                :
                                <div className="flex flex-row h-[36px] gap-2 border-b border-gray-100">
                                    <div className="flex-1 px-4 flex flex-row gap-2 items-center justify-center">
                                        <IconBase icon="dot" size={20} color={Colors.orange[400]} />
                                        <DatePickerAnt
                                            format="DD/MM/YYYY"
                                            inputClassName="text-left"
                                            value={el.payement_due_date ? moment(el.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                            onChange={(values) => el.payement_due_date = values}
                                            // clearIcon={true}
                                            minimumDate={moment().startOf('date')}
                                            className="p-0"
                                        />
                                    </div>
                                    <div className="flex-1 px-4 flex flex-row gap-2 items-center justify-end">
                                        <input
                                            type="text"
                                            value={currencyFormat(el.expect_bill_amount)}
                                            onChange={(e) => el.expect_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                                            className="w-24 text-right border-gray-100 border-b outline-none"
                                            placeholder={t("enter_real_amount") || ""}
                                        />
                                    </div>
                                    <div className="flex-[2] px-4 flex flex-row gap-10 justify-between items-center">
                                        <InputEditing
                                            value={el.reason}
                                            placeholder={t("reason") || ""}
                                            onChange={(value) => el.reason = value}
                                        />
                                        <button
                                            onClick={() => {
                                                data!.OrderReferenceInComePlan!.income_plan = data!.OrderReferenceInComePlan!.income_plan!.filter((_, i) => i !== index)
                                            }}
                                        >
                                            <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                                        </button>
                                    </div>
                                </div>}
                        </div>
                    )}
                </div>
                <div className="flex flex-col bg-red-100 text-red-400 w-full px-2">
                    {data.error_total_plan && <span>{t(data.error_total_plan)}</span>}
                </div>
                <button
                    className="flex flex-row items-center gap-2 m-4"
                    onClick={() => {
                        addEmtyPlan()
                    }}
                >
                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                    <span className="text-blue-400">{t("add_planning")}</span>
                </button>
            </div>
        </div>
    )
})
