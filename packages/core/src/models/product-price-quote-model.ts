import { ICountingUnit, IProductPriceSetting, ITax } from "../based/servers";
import { CONTACT_JOB_TYPE } from "./contact-job-model";
import { InventoryImportDocumentModel } from "./import-warehouse-model";

export class ProductQuoteDocumentsModel extends InventoryImportDocumentModel {
}

export class ProductPriceQuoteModel {
    id?: number;
    created_at?: string;
    refuse_reason?: string;
    reason_type?: REASON_REFUSE_APPROVE_PRODUCT_QUOTE;
    reason_description?: string;
    approval_status?: APPROVE_PRODUCT_QUOTE_SHEET_TYPE
    status?: PRODUCT_QUOTE_SHEET_TYPE
    name?: string;
    products?: ProductInQuoteBillDetail[]
    transport?:
        {
            is_transport: number,
            price: string | number
        };
    amount?: number;
    address_name?: string;
    // object_id?: number;
    // object_type?: number;
    customer_id?: number;
    object_company_id?: number;
    object_id?: number;
    object_type?: CONTACT_JOB_TYPE;
    subject_type?: CONTACT_JOB_TYPE;
    customer_type?: PRODUCT_QUOTE_OBJECT_TYPE
    object_name?: string;
    object_phone?: string;
    object_company?: string;
    object_address?: string;
    start_date?: string;
    end_date?: string;
    total_amount_money?: string;
    total_amount_taxes?: string;
    total_amount?: string;
    pdf_id?: number;
    created_by_id?: number;
    created_by_name?: string;
    send_type?: SEND_CUSTOMER_VIA;
    send_message?: string;
    attachments?: ProductQuoteDocumentsModel[]
    documents?: ProductQuoteDocumentsModel
}

export class ProductInQuoteBillDetail {
    quality?: string
    note?: string
    product_id?: number
    name?: string
    sku?: string
    barcode?: string
    image_ids?: number[]
    customer_group_id?: number
    price_settings?: IProductPriceSetting[]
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

export enum PRODUCT_QUOTE_SHEET_TYPE {
    ALL = 0,
    NEW = 1,
    ACCEPTED = 2,
    SEND_CUSTOMER = 3,
    COMPLETED = 4,
    CANCELED = 5,
    DRAFT = 6,
}

export enum APPROVE_PRODUCT_QUOTE_SHEET_TYPE {
    ALL = -1,
    UNAPPROVED = 0,
    WAIT_APPROVE = 1,
    APPROVED = 2,
    REJECT = 3,
}

export enum REASON_REFUSE_APPROVE_PRODUCT_QUOTE {
    INCONSISTENT = 1,
    OTHER = 2,

}

export enum SEND_CUSTOMER_VIA {
    EMAIL = 1,
    MANUAL = 2,
    MEDIA = 3
}

export enum PRODUCT_QUOTE_OBJECT_TYPE {
    LEAD = 1,
    CUSTOMER = 2
}
