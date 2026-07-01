import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AddressModel, ContractsModel, InCommingPlanModel, OptionDeposit, TaxAddressModel } from "../../../models";
import { IBill } from "./bill.param";
import { ProductInContractModel } from "./contracts.params";
import { IDebt, IOrder, OPTION_PAYOFF, ORDER_PAY_TYPE, OrderApproveConfig } from "./order.param";
import { CreateInComePlanDataModel } from "./planning-receipt-bill.param";

export enum PaymentTypeTab {
    BILL = 1,
    TRANSACTION = 2,
    BILL_VAT = 3,
    INCOME_PLAN = 4
}


export enum SALE_APPROVAL_STATE {
    SALE_APPROVAL_STATE_NEW = 1, // Chưa gửi
    SALE_APPROVAL_STATE_WAIT_APPROVAL = 2,// Chờ duyệt
    SALE_APPROVAL_STATE_CANCELED = 3, // Đã huỷ
    SALE_APPROVAL_STATE_APPROVED = 4, // Đã duyệt
    SALE_APPROVAL_STATE_REJECTED = 5, // Đã bị từ chối
}

export class OrderWithIcomePlanDetail extends IOrder {
    @observable total_money_in_plan_unCancel?: number = 0;
    @observable income_plan?: CreateInComePlanDataModel[] = []
    @observable income?: IBill[] = []
    @observable debt?: IDebt = undefined
    constructor() {
        super()
        makeObservable(this)

    }

    get totalMoneyUncollectionCompareToPlan() {
        return Number(this.value_total) - Number(this.total_money_in_plan_unCancel) || 0
    }

    get totalActualMoneyInBill() {
        if (this.income && this.income.length > 0) {
            return this.income?.reduce((total, item) => total + Number(item.amount), 0)
        }
        return 0
    }

    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            return this.income_plan?.reduce((total, item) => total + Number(item.expect_bill_amount), 0)
        }
        return 0
    }



    get totalUnColectionMenyPlan() {
        return Number(this.value_total) - Number(this.totalMoneyInColectionPlan)
    }

    get totalUnColectionMoneyInBill() {
        return Number(this.value_total) - Number(this.totalActualMoneyInBill)

    }
}


export class DetailOrderModel {
    @observable error_total_plan?: string = undefined;
    @observable OrderReferenceInComePlan?: OrderWithIcomePlanDetail = new OrderWithIcomePlanDetail();
    @observable selected_tax_address?: TaxAddressModel = undefined
    @observable selected_address_shipping?: AddressModel = undefined
    @observable shipping_address?: AddressModel[] = [];
    @observable tax_address?: TaxAddressModel[] = [];
    @observable bills?: IBill[] = [];
    @observable income_plans?: InCommingPlanModel[] = [];
    @observable data_contracts?: ContractsModel[] = [];
    @observable order?: IOrder = new IOrder();
    @observable selected_contracts?: ContractsModel[] = [];
    @observable updateOrder?: boolean = false;
    // @observable expected_quantity?: IQuantityCompound[] = [new IQuantityCompound()];
    @observable product_list: ProductInContractModel[] = [];
    @observable option_payment?: ORDER_PAY_TYPE = ORDER_PAY_TYPE.NO_PAY;
    @observable shipping_fee_in_separate_bill?: boolean = undefined;
    @observable discount_order: number = 0;
    @observable approval_configs?: OrderApproveConfig = undefined
    @observable sale_approval_state?: SALE_APPROVAL_STATE = SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_NEW
    @observable option_deposit?: OptionDeposit = {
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
    @observable option_payoff?: {
        type: OPTION_PAYOFF,
        day?: number,
    } = {
            type: OPTION_PAYOFF.NOW,
            day: moment().valueOf()
        }

    constructor() {
        makeObservable(this)
    }

    get totalProductAmount() {
        return this.product_list.map(x => x.totalAmountExpected).reduce((partialSum, a) => partialSum + a, 0);
    }

    get totalProductTax() {
        return this.product_list.map(x => x.totalTaxesExprected).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalProductDiscount() {
        return this.product_list.map(x => x.discount).reduce((partialSum, a) => partialSum + a, 0) || 0;
    }
    get totalProductPayment() {
        return Number(((this.totalProductTax) + Number(this.totalProductAmount))) - (this.discount_order + this.totalProductDiscount);
    }
}

export class IDataProducts {
    @observable product_list: ProductInContractModel[] = [];
    @observable isCheckValidate: boolean = false;
    @observable order?: IOrder = new IOrder();



    constructor() {
        makeObservable(this)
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



}