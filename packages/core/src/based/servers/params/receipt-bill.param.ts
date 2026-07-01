import { autorun, makeObservable, observable } from "mobx";
import moment from "moment";
import { InCommingPlanModel, REFFERENCE_RECEIPT_TYPE } from "../../../models";
import { MoneyColectionDataModel, PayeerInformation, ReceiptBillReferenceByContract, ReceiptBillReferenceByOrder } from "./planning-receipt-bill.param";


export class CreateReceiptParamModel extends InCommingPlanModel {
    @observable idUpdate?: string
    @observable payement_due_date?: moment.Moment;
    @observable expect_bill_amount!: string;
    @observable collection: MoneyColectionDataModel = new MoneyColectionDataModel();
    @observable referenceSubjectTypeToBIll?: REFFERENCE_RECEIPT_TYPE = undefined
    @observable orderSelect?: ReceiptBillReferenceByOrder = new ReceiptBillReferenceByOrder()
    @observable contractSelect?: ReceiptBillReferenceByContract = new ReceiptBillReferenceByContract()
    @observable payerInformation?: PayeerInformation = new PayeerInformation()
    @observable step: number = 1;
    // @observable status: BillType = 1;

    @observable errorSelectRef?: string = undefined
    @observable errorPayementDueDate?: string = undefined
    @observable errorPayername?: string = undefined
    @observable errorInputAmout?: string = undefined
    @observable errorSpecialAddress?: string = undefined
    @observable errorAdress?: string = undefined
    @observable errorSelectReason?: string = undefined
    @observable errorSelectSubject?: string = undefined
    constructor() {
        super()
        makeObservable(this)
        autorun(() => {
            let totalPlanCheck = this.orderSelect?.income_plan.filter(item => item.isCheck)
            let totalAmount = totalPlanCheck?.reduce((total, item) => total + Number(item.expected_amount), 0)
            this.expect_bill_amount = totalAmount?.toString() || ""
        })

        autorun(() => {
            let totalPlanCheck = this.contractSelect?.income_plan.filter(item => item.isCheck)
            let totalAmount = totalPlanCheck?.reduce((total, item) => total + Number(item.expected_amount), 0)
            this.expect_bill_amount = totalAmount?.toString() || ""
        })
    }
}
