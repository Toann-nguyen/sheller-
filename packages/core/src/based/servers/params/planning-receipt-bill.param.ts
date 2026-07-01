import { autorun, makeObservable, observable } from "mobx";
import moment from "moment";
import { v4 } from "uuid";
import { AccountantBillConfirmType, AddressModel, BILL_RECONCIALIATION_FAIL_REASON, BillType, ContractsModel, IUser, InCommingPlanModel, ListAccountModel, PaymentMethodModel, RECONFIRM_SOLUTION, REFFERENCE_RECEIPT_TYPE } from "../../../models";
import { AccountingCategoryInfo } from "./accounting-category.param";
import { IOrder } from "./order.param";

export class InComePlanPeriodic {
    date: string = ""
    amount: string = ""
}

export type WeeklyDayType = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday" | string

export class CreateInComePlanDataModel extends InCommingPlanModel {
    @observable idUpdate?: string
    // @observable defaultOrderBlongCategory: AccountingCategoryInfo = {
    //     id: 3,
    //     name: "Bán hàng",
    //     type: 1,
    //     parent_id: 1,
    // }
    // @observable defaultContractBlongCategory: AccountingCategoryInfo = {
    //     id: 3,
    //     name: "Hợp đồng",
    //     type: 1,
    //     parent_id: 1,
    // }
    @observable periodicType: "weekly" | "monthly" | "yearly" = "weekly"
    @observable periodic: boolean = false;
    @observable income_plans: InComePlanPeriodic[] = [];
    @observable start_date?: moment.Moment = moment();
    @observable end_date?: moment.Moment = moment().add(2, 'month');
    @observable select_data_of_year?: moment.Moment;
    @observable month_day?: number;
    @observable expect_bill_amount!: string;
    @observable slect_days: WeeklyDayType[] = []
    @observable reason?: string = "";
    @observable payement_due_date?: moment.Moment;
    @observable collection: MoneyColectionDataModel = new MoneyColectionDataModel();
    @observable referenceSubjectTypeToPlanning?: REFFERENCE_RECEIPT_TYPE = REFFERENCE_RECEIPT_TYPE.ORDER
    @observable referenceSubjectTypeToBIll?: REFFERENCE_RECEIPT_TYPE = undefined
    @observable orderSelect?: ReceiptBillReferenceByOrder = new ReceiptBillReferenceByOrder()
    @observable contractSelect?: ReceiptBillReferenceByContract = new ReceiptBillReferenceByContract()
    @observable userSelect?: ReceiptBillReferenceByUser = undefined
    @observable payerInformation?: PayeerInformation = new PayeerInformation()
    @observable step: number = 1;
    @observable status: BillType = 1;

    @observable errorSelectRef?: string = undefined
    @observable errorPayementDueDate?: string = undefined
    @observable errorPayername?: string = undefined
    @observable errorInputAmout?: string = undefined
    @observable errrorSelectAddress?: string = undefined
    @observable errorSelectReason?: string = undefined
    @observable errorSelectSpecialAddress?: string = undefined
    @observable errorSelectIncomPlan?: string = undefined

    constructor() {
        super()
        makeObservable(this)

        autorun(() => {
            let totalDays: number = this.dateRangeRetrurn.length;
            let amountPerDay: number = Math.round(Number(this.expect_bill_amount) / totalDays);
            let incomePlans: InComePlanPeriodic[] = [];
            for (let date of this.dateRangeRetrurn) {
                incomePlans.push({ date: date, amount: amountPerDay.toString() });
            }
            this.income_plans = incomePlans;
        });
    }

    get dateRangeRetrurn() {
        let date: string[] = []
        if (this.periodic) {
            if (this.periodicType === "weekly") {
                console.log("run=here")
                date = findWeeklyDate(this.start_date, this.end_date, this.slect_days)
            } else if (this.periodicType === "monthly") {
                date = findMonthlyDate(this.start_date, this.end_date, this.month_day)
            } else {
                date = findDateYearly(this.start_date, this.end_date, this.select_data_of_year)
            }
        }
        return date
    }

}


