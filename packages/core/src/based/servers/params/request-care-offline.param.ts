import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ContactModel, CustomerModel } from "../../../models";
export class ContactCareOfflineExtendModel extends ContactModel {
    @observable purpose: string = "";
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add('hours', 1);
}

export class CustomerCareOfflineExtendModel extends CustomerModel {
    @observable purpose: string = "";
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add('hours', 1);
}
export class RequestCareOfflineModel {
    @observable contacts: ContactCareOfflineExtendModel[] = [];
    @observable customers: CustomerCareOfflineExtendModel[] = [];
    @observable sales: {
        fullname: string;
        id: number;
        username: string;
    }[] = [];

    constructor() {
        makeObservable(this);
    }
}