import { ICountingUnit, IOrder, ITax, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, TYPE_CONTENT_CONTRACT } from "../based/servers"
import { InCommingPlanModel } from "./accountant-bill-model"
import { AddressModel } from "./address-model"
import { ContractTemplateModel } from "./contract-template-model"
import { InventoryImportDocumentModel } from "./import-warehouse-model"
import { TaxAddressModel } from "./tax-address-model"

export class ContractsModel {
    created_at?: string
    created_by_id?: number
    created_by_name?: string
    contract_name?: string
    attachments?: any
    status?: CONTRACTS_STATUS
    contract_content?: TYPE_CONTENT_CONTRACT
    contract_customer_id?: number
    object_type?: CONTRACT_OBJECT_TYPE
    object_id?: number
    contract_customer_serialized_data?: {
        address: string
        bank_account: string
        bank_branch: string
        code: string
        dob: string
        position: string
        company_name: string
        phone_number: string
        legal_representative?: string
        email: string,
        MST: string,
        object_name: string,
        clue?: {
            id: number
            fullName: string
            position: string
            phone_number: string
        }
    }
    contract_customer_type?: number
    contract_files?: any
    contract_number?: string
    contract_options?: any
    contract_template?: ContractTemplateModel
    contract_type?: CONTRACTS_TYPE
    contract_value?: number
    currency_code?: string
    description?: string
    documents?: InventoryImportDocumentModel[]
    end_date?: string
    start_date?: string
    id?: number
    payment_cycle_type?: string | number
    payment_method?: number
    invoice_vats?: {
        is_vat: number
        output_type: CONTRACT_EXPORT_INVOICE_TIMES
        single_out: string
        multiple_outs: {
            paymet_cycle_befor: string,
            at_specific_times: {
                date: string
                price: number
            }[]
        }
        vat_address: TaxAddressModel
    }
    payment_requests?: {
        is_payment: number
        payment_document_required: string[]
        paymet_cycle_befor: string
    }

    maintenances?: {
        is_maintenance: number
        is_warranty: number
        is_policy_maintenance: number
        is_policy_warranty: number
        policy_maintenance_content: string
        policy_warranty_content: string
        policy_maintenance: string
        policy_warranty: string
    }
    process_by_entity_type_id?: null
    process_by_id?: null
    process_by_name?: null

    payment_serialized_data?: {
        is_deposit: IS_DEPOSIT
        deposits: {
            down_payment: string
            pay_deposit: { date: string, type: CONTRACT_DEPOSIT_TYPE }
            refund_deposit: { date: string, type: CONTRACT_DEPOSIT_REFUND_TYPE }
        },
        payment_cycle: {
            payment_cycle_type: CONTRACT_PAYMENT_PERIOD_TYPE
            payment_cycle_number: {
                date: string
                paymet: number
            }[]
        }
        payment_method: CONTRACT_PAYMENT_METHOD
    }
    products?: ProductContractSimpleDetail[] = []
    shipping_vendors?: {
        ship_vendor_code?: string,
        ship_vendor_id?: number,
        shipping_fee: number,
        shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE,
        shipping_fee_for_buyer?: number,
        shipping_fee_for_seller?: number,
        shipping_fee_in_separate_bill?: boolean,
        shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE,
        shipping_address: AddressModel
    }
    sign_by_entity_type_id?: number
    sign_by_id?: number
    sign_by_name?: string
    signing_date?: string
    url?: string
    order?: IOrder[]
    income_sheet: InCommingPlanModel[] = []
    income_plan: InCommingPlanModel[] = []
    contract_id?: number

    totalProductValue() {
        return this.products?.reduce((partialSum, a) => partialSum + Number(a.totalProductValue()) || 0, 0);
    }

    totalTaxProduct() {
        return this.products?.reduce((partialSum, a) => partialSum + Number(a.totalTaxIncurred()) || 0, 0);
    }
}

export class ProductContractSimpleDetail {
    quality?: string
    note?: string
    product_id?: number
    name?: string
    sku?: string
    barcode?: string
    image_ids?: number[]
    customer_group_id?: number
    counting_units?: ICountingUnit[]
    expected_qty?: {
        qty: number
        counting_unit_id: number
        counting_unit_name: string
        price: number
        value_total: number
    }[] = []
    taxes?: ITax[] = []

