import { makeObservable, observable } from "mobx";

export class ViewSettingContactModel {
    @observable source: boolean = true;
    @observable channel: boolean = true;
    @observable depot: boolean = true;
    @observable tag: boolean = true;
    @observable gender: boolean = true;
    @observable birthDay: boolean = true;
    @observable age: boolean = true;
    @observable place_of_residence: boolean = true;
    @observable social_network: boolean = true;
    @observable after_care: boolean = true;
    @observable schedule_a_call_back: boolean = true;
    @observable number_of_calls: boolean = true;
    @observable number_of_mail: boolean = true;
    @observable hand_over: boolean = true;
    @observable recall: boolean = true;
    @observable select_all: boolean = true;
    @observable showProduct: boolean = true;
    @observable address: boolean = true;
    @observable careBy: boolean = true;
    @observable note: boolean = true;
    @observable created_at: boolean = true;
    @observable phone: boolean = true;
    @observable email: boolean = true;
    @observable created_by_name: boolean = true;

    constructor() {
        makeObservable(this)
    }
    setTrueAll() {
        this.after_care = true;
        this.age = true;
        this.channel = true;
        this.depot = true;
        this.gender = true;
        this.hand_over = true;
        this.number_of_calls = true;
        this.number_of_mail = true;
        this.place_of_residence = true;
        this.recall = true;
        this.schedule_a_call_back = true;
        this.social_network = true;
        this.source = true;
        this.tag = true;
        this.showProduct = true;
        this.careBy = true;
        this.phone = true;
        this.created_at = true;
        this.birthDay = true;
        this.note = true;
        this.address = true;
        this.email = true;
        this.created_by_name = true;
    }
    setFalseAll() {
        this.after_care = false;
        this.age = false;
        this.channel = false;
        this.depot = false;
        this.gender = false;
        this.hand_over = false;
        this.number_of_calls = false;
        this.number_of_mail = false;
        this.place_of_residence = false;
        this.recall = false;
        this.schedule_a_call_back = false;
        this.social_network = false;
        this.source = false;
        this.tag = false;
        this.showProduct = false;
        this.careBy = false;
        this.phone = false;
        this.created_at = false;
        this.birthDay = false;
        this.note = false;
        this.address = false;
        this.email = false;
        this.created_by_name = false;
    }
}