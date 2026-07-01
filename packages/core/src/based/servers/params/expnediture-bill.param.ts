import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AccountTransferMoneyModel, BanksModel, InCommingPlanModel, ListAccountModel, PaymentMethodModel, REFFERENCE_EXPENDITURE_TYPE } from "../../../models";
import { ExpenditureBillReferenceByContract, ExpenditureBillReferenceByOrder, PayMoneyDataModel, RecieverInformation } from "./planning-expenditure-bill.param";
import { CategoryInBillDetail } from "./planning-receipt-bill.param";


export class CreateExpenditureParamModel extends InCommingPlanModel {
    @observable idUpdate?: string
    @observable payment_date?: moment.Moment = moment();
    @observable expect_bill_amount!: string;
    @observable spendingMoney: PayMoneyDataModel = new PayMoneyDataModel();
    @observable referenceSubjectTypeToBIll?: REFFERENCE_EXPENDITURE_TYPE = undefined
    @observable orderSelect?: ExpenditureBillReferenceByOrder = new ExpenditureBillReferenceByOrder()
    @observable contractSelect?: ExpenditureBillReferenceByContract = new ExpenditureBillReferenceByContract()
    @observable receiverInformation?: RecieverInformation = new RecieverInformation()
    @observable bank_select?: BanksModel = undefined
    @observable bank_infor_dto?: AccountTransferMoneyModel = new AccountTransferMoneyModel()
    @observable payment_method_id?: number = undefined
    @observable money_account_id?: number = undefined
    @observable is_allocation?: boolean = true
    @observable payment_method?: PaymentMethodModel = undefined
    @observable money_account_select?: ListAccountModel = undefined
    @observable category?: CategoryInBillDetail[] = [] // phân bổ
    @observable step: number = 1;

    @observable errorSelectRef?: string = undefined
    @observable errorPayementDueDate?: string = undefined
    @observable errorPayername?: string = undefined
    @observable errorAddress?: string = undefined
    @observable errorInputAmout?: string = undefined
    @observable errorReasonExpense?: string = undefined
    @observable errorBankSelect?: string = undefined
    @observable errorBankNumber?: string = undefined
    @observable errorBankOwner?: string = undefined

    @observable errorAllocation?: string = undefined
    @observable errorSelectPaymentMethod?: string = undefined
    @observable errorMoneyAccount?: string = undefined
    @observable errorAllocationAmountToOrder?: string = undefined
    @observable errorAllocationAmountToContract?: string = undefined
    constructor() {
        super()
        makeObservable(this)
    }
}
