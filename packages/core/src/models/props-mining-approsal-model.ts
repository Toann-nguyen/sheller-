import { makeObservable, observable } from "mobx";
import { APPROVAL_STATUS, PROPS_MINING_APPROSAL_STATUS, PROPS_MINING_COMMITSSION_PAYMENT_TYPE, PROPS_MINING_POLICY_TYPE } from "../based/servers";
import { ProjectRealEstateModel } from "./project-survey-model";

export class CreateMiningApprosalModel {
    @observable project_id?: number; //id dự án
    @observable approvals?: IApproverMiningApprosal[]; //Người phê duyệt
    @observable status?: PROPS_MINING_APPROSAL_STATUS; // Trạng thái đề xuất khai thác
    @observable policy_type?: PROPS_MINING_POLICY_TYPE; // Chính sách
    @observable sections?: PropsMiningSectionTimeModel[] = [new PropsMiningSectionTimeModel()] //Danh sách khai thác
    @observable commission_payment_type?: PROPS_MINING_COMMITSSION_PAYMENT_TYPE; // Thanh toán phí dịch vụ
    @observable commission_fees?: PropsMiningCommissionFeeModel[] = [new PropsMiningCommissionFeeModel()] //


    constructor() {
        makeObservable(this)
    }
}

export class WrappingDataMiningApprosalModel {
    date?: string
    list?: MiningApprosalModel[]
}

export class MiningApprosalModel {
    @observable id?: number;
    @observable code?: string;
    @observable project_detail?: ProjectRealEstateModel;
    @observable created_at?: string;
    @observable created_by_id?: number;
    @observable created_by_name?: string;
    project?: ProjectRealEstateModel;

    @observable project_id?: number; //id dự án
    @observable approvals?: IApproverMiningApprosal[] = []; //Người phê duyệt
    @observable status?: PROPS_MINING_APPROSAL_STATUS; // Trạng thái đề xuất khai thác
    @observable policy_type?: PROPS_MINING_POLICY_TYPE = PROPS_MINING_POLICY_TYPE.OFFICIAL_DEPOSIT; // Chính sách
    @observable sections?: PropsMiningSectionTimeModel[] = [new PropsMiningSectionTimeModel()] //Danh sách khai thác
    @observable commission_payment_type?: PROPS_MINING_COMMITSSION_PAYMENT_TYPE = PROPS_MINING_COMMITSSION_PAYMENT_TYPE.AFTER_SIGN_CONTRACT; // Thanh toán phí dịch vụ
    @observable commission_fees?: PropsMiningCommissionFeeModel[] = [new PropsMiningCommissionFeeModel()] //


    constructor() {
        makeObservable(this)
    }

}

export class IApproverMiningApprosal {
    @observable id?: number;
    @observable fullname?: string;
    @observable phone_number?: string;
    @observable position?: string;
    @observable email?: string;
    @observable roles?: string[];
    @observable approval_status?: APPROVAL_STATUS = APPROVAL_STATUS.NOT_APPROVED; // Trạng thái phê duyệt

    constructor() {
        makeObservable(this)
    }
}

export class PropsMiningSectionTimeModel {
    @observable start_date?: string;
    @observable end_date?: string;
    @observable is_not_determined?: boolean;
    constructor() {
        makeObservable(this)
    }
}

export class PropsMiningCommissionFeeModel {
    @observable contract_type_name?: string; // Loại hợp đồng
    @observable currency?: string = "VND"; //Đơn vị tiên tệ
    @observable fee?: string;

    constructor() {
        makeObservable(this)
    }
}
