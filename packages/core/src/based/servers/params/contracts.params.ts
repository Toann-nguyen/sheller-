import { makeObservable, observable, reaction } from "mobx";
import moment from "moment";
import { AddressModel, CONTRACTS_STATUS, CONTRACTS_TYPE, CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE, CONTRACT_EXPORT_INVOICE_TIMES, CONTRACT_EXPORT_VAT_INVOICE_OPTION, CONTRACT_OBJECT_TYPE, CONTRACT_PAYMENT_METHOD, CONTRACT_PAYMENT_PERIOD_TYPE, CONTRACT_SHIPPING_FEE_BUYER_PAY_FOR_TYPE, CONTRACT_SHIPPING_FEE_PAY_TYPE, CONTRACT_SUBJECT_TYPE, CompanyModel, ContactJobModel, ContactModel, ContractOptionDeposit, ContractTemplateModel, CustomerModel, IS_DEPOSIT, IS_EXPORT_VAT_INVOICE, IS_GAURENTEE, IS_MAINTAINCE, IS_PROPOSE_PAYMENT, IS_SELLER_TRANSFER, InventoryImportDocumentModel, ShippingPartnerModel, TaxAddressModel } from "../../../models";
import { BankAccountModel } from "../../../models/bank-account-model";
import { IQuantityCompound } from "./import_warehouse.param";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from "./order.param";
import { IProduct, ITax } from "./product.param";

export enum TYPE_CONTENT_CONTRACT {
    PRODUCT_NEED_BUY = 1,
    ACCOR_TO_ORDER = 2
}

export class ProductInContractModel extends IProduct {
    @observable expected_quantity: IQuantityCompound[] = [new IQuantityCompound()];
    @observable taxes: ITax[] = [new ITax()];
    @observable customer_group_id?: number = undefined;
    @observable discount: number = 0;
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

export class PaymentPeriodDetail {
    @observable date?: moment.Moment = undefined;
    @observable payment_total: string = "0";
    constructor() {
        makeObservable(this)
    }
}

export class VATExportTimesDetail {
    @observable date?: moment.Moment = undefined;
    @observable vat_total: string = "0";
    constructor() {
        makeObservable(this)
    }
}

export class ContractDocumentSetRequiredModel {
    @observable document_name: string = "";
    constructor() {
        makeObservable(this)
    }
}

type ContractDepositOption = {
    type: CONTRACT_DEPOSIT_TYPE
    date?: moment.Moment
}

type ContractRefundDepositOption = {
    type: CONTRACT_DEPOSIT_REFUND_TYPE
    date?: moment.Moment
}

export class CreateContractsModel {

    //validate eror file
    @observable errorChoseCustoemr?: string = undefined
    @observable erroChoseTemplateContract?: string = undefined
    @observable errorFillContractValue?: string = undefined
    @observable errorFillContractNumber?: string = undefined


    //contract basic infor
    @observable customer_group_id?: number = 0
    @observable status?: CONTRACTS_STATUS = CONTRACTS_STATUS.TYPING
    @observable id?: number = undefined
    @observable customer?: CustomerModel = new CustomerModel();
    @observable contract_subject_type?: CONTRACT_SUBJECT_TYPE = undefined;
    @observable buyer_subject_type?: CONTRACT_OBJECT_TYPE = CONTRACT_OBJECT_TYPE.PERSONAL;
    @observable contact?: ContactModel = new ContactModel()
    @observable default_enterprise?: CompanyModel = new CompanyModel()
    @observable default_bankAccount?: BankAccountModel = new BankAccountModel()
    @observable enterPriseDefaultBankAccount?: BankAccountModel = new BankAccountModel()
    @observable type?: CONTRACTS_TYPE = CONTRACTS_TYPE.BUY
    @observable contract_value: number = 0
    @observable contract_number?: string = undefined
    @observable sign_date?: moment.Moment = moment();
    @observable effect_date_from?: moment.Moment = moment()
    @observable effect_date_to?: moment.Moment = moment().add('day', 2);
    @observable contract_template?: ContractTemplateModel = undefined
    @observable isCheckValidate: boolean = false;

    @observable radio_category?: number = 1
    @observable radio_unit?: number = 1
    @observable radio_price?: number = 1
    @observable radio_total?: number = 1
    @observable check_hidden_unit?: boolean = false
    @observable check_hidden_price?: boolean = false
    @observable check_hidden_total?: boolean = false

    //contracts content
    @observable type_content_contract?: TYPE_CONTENT_CONTRACT = TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY
    @observable product_list: ProductInContractModel[] = []


    //payment method
    @observable deposit_options: ContractDepositOption = { type: CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE, date: undefined }
    @observable refund_deposit_options: ContractRefundDepositOption = { type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD, date: undefined }
    @observable payment_method?: CONTRACT_PAYMENT_METHOD = CONTRACT_PAYMENT_METHOD.CASH
    @observable is_deposit?: IS_DEPOSIT = IS_DEPOSIT.NO
    @observable deposit?: string = ""
    @observable once_period_pay_date?: moment.Moment = moment()
    @observable option_payment: CONTRACT_PAYMENT_PERIOD_TYPE = CONTRACT_PAYMENT_PERIOD_TYPE.ONE
    @observable payment_period_lists: PaymentPeriodDetail[] = [new PaymentPeriodDetail(), new PaymentPeriodDetail()]
    @observable option_deposit?: ContractOptionDeposit = {
        total_pay: 1,
        is_deposit: false,
        deposit_money: 0,
        back_deposit: {
            // type: OPTION_BACKDEPOSIT.END,
            type: undefined,
            day: undefined
        },
        deposit_money_option: {
            type: undefined,
            day: undefined
            // type: OPTION_TIME_PAYMENT_DEPOSIT.NOW
        },
        data_deposit: [{
            day: moment().valueOf(),
            price: 0,
        }],
        option_one_deposit: {
            type: undefined,
            day: undefined
            // type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW
        }
    }


