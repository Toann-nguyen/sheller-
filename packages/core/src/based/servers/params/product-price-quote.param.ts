import { makeObservable, observable, reaction } from "mobx"
import moment from "moment"
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, CompanyModel, CONTACT_JOB_TYPE, ContactJobModel, InventoryImportDocumentModel, PRODUCT_QUOTE_OBJECT_TYPE, PRODUCT_QUOTE_SHEET_TYPE, SEND_CUSTOMER_VIA } from "../../../models"
import { BankAccountModel } from "../../../models/bank-account-model"
import { IQuantityCompound } from "./import_warehouse.param"
import { IProduct, ITax } from "./product.param"



export class ProductQuoteRecipentModel {
    @observable id?: number = undefined
    @observable name?: string = ''
    @observable phoneNumber?: string = ''
    @observable address?: string = ''
    @observable companyName?: string = ''
    @observable message?: string = ''
    @observable sendVia?: number = SEND_CUSTOMER_VIA.EMAIL
    @observable isSendManual?: boolean = false
    @observable isSendAuto?: boolean = false
    @observable emmailSelected?: string = ""
    @observable jobs?: ContactJobModel[] = []
    @observable emails?: string[] = []
    constructor() {
        makeObservable(this)
    }

    get getTheDefaultJobs(): ContactJobModel | undefined {
        let defaultJob = this.jobs?.find(x => x.is_default)
        if (defaultJob) {
            return defaultJob
        }
        return undefined
    }
}

export class DataProductPriecParamModel {
    id?: number = undefined
    @observable customer_group_id?: number = 0
    @observable name?: string = ""
    @observable created_at?: string = moment().format("DD/MM/YYYY")
    @observable approval_status?: APPROVE_PRODUCT_QUOTE_SHEET_TYPE = APPROVE_PRODUCT_QUOTE_SHEET_TYPE.UNAPPROVED
    @observable customer_type?: PRODUCT_QUOTE_OBJECT_TYPE = undefined
    @observable subject_type?: CONTACT_JOB_TYPE = CONTACT_JOB_TYPE.PERSONAL

    @observable quote_recipent?: ProductQuoteRecipentModel = new ProductQuoteRecipentModel()
    @observable default_enterprise?: CompanyModel = new CompanyModel()
    @observable enterpriseBankAccount?: BankAccountModel = new BankAccountModel()
    @observable step: PRODUCT_QUOTE_SHEET_TYPE = PRODUCT_QUOTE_SHEET_TYPE.NEW
    @observable status?: PRODUCT_QUOTE_SHEET_TYPE = undefined
    @observable product_list: ProductInQuotationSheet[] = []
    @observable isCheckValidate: boolean = false
    @observable is_transport?: number = 0 // 0: không cần vận chuyển, 1: có vận chuyển
    @observable shipping_fee?: any = undefined
    @observable start_date?: moment.Moment = moment().add('day', 1)
    @observable end_date?: moment.Moment = moment(this.start_date).add('day', 2);
    @observable pdf_id?: number = undefined
    @observable activePrint?: boolean = false

    @observable file_documents?: File[] = [];
    @observable file_send_auto?: File = undefined;
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable documents?: InventoryImportDocumentModel = undefined;
    @observable attachments: InventoryImportDocumentModel[] = [];
    @observable confirm_documents?: boolean = false;

    @observable error_name?: string = undefined;
    @observable error_customer?: string = undefined;
    @observable error_product?: string = undefined;
    constructor() {
        makeObservable(this)

        reaction(
            () => this.start_date,
            (start_date) => {
                this.end_date = moment(start_date).add('day', 2);
            }
        );
    }
    get totalProductAmount() {
        return this.product_list.map(x => x.totalAmountExpected).reduce((partialSum, a) => partialSum + a, 0);
    }

    get totalProductTax() {
        return this.product_list.map(x => x.totalTaxesExprected).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalProductPayment() {
        return Number(this.totalProductTax) + Number(this.totalProductAmount);
    }

    get totalProductPaymentWithShipping() {
        return Number(this.totalProductPayment || 0) + Number(this.shipping_fee || 0);
    }
}

export class ProductInQuotationSheet extends IProduct {
    @observable expected_quantity: IQuantityCompound[] = [new IQuantityCompound()];
    @observable taxes: ITax[] = [new ITax()];
    @observable customer_group_id?: number = undefined;
    @observable isValidated: boolean = false;
    @observable errorMinLength?: string = undefined;
    @observable errorNotMatchQuantity?: string = undefined;
    @observable erorrQuality?: string = undefined;
    constructor() {
        super()
        makeObservable(this)
    }
    get totalAmountExpected() {
        return this?.expected_quantity?.map(x => Number(x.totalAmount)).reduce((partialSum, a) => partialSum + a, 0);
    }

    get totalTaxesExprected() {
        if (this?.taxes?.length > 0) {
            return this?.taxes?.map(x => Number(x?.rate) * Number(this.totalAmountExpected) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }
}