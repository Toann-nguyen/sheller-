import { autorun, makeObservable, observable } from "mobx";
import moment from "moment";
import { AccountBankingContactModel, AddressModel, BENEFICIARY_GROUP_TYPE, BENEFICIARY_TYPE, BillType, CompanyModel, ContactModel, ContractsModel, CustomerModel, IUser, InCommingPlanModel, ListAccountModel, PAYMENT_ORDER_RECEIVER_TYPE, PaymentMethodModel, REFFERENCE_EXPENDITURE_TYPE, SpendingPlanModel, VendorModel } from "../../../models";
import { IOrder } from "./order.param";
import { CategoryInBillDetail, WeeklyDayType } from "./planning-receipt-bill.param";

export class SpendingPlanPeriodic {
    date: string = ""
    amount: string = ""
}

export class CreateSpendingPlanDataModel extends SpendingPlanModel {
    @observable idUpdate?: string
    @observable code?: string = ""
    @observable periodicType: "weekly" | "monthly" | "yearly" = "weekly"
    @observable periodic: boolean = false;
    @observable spending_plan: SpendingPlanPeriodic[] = [];
    @observable start_date?: moment.Moment;
    @observable end_date?: moment.Moment;
    @observable select_data_of_year?: moment.Moment;
    @observable month_day?: number;
    @observable expect_bill_amount!: string;
    @observable slect_days: WeeklyDayType[] = []
    @observable reason?: string = "";
    @observable payement_due_date?: moment.Moment;
    @observable collection: PayMoneyDataModel = new PayMoneyDataModel();
    @observable referenceSubjectTypeToPlanning?: REFFERENCE_EXPENDITURE_TYPE = REFFERENCE_EXPENDITURE_TYPE.ORDER
    @observable referenceSubjectTypeToBIll?: REFFERENCE_EXPENDITURE_TYPE = undefined
    @observable orderSelect?: ExpenditureBillReferenceByOrder = new ExpenditureBillReferenceByOrder()
    @observable contractSelect?: ExpenditureBillReferenceByContract = new ExpenditureBillReferenceByContract()
    @observable userSelect?: ExpenditureBillReferenceByUser = undefined
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    @observable step: number = 1;

    @observable errorSelectRef?: string = undefined
    @observable errorPayementDueDate?: string = undefined
    @observable errorSpendingPlan?: string = undefined
    @observable errorReciver?: string = undefined
    @observable errorContent?: string = undefined
    @observable errorInputAmout?: string = undefined
    constructor() {
        super()
        makeObservable(this)

        autorun(() => {
            let totalDays: number = this.dateRangeRetrurn.length;
            let amountPerDay: number = Math.round(Number(this.expect_bill_amount) / totalDays);
            let SpendingPlans: SpendingPlanPeriodic[] = [];
            for (let date of this.dateRangeRetrurn) {
                SpendingPlans.push({ date: date, amount: amountPerDay.toString() });
            }
            this.spending_plan = SpendingPlans;
        });
    }