    // vat
    @observable number_days_before_pay?: string = "0"
    @observable is_export_vat_invoince?: IS_EXPORT_VAT_INVOICE = IS_EXPORT_VAT_INVOICE.NO
    @observable export_vat_adress?: TaxAddressModel = undefined
    @observable vat_export_times_type: CONTRACT_EXPORT_INVOICE_TIMES = CONTRACT_EXPORT_INVOICE_TIMES.ONE
    @observable once_period_export_date?: moment.Moment = moment()
    @observable vat_mutiple_export_options: CONTRACT_EXPORT_VAT_INVOICE_OPTION = CONTRACT_EXPORT_VAT_INVOICE_OPTION.BEFORE_PERIOD_CIRCLE
    @observable vat_export_times: VATExportTimesDetail[] = [new VATExportTimesDetail(), new VATExportTimesDetail()]

    // propose payment
    @observable propose_payment_before?: string = "0"
    @observable required_document_set: ContractDocumentSetRequiredModel[] = [new ContractDocumentSetRequiredModel()]
    @observable is_propose_payment?: IS_PROPOSE_PAYMENT = IS_PROPOSE_PAYMENT.NO


    // shipping infor
    @observable is_seller_transfer?: IS_SELLER_TRANSFER = IS_SELLER_TRANSFER.NO
    @observable shipping_partner_code?: string = undefined
    @observable ship_vendor_id?: number = undefined
    @observable shipping_partner_select?: ShippingPartnerModel = undefined
    @observable fee_payer_type?: CONTRACT_SHIPPING_FEE_PAY_TYPE = CONTRACT_SHIPPING_FEE_PAY_TYPE.SELLER
    @observable pay_direct_type?: CONTRACT_SHIPPING_FEE_BUYER_PAY_FOR_TYPE = CONTRACT_SHIPPING_FEE_BUYER_PAY_FOR_TYPE.FOR_SELLER
    @observable seperate_shipping_fee_invoice?: boolean = false
    @observable shipping_address?: AddressModel = undefined
    @observable fee_percent_buyer_incur?: string = "0"
    @observable fee_percent_seller_incur?: string = "0"

    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE = undefined;
    @observable shipping_fee: number = 0;
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE = undefined;
    @observable shipping_fee_for_buyer: number = 0;
    @observable shipping_fee_for_seller: number = 0;
    @observable shipping_fee_in_separate_bill?: boolean = undefined;
    @observable people_payment_shipping?: any = undefined;

    // gaurentee
    @observable is_guarantee?: IS_GAURENTEE = IS_GAURENTEE.NO
    @observable is_maintainace?: IS_MAINTAINCE = IS_MAINTAINCE.NO
    @observable is_active_write_gaurantee?: boolean = true
    @observable is_active_write_maintain?: boolean = true
    @observable month_maintaince?: string = ""
    @observable month_gaurantee?: string = ""
    @observable gaurantee_policy?: string = ""
    @observable maintaince_policy?: string = ""

    //upload file
    @observable file_documents?: File[] = [];
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable documents?: InventoryImportDocumentModel[] = [];
    @observable confirm_documents?: boolean = false;

    get totalBuyerShippingFeeIncur() {
        return Math.round(Number(this.shipping_fee) * (Number(this.fee_percent_buyer_incur) / 100))
    }

    get totalSellerShippingFeeIncur() {
        return Math.round(Number(this.shipping_fee) * (Number(this.fee_percent_seller_incur) / 100))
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

    get getTheDefaultJobs(): ContactJobModel | undefined {
        let defaultJob: ContactJobModel | undefined
        if (this.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            defaultJob = this.contact?.jobs?.find(x => x.is_default)
        }
        if (this.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            defaultJob = this.customer?.jobs?.find(x => x.is_default)
        }
        return defaultJob
    }

    get total_payment_price_plan() {
        let feeShipping = 0;
        if (this.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR) {
            feeShipping = 0
        }
        if (this.shipping_fee_buyer_pay_type == SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            if (!this.shipping_fee_in_separate_bill) {
                feeShipping = this.shipping_fee_for_buyer;
            } else {
                feeShipping = 0
            }
        }
        return this.totalProductPayment + feeShipping;
    }


    constructor() {
        makeObservable(this)

        reaction(
            () => this.total_payment_price_plan,
            (total_payment_price_plan) => {
                this.contract_value = total_payment_price_plan;
            }
        );
    }
}

export const dataBackDepositContract = [
    {
        type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD,
        name: 'back_deposit_end',
    },
    {
        type: CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE,
        name: 'back_deposit_day',
    },
]

export const dataTimePaymentDepositContract = [
    {
        type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
        name: 'payment_deposit_now',
    },
    {
        type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD,
        name: 'payment_deposit_same_first_day',
    },
    {
        type: CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE,
        name: 'payment_enter_day',
    },
]

export const paymentOneDepositContractType = [
    {
        type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
        name: 'pay_now',
    },
    {
        type: CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE,
        name: 'payment_enter_day',
    },
]

