import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AccountTransferMoneyModel, ExpenditureBillModel, InventoryImportDocumentModel, IUser, PAYMENT_ORDER_APPROVE_STATUS, PaymentMethodInPaymenOrderType, ReceiverInformationTransferMoneyModel, SpendingPlanModel, TransferWithdrawalMoneyModel } from "../../../models";
import { BankAccountModel } from "../../../models/bank-account-model";
import { RecieverInformation } from "./planning-expenditure-bill.param";

export class ApproverPaymentOrder extends IUser {
    @observable approval_status: number = 1
    constructor() {
        super()
        makeObservable(this)
    }
}

export class CreatePaymentOrderModel {
    @observable id: number = 0
    @observable step: number = 1
    @observable status?: PAYMENT_ORDER_APPROVE_STATUS = undefined
    @observable code: string = ""
    @observable money_amount: string = ""
    @observable content = ""
    @observable created_at: string = moment().format("DD/MM/YYYY")
    @observable created_by: IUser = new IUser()
    @observable requirer?: IUser = new IUser()
    @observable department?: string = "Không có"
    @observable approvers: ApproverPaymentOrder[] = []
    @observable payment_method_type: PaymentMethodInPaymenOrderType = PaymentMethodInPaymenOrderType.TYPE_CASH
    @observable bankAccountSelect?: BankAccountModel = undefined
    @observable isCheckSpendingPlan: boolean = true
    @observable approvable: boolean = false
    @observable spendingPlanSelect?: SpendingPlanModel = undefined
    @observable expenseSheet?: ExpenditureBillModel = undefined
    @observable transferBill?: TransferWithdrawalMoneyModel = undefined
    @observable detailExpenseBill?: ExpenditureBillModel = undefined
    @observable file_documents?: File[] = [];
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable confirm_documents?: boolean = false;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable documents?: InventoryImportDocumentModel[] = [];
    @observable receiver_bank_account?: AccountTransferMoneyModel = undefined
    @observable receiver_info?: ReceiverInformationTransferMoneyModel = undefined
    @observable receiverInformation: RecieverInformation = new RecieverInformation()
    @observable isOpenModalTransferBill: boolean = false

    //error
    @observable error_select_requirer: string = ""
    @observable error_select_expense_plan: string = ""
    @observable error_enter_money: string = ""
    @observable error_enter_benificiaries: string = ""
    @observable error_enter_approver: string = ""
    constructor() {
        makeObservable(this)
    }
}