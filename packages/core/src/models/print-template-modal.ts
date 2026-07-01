import { IOrder, ProductQuoteRecipentModel } from "../based/servers";
import { CompanyModel } from "./company-model";
import { ContractsModel } from "./contracts-model";
import { CustomerModel } from "./customer-model";
import { LegalModel } from "./legal-model";
import { ListAccountModel } from "./list-account-model";
import { PaymentMethodModel } from "./payment-method-model";
import { IUser } from "./user-model";

export interface ExpensePrintTemplateModal {
    header?: AccountingPrintheaderType
    code?: string;
    amount?: string;
    created_at?: moment.Moment;
    order?: IOrder
    contract?: Partial<ContractsModel>
    receiver_name?: string;
    descriptions?: string;
    receiver_address?: string | undefined;
    province?: string | undefined;
    district?: string | undefined;
    ward?: string | undefined;
    created_by?: IUser
    money_account?: ListAccountModel
    payment_method?: PaymentMethodModel
    footer?: AccountingPrintFooterType
}

export interface ReceiptPrintTemplateModal {
    header?: AccountingPrintheaderType
    footer?: AccountingPrintFooterType
    code?: string;
    amount?: string;
    created_at?: moment.Moment;
    order?: IOrder
    contract?: Partial<ContractsModel>
    payer_name?: string;
    reason?: string;
    payer_address?: string | undefined;
    province?: string | undefined;
    district?: string | undefined;
    ward?: string | undefined;
    created_by?: IUser
    money_account?: ListAccountModel
    payment_method?: PaymentMethodModel
}

export interface PaymentOrderTemplateModel {
    header?: AccountingPrintheaderType
    code?: string;
    amount?: string;
    created_at?: moment.Moment;
    created_by_name?: string;
    payment_method_name: string;
    bank_account_name?: string;
    bank_receiver_name?: string;
    bank_account_number?: string;
    receiver_name?: string;
    receiver_address?: string | undefined;
    request_by_name?: string;
    descriptions?: string;
    province?: string | undefined;
    district?: string | undefined;
    ward?: string | undefined;
    spending_plan_code?: string
    document_list: string[]
    approver_count: number
}
export interface AdvancedOrderTemplateModel {
    header?: AccountingPrintheaderType
    code?: string;
    amount?: string;
    created_at?: moment.Moment;
    receiver_name?: string;
    created_by_name?: string;
    payment_method_name: string;
    bank_account_name?: string;
    bank_receiver_name?: string;
    bank_account_number?: string;
    advances_date?: moment.Moment;
    receiver_address?: string | undefined;
    request_by_name?: string;
    descriptions?: string;
    province?: string | undefined;
    district?: string | undefined;
    ward?: string | undefined;
    spending_plan_code?: string
    document_list: string[]
    approver_count: number
}

export interface IPrintPosTemplate {
    company_name: string
    company_address?: string
    bill_number: string
    created_at: string
    customer?: CustomerModel
    products: IPosProductTemplate[]
    total_product_price: string
    total_tax: string
    total_discount: string
    total_payment: string
    customer_payment: string
    change: string
    qr_code: string
}

export interface ProductQuotePrintTemplate {
    code?: string;
    totalProductPaymentWithShipping?: number;
    totalProductAmount?: number;
    totalProductPayment?: number;
    totalProductTax?: number;
    quote_recipent?: ProductQuoteRecipentModel;
    enterprice?: CompanyModel;
    showPrice: boolean;
    product_list?: any[]; // Adjust the type according to the structure of the product_list
    shipping_fee?: number;
    is_profresinal?: boolean;
    is_display_footer?: boolean;
    is_accountant?: boolean;
    is_storekeeper?: boolean;
    is_signature_packing?: boolean;
    is_creator?: boolean;
    is_phone_number?: boolean;
    is_tax?: boolean;
    infoCompany?: LegalModel;
    created_at?: moment.Moment
    logoUrl?: string;
    system_publisher_logo?: string;
}

export interface IPosProductTemplate {
    name?: string
    quantity?: string
    counting_unit_name?: string
    price?: string
    total_price?: string
}

export type TemplatePrintPageType = {
    ratio: string
    header: string
    header1: string
    subtitle: string
}

export interface AccountingPrintheaderType {
    code?: string
    created_at?: moment.Moment;
    amount?: string
}
export interface AccountingPrintFooterType {
    infoCompany?: LegalModel;
    logoUrl?: string;
    system_publisher_logo?: string;
}
export interface PrintPriceSettingTableType {
    productName?: string
    atributeName?: string
    unit?: string[]
    sku?: string
    barcode?: string
    importPrice?: string
    sellerPrice?: string
}