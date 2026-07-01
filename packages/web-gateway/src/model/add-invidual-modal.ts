import { makeObservable, observable } from "mobx";


export class AddIndividualModel {
    @observable id?: number = undefined
    @observable address?: AddressOffline = new AddressOffline(); // tỉnh/ huyện / xã / detail
    @observable name?: string = undefined;
    @observable note?: string = undefined;
    @observable location?: { lat: number; lng: number } = { lat: 20.9963684, lng: 105.8407079 };
    @observable phone?: string = undefined;
    @observable error_name: boolean = false;
    @observable error_address: boolean = false;
    @observable err_address_detail: boolean = false;
    @observable err_phone: boolean = false;

    constructor() {
        makeObservable(this)
    }
}
export class AddressOffline {
    @observable province?: TypeAddress = undefined;
    @observable district?: TypeAddress = undefined;
    @observable ward?: TypeAddress = undefined;
    @observable address?: string = undefined;

    constructor() {
        makeObservable(this);
    }
}
interface TypeAddress {
    name?: string;
    id?: string
}