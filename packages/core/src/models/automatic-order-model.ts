export class AutomaticOrderModel {
    id?: string | number
    name?: string
    is_active?: number
    description?: string
    created_at?: string
}

export enum AUTOMATIC_ORDER_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}
export enum STATUS_CHANNEL {
    POS = 1,
    TELESALES = 2,
    TMDT = 3,
    MXH = 4,
    CTV = 5
}


export enum PAYMENTS_FORM {
    PAY = 1,
    MONEY = 2


}
export enum PAYMENTS_PERIOD {
    UNIT = 1,
    TWO_FOUR = 2,
    FOUR_EIGHT = 3


}
export enum PAYMENTS_DEPOSIT {
    YES = 1,
    NO = 2

}
export enum PAYMENTS_REPOSIT {
    BOTH_PAYMENT = 1,
    DATE = 2

}
export enum TYPE_ACCOUNT {
    CTY = 1,
    SELF = 2
}
export enum EXPORT_VAT {
    YES = 1,
    NO = 2

}

export enum METHOD_SHIPPING {
    CTY = 1,
    SELF = 2,
    EMPLOYEE = 3,

}
export enum POINT_SHIPPING {
    DELIVERY_POINT = 1,
    RECEIVER_WAREHOUSE = 2
}
export enum SHIPPING_FEE {
    SELLER_PAY = 1,
    BUY_PAY = 2,
    SPLIT_FEE = 3

}
export class Sources {
    channel: STATUS_CHANNEL[] = []
    source: number[] = []
}
export class Payments {
    form: PAYMENTS_FORM = PAYMENTS_FORM.MONEY
    payment_period: PAYMENTS_PERIOD = PAYMENTS_PERIOD.UNIT
    payment_deposit: PAYMENTS_DEPOSIT = PAYMENTS_DEPOSIT.YES
    payment_reposit: PAYMENTS_REPOSIT = PAYMENTS_REPOSIT.BOTH_PAYMENT
    type_account: TYPE_ACCOUNT = TYPE_ACCOUNT.CTY
    export_VAT: EXPORT_VAT = EXPORT_VAT.YES
}
export class Shipping {
    method: METHOD_SHIPPING = METHOD_SHIPPING.CTY
    point: POINT_SHIPPING  =POINT_SHIPPING.DELIVERY_POINT
    shipping_fee: SHIPPING_FEE = SHIPPING_FEE.BUY_PAY
}