    get dateRangeRetrurn() {
        let date: string[] = []
        if (this.periodic) {
            if (this.periodicType === "weekly") {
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


export class RecieverInformation {
    @observable receiver_id?: number = undefined
    @observable receiver_name: string = ""
    @observable phoneNumber: string = ""
    @observable email: string = ""
    @observable identification_card: string = ""
    @observable company: CompanyModel = new CompanyModel()
    @observable vendor: VendorModel = new VendorModel()
    @observable contract: ContactModel = new ContactModel()
    @observable customer: CustomerModel = new CustomerModel()
    @observable user: IUser = new IUser()
    @observable address: AddressModel = new AddressModel()
    @observable bank_account: AccountBankingContactModel = new AccountBankingContactModel()
    @observable subject_group: BENEFICIARY_GROUP_TYPE = BENEFICIARY_GROUP_TYPE.INDIVIDUAL
    @observable receiver_type?: BENEFICIARY_TYPE = undefined
    @observable payment_order_receipt_type?: PAYMENT_ORDER_RECEIVER_TYPE = undefined
    @observable reason_for_payment: string = ""
    constructor() {
        makeObservable(this)
    }
}

export class PayMoneyDataModel extends SpendingPlanModel {
    @observable code?: string = ""
    @observable isAllocation: boolean = true
    @observable order?: IOrder = new IOrder()
    @observable spender: IUser = new IUser()
    @observable vendor: VendorModel = new VendorModel()
    @observable company: CompanyModel = new CompanyModel()
    @observable customer: CustomerModel = new CustomerModel()
    @observable contact: ContactModel = new ContactModel()
    @observable user: IUser = new IUser()
    @observable contract?: ContractsModel = new ContractsModel()
    @observable amount?: number = undefined
    @observable payment_date?: moment.Moment = moment() // ngày chi tiền
    @observable payment_method_id?: number = undefined
    @observable money_account_id?: number = undefined
    @observable payment_method?: PaymentMethodModel = undefined
    @observable money_account_select?: ListAccountModel = undefined
    @observable category?: CategoryInBillDetail[] = [] // phân bổ
    @observable primaryReceiverInformation?: RecieverInformation = new RecieverInformation()
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    @observable real_bill_amount?: string = ""

    @observable errorInputAmout?: string = undefined
    @observable errorPayername?: string = undefined
    @observable errorAddress?: string = undefined
    @observable errorSpecialAddress?: string = undefined
    @observable errorMoneyCollect?: string = undefined

    @observable errorSelectPaymentMethod?: string = undefined
    @observable errorAllocation?: string = undefined
    @observable errorAllocationAmountToOrder?: string = undefined
    @observable errorAllocationAmountToContract?: string = undefined
    @observable errorConfirmMessage?: string = undefined
    @observable errorMoneyAccount?: string = undefined

    constructor() {
        super()
        makeObservable(this)
    }
}

export class SpendingAllocation {
    @observable order?: IOrder[] = [];
    @observable money_count?: string = ""
    constructor() {
        makeObservable(this)
    }
}

export class ExpenditureBillReferenceByContract extends ContractsModel {
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    @observable order: IOrder[] = []
    @observable income_sheet: InCommingPlanModel[] = []
    @observable income_plan: InCommingPlanModel[] = []
    @observable expense: SpendingPlanModel[] = []
    @observable expense_plan: SpendingPlanModel[] = []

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

    get totalAmountSpended() {
        if (this.expense && this.expense.length > 0) {
            return this.expense?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            return this.income_plan?.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalMoneyInExpensesPlan() {
        if (this.expense_plan && this.expense_plan.length > 0) {
            return this.expense_plan?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalUnColectionMenyPlan() {
        return Number(this.contract_value) - Number(this.totalAmountCollectted)
    }

}

export class ExpenditureBillReferenceByUser extends IUser {
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    constructor() {
        super()
        makeObservable(this)
    }
}

export class ExpenditureBillReferenceByOrder extends IOrder {
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    @observable income: InCommingPlanModel[] = []
    @observable income_plan: InCommingPlanModel[] = []
    @observable expense: SpendingPlanModel[] = []
    @observable expense_plan: SpendingPlanModel[] = []

    constructor() {
        super()
        makeObservable(this)
    }


    get totalAmountSpended() {
        if (this.expense && this.expense.length > 0) {
            return this.expense?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalMoneyInExpensesPlan() {
        if (this.expense_plan && this.expense_plan.length > 0) {
            return this.expense_plan?.reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }


    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            return this.income_plan?.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
        }
        return 0
    }

    get totalAmountCollectted() {
        if (this.income && this.income.length > 0) {
            return this.income?.reduce((total, item) => total + Number(item.amount), 0)
        }
        return 0
    }

    get totalUnColectionMenyPlan() {
        return Number(this.value_total) - Number(this.totalAmountCollectted)
    }


    get totalRealAmonutAlreadyColection() {
        return this.income.reduce((total, item) => total + Number(item.actual_amount), 0)
    }
}
