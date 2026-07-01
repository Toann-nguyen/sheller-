import { makeObservable, observable } from "mobx";
import { AllocateKPIModel, ContactModel } from "../../../models";

export class UserSelect extends AllocateKPIModel {
    @observable qty_total?: number = 1;
    @observable qty_assign?: number = 0;
    @observable lead_ids?: number[] = [];
}

export class CreateAssignModel {
    @observable contacts?: ContactModel[] = [];
    @observable sales?: UserSelect[] = [];
    @observable method?: "equally" | "special" | "handle" = undefined;
    @observable minimum?: number = undefined;
    @observable maximum?: number = undefined;
    @observable showResult?: ASSIGN_ACTION = ASSIGN_ACTION.NOTHING;
    @observable showFullContact?: boolean = true;
    @observable errMinimum?: boolean = false;
    @observable errMaximum?: boolean = false;
    @observable employeeSelectedID?: number = undefined;

    constructor(json?: CreateAssignModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}


export enum ASSIGN_ACTION {
    NOTHING = 1,
    TRIAL = 2,
    TRIAL_AGAIN = 3
}