import { ArrayMinSize, ArrayNotEmpty, IsArray, IsNotEmpty, ValidateNested } from "class-validator";
import { makeObservable, observable, reaction } from "mobx";
import { ADDRESS_TYPE, AddressApplyFeePolicy, DIMENSION_MESUREMENT_UNIT, SHIPPING_FEE_PAY_TYPE_IN_POLICY, SHIPPING_PRICE_POLICY, SizeDimension, WEIGHT_MEASUREMENT_UNIT } from "../../../models";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE } from "./order.param";


export class ValidateCreateShippingPolicy {
    @IsNotEmpty({ message: 'error_warehouse_manager' })
    policy_name?: string;

    @ValidateNested()
    @IsArray()
    @ValidateNested({ each: true })
    @ArrayMinSize(1)
    list_address?: AddressApplyFeePolicy[];

}

export class ValidateSelectProvince {
    @IsArray()
    @ValidateNested({ each: true })
    @ArrayNotEmpty({ message: 'error_choose_products' })
    provinces?: AddressApplyFeePolicy[];
}

class SizeObject {
    @observable size_from: SizeDimension = new SizeDimension()
    @observable size_to: SizeDimension = new SizeDimension()
    @observable dimensionUnit: DIMENSION_MESUREMENT_UNIT = DIMENSION_MESUREMENT_UNIT.CENTERMETER
    @observable isCheckAny: boolean = false
    constructor() {
        makeObservable(this)
    }

}
class MassObject {
    @observable mass_from: number = 0
    @observable mass_to: number = 0
    @observable massUnit: WEIGHT_MEASUREMENT_UNIT = WEIGHT_MEASUREMENT_UNIT.GRAM
    @observable isCheckAny: boolean = false
    constructor() {
        makeObservable(this)
    }
}

export class OutBoundAđressModel {
    @observable type?: ADDRESS_TYPE
    @observable id?: number
    @observable name?: string
    @observable province_name?: string
    @observable province_gso_id?: number
    @observable district_name?: string
    @observable district_gso_id?: number
    @observable ward_name?: string
    @observable ward_gso_id?: number
    @observable address?: string

    constructor() {
        makeObservable(this)
    }
}


export class DataCreateSetupShippingFeeModel {
    @observable isCheckValidate = false
    @observable id?: number
    @observable policy_name?: string = ""
    @observable description?: string = ""
    @observable nations: AddressApplyFeePolicy[] = [{ country_code: 84, country_name: "Việt Nam" }];
    @observable provinces: AddressApplyFeePolicy[] = [];
    @observable list_address: AddressApplyFeePolicy[] = []
    @observable addressSelected?: (OutBoundAđressModel)[] = []
    @observable isCheckProvince?: boolean = false
    @observable isCheckRegion?: boolean = false
    @observable specifications_and_weight?: number[] = []
    @observable address_type?: ADDRESS_TYPE = ADDRESS_TYPE.WAREHOUSE
    @observable massPerOneUnit?: WEIGHT_MEASUREMENT_UNIT = WEIGHT_MEASUREMENT_UNIT.GRAM
    @observable pricePolicyApplyType: SHIPPING_PRICE_POLICY = SHIPPING_PRICE_POLICY.FIX_PRICE
    @observable fix_price: number = 0
    @observable price_per_weight: number = 0
    @observable size: SizeObject = new SizeObject()
    @observable mass: MassObject = new MassObject()
    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE_IN_POLICY = SHIPPING_FEE_PAY_TYPE_IN_POLICY.SELLER;
    @observable shipping_fee: number = 0;
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE = SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR;
    @observable shipping_fee_for_buyer: number = 0;
    @observable shipping_fee_for_seller: number = 0;
    @observable shipping_fee_in_separate_bill?: boolean = undefined;

    @observable erorPolicyName?: string = undefined
    @observable erorSelectRegion?: string = undefined
    @observable erorSelectProvince?: string = undefined
    @observable errorSelectWarehouse?: string = undefined
    @observable errorSelectSpecification?: string = undefined
    @observable errorFillFixPrice?: string = undefined
    @observable errorFillPricePerOne?: string = undefined
    @observable errorMassInput?: string = undefined
    @observable errorSizeINput?: string = undefined



    constructor() {
        makeObservable(this)

        reaction(
            () => this.pricePolicyApplyType,
            () => this.updateShippingFee()
        );

        reaction(
            () => this.fix_price,
            () => this.updateShippingFee()
        );

        reaction(
            () => this.price_per_weight,
            () => this.updateShippingFee()
        );
    }

    updateShippingFee() {
        if (this.pricePolicyApplyType === SHIPPING_PRICE_POLICY.FIX_PRICE) {
            this.shipping_fee = this.fix_price;
        } else if (this.pricePolicyApplyType === SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT) {
            this.shipping_fee = this.price_per_weight;
        }
    }
}