import { makeObservable, observable } from "mobx";

export class ContactRelationModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable type?: number = ContactRelationType.FAMILY; // 1: Người thân, 2: Bạn bè, 3: Vợ chồng, 4: Đồng nghiệp, 5: Con cái, 6: Bố mẹ
    @observable email?: string = undefined;
    @observable address?: string = undefined;
    @observable province_gso_id?: number = undefined
    @observable province?: string = undefined
    @observable district_gso_id?: number = undefined
    @observable district?: string = undefined
    @observable ward_gso_id?: number = undefined
    @observable ward?: string = undefined
    @observable phone_number?: string = undefined;
    @observable close_rate: number = 5; // Các số từ 1 đến 10
    @observable facebook?: string = undefined;
    @observable zalo?: string = undefined;
    @observable note?: string = undefined;
    @observable relation_start_at?: string = undefined;
    @observable relation_end_at?: string = undefined;
    constructor() {
        makeObservable(this)
    }
}

export enum ContactRelationType {
    FAMILY = 1,
    FRIEND = 2,
    COUPLE = 3,
    COLLEAGUE = 4,
    CHILDREN = 5,
    PARENT = 6,
}