    totalProductValue() {
        return this.expected_qty?.reduce((partialSum, a) => partialSum + a.value_total || 0, 0);
    }
    totalTaxIncurred() {
        if (this?.taxes && this?.taxes?.length > 0) {
            return this.taxes?.map(x => Number(x?.rate) * Number(this.totalProductValue()) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }
}

export class ContractOptionDeposit {
    total_pay!: number;
    is_deposit?: boolean;
    deposit_money!: number;
    option_one_deposit: {
        type?: CONTRACT_DEPOSIT_TYPE;
        day?: number;
    } = {
            type: undefined,
            day: undefined
        };
    back_deposit: {
        type?: CONTRACT_DEPOSIT_REFUND_TYPE;
        day?: number;
    } = {
            type: undefined,
            day: undefined
        };
    deposit_money_option: {
        type?: CONTRACT_DEPOSIT_TYPE,
        day?: number,
    } = {
            type: undefined,
            day: undefined
        };
    data_deposit: {
        day: number;
        price: number;
    }[] = []
}

export enum CONTRACTS_TYPE {
    ALL = 0, // Tất cả    
    BUY = 1, // mua
    SELL = 2, // bán
    RULE = 3, // nguyên tắc,
    OTHER = 4, // khác
    ADDENDUM = 5, // Phụ lục hợp đồng
}

export enum CONTRACTS_STATUS {
    ALL = 0, // tất cả 
    NEW = 1, // mới
    STILL_VALID = 2, // còn hiệu lực
    EXPIRES = 3, // hết hiêu lực
    CANCELED = 4, // hủy bỏ
    TYPING = 5, //đang soạn
    CANCEL_OUTRIGHT = 6, // hủy ngang
    COMPLETED = 7
}

export enum CONTRACT_PAYMENT_METHOD {
    CASH = 1,
    INTERNET_BAKING = 2,
    OTHER = 3
}

export enum CONTRACT_OBJECT_TYPE {
    PERSONAL = 1,
    COMPANY = 2
}

export enum CONTRACT_DEPOSIT_TYPE {
    PAY_DEPOSIT_NOW = 1,
    PAY_DEPOSIT_AT_FIRST_PERIOD = 2,
    PAY_AT_FURUE_DATE = 3
}

export enum CONTRACT_DEPOSIT_REFUND_TYPE {
    DEPOSIT_REFUND_AT_LAST_PERIOD = 1,
    DISCOUND_AT_LAST_PERIOD = 2,
    REFUND_AT_DATE = 3
}

export enum CONTRACT_PAYMENT_PERIOD_TYPE {
    ONE = 1,
    MULTIPLE = 2,
}

export enum CONTRACT_EXPORT_INVOICE_TIMES {
    ONE = 1,
    MULTIPLE = 2,
}

export enum CONTRACT_EXPORT_VAT_INVOINCE_TYPE {
    EXPORT_ONE = "export_one",
    EXPORT_MULTIPLE = "export_multiple",
}
export enum CONTRACT_EXPORT_VAT_INVOICE_OPTION {
    BEFORE_PERIOD_CIRCLE = "before_period_circle",
    AT_SPECIAL_DATE = "at_special_date",
}

export enum CONTRACT_SHIPPING_FEE_PAY_TYPE {
    SELLER = 'SELLER',
    BUYER = 'BUYER',
    BOTH = 'BOTH',
}

export enum CONTRACT_SHIPPING_FEE_BUYER_PAY_FOR_TYPE {
    FOR_SHIPPING_PARTNER = "shipping_partner",
    FOR_SELLER = "seller",
}

export enum CONTRACT_SUBJECT_TYPE {
    CUSTOMER = 1,
    CONTACT = 2
}

export enum IS_DEPOSIT {
    YES = 1,
    NO = 0
}

export enum IS_EXPORT_VAT_INVOICE {
    YES = 1,
    NO = 0
}

export enum IS_PROPOSE_PAYMENT {
    YES = 1,
    NO = 0
}

export enum IS_SELLER_TRANSFER {
    YES = 1,
    NO = 0
}

export enum IS_GAURENTEE {
    YES = 1,
    NO = 0
}

export enum IS_MAINTAINCE {
    YES = 1,
    NO = 0
}
