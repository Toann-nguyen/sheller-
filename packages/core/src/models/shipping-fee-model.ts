import { makeObservable, observable } from "mobx";

export enum SHIPPING_PRICE_POLICY {
    FIX_PRICE = 1,
    PRICE_PER_WEIGHT = 2
}

export enum ADDRESS_TYPE {
    WAREHOUSE = 1,
    POS = 2,
}

export enum MASS_HAS_IN_RANGE {
    BLONGTO = 1,
    NOT_IN = 2
}
export enum SIZE_HAS_IN_RANGE {
    BLONGTO = 1,
    NOT_IN = 2
}

export enum WEIGHT_MEASUREMENT_UNIT {
    GRAM = 1,
    KILOGRAM = 2,
    PICULS = 3,
    TONS = 4,
}

export enum DIMENSION_MESUREMENT_UNIT {
    CENTERMETER = 1,
    METER = 2
}

export enum GOODS_CATOGORIES {
    FRAGILE_GOODS = 1, // Hàng dễ vỡ
    GOODS_THAT_ARE_EASILY_DAMAGED_BY_MOISTURE = 2, // Hàng hóa dễ ẩm ướt
    GOODS_THAT_MUST_BE_CARRIED_BY_HAND = 3, // Hàng hóa khiêng bằng tay
    GOODS_THAT_ARE_FLAMMABLE_EXPLOSIVE_OR_IRRITATING = 4, // Hàng hóa dễ cháy nổ, gây kích ứng
    GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_RADIOACTIVE_MATERIALS = 5, // Hàng hóa tránh chất phóng xạ
    GOODS_THAT_MUST_BE_KEPT_AT_A_CERTAIN_TEMPERATURE = 6, // Hàng hóa giới hạn nhiệt độ
    GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_SUNLIGHT = 7, // Hàng hóa cần tránh ánh nắng
    GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_MAGNETIC_FIELDS = 8, // Hàng hóa tránh từ trường
    GOODS_THAT_MUST_BE_STORED_IN_A_SPECIFIC_ORIENTATION = 9, // Hàng hóa cần để đúng chiều
    SECURE_GOODS_IN_THE_CORRECT_MANNER = 10, // Kẹp hàng đúng chiều quy định
}

export enum SHIPPING_FEE_PAY_TYPE_IN_POLICY {
    SELLER = 1,
    BUYER = 2,
    BOTH = 3
}

export class SizeDimension {
    @observable height: number = 0
    @observable length: number = 0
    @observable width: number = 0
    constructor() {
        makeObservable(this)
    }
}

class MassUnit {
    mass_any?: number
    mass_from?: number
    mass_to?: number
    mass_unit?: number
}
class SizeUnit {
    size_any?: number
    size_from?: SizeDimension
    size_to?: SizeDimension
    size_unit?: number
}
export class ShippingPricePolicy {
    currency_unit?: string = "VND";
    @observable transportation_costs_price?: string;
    @observable transportation_costs_unit?: number

    constructor() {
        makeObservable(this)
    }
}

export class SetupShippingFeeModal {
    delivery_area: AddressApplyFeePolicy[] = [];
    id?: number;
    mass?: MassUnit;
    outbound_warehouse?: any[];
    policy_name?: string;
    shipping_price_policy?: ShippingPricePolicy;
    size?: SizeUnit;
    specifications_and_weight?: number[];
    shipping_fee_info?: {
        shipping_fee_for_buyer: number,
        shipping_fee_for_seller: number,
        shipping_fee_buyer_pay_type: string,
        shipping_fee_in_separate_bill: boolean
    };
    shipping_fee_pay_type?: string
}

export class AddressApplyFeePolicy {
    @observable id?: number = undefined
    @observable parentId?: number = 0
    @observable activeId?: number | string = undefined
    @observable province_gso_id?: number | string = undefined
    @observable province_name?: string = undefined
    @observable district_gso_id?: number | string = undefined
    @observable district_name?: string = undefined
    @observable ward_gso_id?: number | string = undefined
    @observable ward_name?: string = undefined
    @observable isCheck?: boolean = false;
    @observable toggle?: boolean = false;
    @observable country_code?: number = 84
    @observable country_name?: string = "Việt Nam"
    @observable type?: "nation" | "province" | "district" | "ward" = undefined

    constructor() {
        makeObservable(this)
    }
}

export class IProvinceShipping {
    id?: number
    name?: string
    gso_id?: string
    constructor() {
        makeObservable(this)
    }
}

export class INationShipping {
    id?: number
    country_code?: number
    country_name?: string
    constructor() {
        makeObservable(this)
    }
}
export class IDistrictShipping {
    id?: number
    name?: string
    gso_id?: string
    province_gso_id?: string
    constructor() {
        makeObservable(this)
    }
}
export class IWardShipping {
    id?: number
    name?: string
    gso_id?: string
    district_gso_id?: string

    constructor() {
        makeObservable(this)
    }
}
