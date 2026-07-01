import { makeObservable, observable } from "mobx";
import { AllocateKPIModel, CustomerModel } from "../../../models";
import { ASSIGN_ACTION } from "./assign_contact.param";

export class UserSelectedInCustomer extends AllocateKPIModel {
    @observable qty_total?: number = 1;
    @observable qty_assign?: number = 0;
    @observable customer_ids?: number[] = [];
}

export class CreateAssignCustomerModel {
    @observable customers?: CustomerModel[] = [];
    @observable sales?: UserSelectedInCustomer[] = [];
    @observable method?: string = undefined;
    @observable minimum?: number = undefined;
    @observable maximum?: number = undefined;
    @observable showResult?: ASSIGN_ACTION = ASSIGN_ACTION.NOTHING;
    @observable showFullCustomer?: boolean = true;
    @observable errMinimum?: boolean = false;
    @observable errMaximum?: boolean = false;
    @observable employeeSelectedID?: number = undefined;

    constructor(json?: CreateAssignCustomerModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}


export enum ASSIGN_ACTION_CUSTOMER {
    NOTHING = 1,
    TRIAL = 2,
    TRIAL_AGAIN = 3
}