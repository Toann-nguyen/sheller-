import { makeObservable, observable } from "mobx";
import moment from "moment";
import { MeetupDetailModel } from "../../../models/meetup-detail-model";
import { CALL_AGAIN_TYPE, TODO_CARE } from "./contact.param";


export class AddressOfflines {
  @observable province?: any = undefined;
  @observable district?: any = undefined;
  @observable ward?: any = undefined;
  @observable address?: string = undefined;

  constructor() {
    makeObservable(this);
  }
}
export class Coordinatess {
  long?: number
  lat?: number
}

export class Medias {
  id?: number
  type?: string
}
export class MeetupStartDatas {
  time?: string
  date?: moment.Moment = moment();
  address?: AddressOfflines
  status?: boolean = false; // Trạng thái gặp được hay không
  coordinates?: Coordinatess;
  media?: Medias[]
}
export class CareDataTypeModels {
  care_offline_data?: MeetupStartDatas;
  content_in_call?: string

}
export interface TODO_CARE_EXTENDS extends TODO_CARE {
  note?: string;
  again_type?: CALL_AGAIN_TYPE;

}
export class DataMeetupStart extends MeetupDetailModel {
  @observable address?: AddressOfflines = new AddressOfflines() // tỉnh/ huyện / xã / detail 
  @observable coordinates?: Coordinatess = new Coordinatess(); // tọa độ
  @observable content?: string = undefined
  @observable time?: moment.Moment = moment()
  @observable media: Medias[] = [];
  @observable todo?: TODO_CARE_EXTENDS = {
    type: 1,
    title: 'Gọi lại',
    time: moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss'),
    again_type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS
  }
  constructor() {
    super();
    makeObservable(this);
  }
}

