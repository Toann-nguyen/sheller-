import { makeObservable, observable } from "mobx";
import { IProfile } from "../stores";

export class ProfileModel {
    @observable id?: number;
    @observable fullname?: string;
    @observable email?: string;
    @observable username?: string;
    @observable phone_number?: string;
    @observable dob?: string;
    @observable gender?: number;
    @observable address?: string;
    @observable note?: string;
    @observable language?: number;
    @observable avatar?: any;
    @observable avatarUri?: string;
    @observable errors?: any = {}

    constructor() {
        makeObservable(this)
    }

    fromJson(params: IProfile) {
        this.id = params?.id;
        this.fullname = params.text;
        this.username = params.username;
        this.email = params.email;
        this.phone_number = params.phone_number;
        this.address = params.address;
        this.language = params.language;
        this.avatarUri = params.avatar;
        this.gender = params.gender;
    }
}