import { makeObservable, observable } from "mobx";
import moment from "moment";

export class CreateProjectModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable start_date?: moment.Moment = undefined;
    @observable end_date?: moment.Moment = undefined;
    @observable description?: string = undefined;
    @observable target?: string = undefined;
    @observable color?: string = "#3478ed";
    constructor() {
        makeObservable(this);
    }
}