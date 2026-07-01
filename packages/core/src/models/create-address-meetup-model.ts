import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ImagesProductModel } from "../based/servers/params/product.param";
export enum TypeAddressMeetup {
    OFFICE = "office",
    HOME = "home",
    COFFEE_RESTAURANT = "restaurent_coffee",
    OTHER = "other",
}

interface TypeAddress {
    name?: string;
    id?: string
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

export class CreateAddressMeetupModel {
    @observable id?: number = undefined
    @observable type?: TypeAddressMeetup = TypeAddressMeetup.HOME;
    @observable address?: AddressOffline = new AddressOffline(); // tỉnh/ huyện / xã / detail
    @observable open_time: moment.Moment = moment().set("hour", 8).set("minute", 0);
    @observable end_time: moment.Moment = moment().set("hour", 22).set("minute", 0);
    @observable name?: string = undefined;
    @observable note?: string = undefined;
    @observable location?: { lat: number; lng: number } = { lat: 20.9963684, lng: 105.8407079 };
    @observable styles: number[] = [];
    @observable conformity: number[] = [];
    @observable price?: number = 0;
    @observable isParking: boolean = false;
    @observable exportVAT: boolean = false;
    @observable phone?: string = undefined;
    @observable website?: string = undefined;
    @observable image?: File = undefined;
    @observable images?: ImagesProductModel = undefined;
    @observable image_ids?: number[] = [];
    @observable error_name: boolean = false;
    @observable error_address: boolean = false;
    @observable err_address_detail: boolean = false;
    @observable err_phone: boolean = false;
    @observable err_website: boolean = false;
    @observable err_price: boolean = false;
    @observable err_style: boolean = false;
    @observable err_conformity: boolean = false;

    constructor() {
        makeObservable(this);
    }
}