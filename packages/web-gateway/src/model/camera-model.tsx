import { makeObservable, observable } from "mobx";

export enum STEP_CAMERA {
    ADD_CAMERA_STEP1 = 1,
    SELECT_ADDRESS_STEP2 = 2,
    SET_COORDINATES_STEP3 = 3,
    MASK_STEP4 = 4
}

export enum GROUD_TYPE {
    SYSTEM = 1,// nhóm hệ thống
    SECURILITY = 2, // nhóm an ninh
    INTERNAL_ONE = 3, // nhóm nội vụ 1
    INTERNAL_TWO = 4// nhóm nội vụ 2
}


export class AddressType {
    @observable province?: any = undefined;
    @observable district?: any = undefined;
    @observable ward?: any = undefined;
    @observable address?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}