function findWeeklyDate(strDate?: moment.Moment, eDate?: moment.Moment, selDays?: WeeklyDayType[]) {
    if (strDate === undefined || eDate === undefined || selDays === undefined) return []
    const startDate = moment(strDate);
    const endDate = moment(eDate);

    const selectedDays = selDays;

    let weeklyDates: string[] = [];

    for (let m = moment(startDate); m.isBefore(endDate); m.add(1, 'days')) {
        let mEnglish = m.clone().locale('en');
        console.log(mEnglish.format('dddd'), "cloneDay")
        if (selectedDays.includes(mEnglish.format('dddd'))) {
            weeklyDates.push(m.format('YYYY-MM-DD'));
        }
    }
    return weeklyDates
}
function findMonthlyDate(strDate?: moment.Moment, eDate?: moment.Moment, sDayOfMonth?: number) {
    if (strDate === undefined || eDate === undefined || sDayOfMonth === undefined) return []

    const startDate = moment(strDate);
    const endDate = moment(eDate);

    const selectedDayOfMonth = sDayOfMonth;

    let monthlyDates: string[] = [];

    for (let m = moment(startDate); m.isBefore(endDate); m.add(1, 'days')) {
        if (m.date() === selectedDayOfMonth) {
            monthlyDates.push(m.format('YYYY-MM-DD'));
        }
    }
    return monthlyDates
}


function findDateYearly(strDate?: moment.Moment, eDate?: moment.Moment, sDayOfYear?: moment.Moment) {
    if (strDate === undefined || eDate === undefined || sDayOfYear === undefined) return []

    const startDate = moment(strDate);
    const endDate = moment(eDate);

    const selectedDayOfYear = moment(sDayOfYear);

    let yearlyDates: string[] = [];

    for (let m = moment(startDate); m.isBefore(endDate); m.add(1, 'days')) {
        if (m.dayOfYear() === selectedDayOfYear.dayOfYear()) {
            yearlyDates.push(m.format('YYYY-MM-DD'));
        }
    }
    return yearlyDates
}

export class PayeerInformation {
    @observable payer_id?: number = undefined
    @observable name: string = ""
    @observable payer_phone_number: string = ""
    @observable address?: AddressModel = new AddressModel()
    @observable reason_for_payment: string = ""
    constructor() {
        makeObservable(this)
    }

}

export class MoneyColectionDataModel extends InCommingPlanModel {
    @observable tempBillID?: number = undefined
    @observable code?: string = ""
    @observable isAllocation: boolean = true
    @observable order?: IOrder = new IOrder()
    @observable contract?: ContractsModel = new ContractsModel()
    @observable amount?: any = undefined
    @observable collected_date?: moment.Moment = moment() // ngày thu tiền
    @observable primary_collecter: IUser = new IUser() // ngươi đầu tiền thu tiền
    @observable collecter: IUser = new IUser() // người thu tiền
    @observable controller: IUser = new IUser() // Người đối soát
    @observable payment_method_id?: number = undefined
    @observable money_account_id?: number = undefined
    @observable payment_method?: PaymentMethodModel = undefined
    @observable money_account_select?: ListAccountModel = undefined
    @observable optionActive?: RECONFIRM_SOLUTION = undefined

    @observable category?: CategoryInBillDetail[] = [] // phân bổ
    @observable payerInformation: PayeerInformation = new PayeerInformation()
    @observable real_bill_amount?: string = ""
    @observable new_phone_number?: string = ""

    @observable is_update_amount: boolean = false
    @observable is_update_money_account: boolean = false
    @observable is_update_payer_info: boolean = false

    @observable errorSelectPaymentMethod?: string = undefined
    @observable errorMoneyCollect?: string = undefined
    @observable errorAllocation?: string = undefined
    @observable errorAllocationAmountToOrder?: string = undefined
    @observable errorAllocationAmountToContract?: string = undefined
    @observable errorConfirmMessage?: string = undefined
    @observable errorPhone?: string = undefined

