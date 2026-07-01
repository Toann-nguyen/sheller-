import { EXPORT_VAT, METHOD_SHIPPING, PAYMENTS_DEPOSIT, PAYMENTS_FORM, PAYMENTS_PERIOD, PAYMENTS_REPOSIT, POINT_SHIPPING, SHIPPING_FEE, STATUS_CHANNEL, TYPE_ACCOUNT } from "core-model"


export const dataChannel = [
    { id: STATUS_CHANNEL.POS, title: "pos" },
    { id: STATUS_CHANNEL.TELESALES, title: "telesales" },
    { id: STATUS_CHANNEL.TMDT, title: "TMDT" },
    { id: STATUS_CHANNEL.MXH, title: "MXH" },
    { id: STATUS_CHANNEL.CTV, title: "CTV" },
]
export const dataForm = [
    { id: PAYMENTS_FORM.PAY, title: "pay", },
    { id: PAYMENTS_FORM.MONEY, title: "money", }


]
export const dataPeriod = [
    {id: PAYMENTS_PERIOD.UNIT, title: "1unit"},
    {id: PAYMENTS_PERIOD.TWO_FOUR, title: "2to4"},
    {id: PAYMENTS_PERIOD.FOUR_EIGHT, title: "4to8"},
]
export const dataDeposit =[
    {id: PAYMENTS_DEPOSIT.YES, title: "yes"},
    {id: PAYMENTS_DEPOSIT.NO, title: "no"},
]
export const dataReposit =[
    {id: PAYMENTS_REPOSIT.BOTH_PAYMENT, title: "both_payment"},
    {id: PAYMENTS_REPOSIT.DATE, title: "enter_date"},
]
export const TypeAccount =[
    {id: TYPE_ACCOUNT.SELF, title: "acc_self"},
    {id: TYPE_ACCOUNT.CTY, title: "account_cty"},
]
export const ExportVAT =[
    {id: EXPORT_VAT.YES, title: "yes"},
    {id: EXPORT_VAT.NO, title: "no"},
]
export const Method =[
    {id: METHOD_SHIPPING.CTY, title: "cty"},
    {id: METHOD_SHIPPING.SELF, title: "self"},
    {id: METHOD_SHIPPING.EMPLOYEE, title: "employee"},
]
export const Point =[
    {id: POINT_SHIPPING.DELIVERY_POINT, title: "delivery_point"},
    {id: POINT_SHIPPING.RECEIVER_WAREHOUSE, title: "receiver_warehouse"},
]
export const ShipingFee =[
    {id: SHIPPING_FEE.SELLER_PAY, title: "seller_pay"},
    {id: SHIPPING_FEE.BUY_PAY, title: "buy_pay"},
    {id: SHIPPING_FEE.SPLIT_FEE, title: "%"},
]