    @observable errorSelectRef?: string = undefined
    @observable errorPayementDueDate?: string = undefined
    @observable errorPayername?: string = undefined
    @observable errorInputAmout?: string = undefined
    @observable errrorSelectAddress?: string = undefined
    @observable errorSelectReason?: string = undefined
    @observable errorSelectSpecialAddress?: string = undefined
    @observable errorSelectIncomPlan?: string = undefined
    @observable errorSelectSolution?: string = undefined
    @observable errorSelectPartToUpdate?: string = undefined

    //Đối soát
    @observable accounts_receipt?: string = undefined
    @observable confirm_mesage: string = ""
    @observable accoutantConfirmType: AccountantBillConfirmType = AccountantBillConfirmType.PAY_FULL_CORRECT
    @observable select_confirm_reason: BILL_RECONCIALIATION_FAIL_REASON[] = []
    constructor() {
        super()
        makeObservable(this)
    }
}
export class CategoryInBillDetail extends AccountingCategoryInfo {
    @observable uuid = v4()
    @observable orderList: IOrder[] = []
    @observable orderSelect?: IOrder = new IOrder()
    @observable isCheck: boolean = true
    @observable amount: string = ""
    @observable subCategory?: SupportAllocation[] = []

    @observable errorAmount?: string = undefined
    @observable errorOrder?: string = undefined
    @observable errorAllocation?: string = undefined
    @observable errorTotalSubCateGory?: string = undefined
    constructor() {
        super()
        makeObservable(this)
    }
}


export class SupportAllocation extends AccountingCategoryInfo {
    @observable amount: string = ""
    constructor() {
        super()
        makeObservable(this)
    }

}

export class RevenueAllocation {
    @observable order?: IOrder[] = [];
    @observable money_count?: string = ""
    constructor() {
        makeObservable(this)
    }
}

export class ReceiptBillReferenceByContract extends ContractsModel {
    @observable payerInformation: PayeerInformation = new PayeerInformation()
    @observable order: IOrder[] = []
    @observable income_sheet: InCommingPlanModel[] = []
    @observable income_plan: InComePlanObjectHandleModel[] = []
    constructor() {
        super()
        makeObservable(this)
    }

    get totalAmountCollectted() {
        if (this.income_sheet && this.income_sheet.length > 0) {
            return this.income_sheet?.reduce((total, item) => total + Number(item.amount), 0)
        }
        return 0
    }

    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            let thePlanNotReject = this.income_plan.filter(item => item.status != BillType.CANCEL)
            return thePlanNotReject?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalUnColectionMenyPlan() {
        return Number(this.contract_value) - Number(this.totalMoneyInColectionPlan)
    }

    get totalUnColectionInBill() {
        return Number(this.contract_value) - Number(this.totalAmountCollectted)
    }

}

export class ReceiptBillReferenceByUser extends IUser {
    @observable payerInformation: PayeerInformation = new PayeerInformation()
    constructor() {
        super()
        makeObservable(this)
    }
}

export class InComePlanObjectHandleModel extends InCommingPlanModel {
    @observable isCheck?: boolean = false;
    constructor() {
        super()
        makeObservable(this)
    }
}

export class ReceiptBillReferenceByOrder extends IOrder {
    @observable payerInformation: PayeerInformation = new PayeerInformation()
    @observable income: InCommingPlanModel[] = []
    @observable income_plan: InComePlanObjectHandleModel[] = []

    constructor() {
        super()
        makeObservable(this)
    }


    get totalAmountCollectted() {
        if (this.income && this.income.length > 0) {
            return this.income?.reduce((total, item) => total + Number(item.amount), 0)
        }
        return 0
    }

    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            let thePlanNotReject = this.income_plan.filter(item => item.status != BillType.CANCEL)
            return thePlanNotReject?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalUnColectionMenyPlan() {
        return Number(this.value_total) - Number(this.totalMoneyInColectionPlan)
    }

    get totalUnColectionInBill() {
        return Number(this.value_total) - Number(this.totalAmountCollectted)
    }
}
