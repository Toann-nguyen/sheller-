import { makeObservable, observable } from "mobx";
import moment from "moment";
import { CareDataModel, TODO_CARE } from "./contact.param";

export enum TypeAddressOffline {
  HOME = 1,
  OFFICE = 2,
  COFFEE = 3,
  OTHER = 4
}
export class AddressOffline {
  @observable province?: any = undefined;
  @observable district?: any = undefined;
  @observable ward?: any = undefined;
  @observable address?: string = undefined;

  constructor() {
    makeObservable(this);
  }
}
export class Coordinates {
  long?: number
  lat?: number
}

export class Media {
  id?: number
  type?: string
}
export class CareOfflineData {
  time?: string
  date?: moment.Moment = moment();
  address?: AddressOffline
  address_type?: TypeAddressOffline;
  status?: boolean = false; // Trạng thái gặp được hay không
  coordinates?: Coordinates;
  media?: Media[]
}
export class CareDataTypeModel {
  care_offline_data?: CareOfflineData;
  content_in_call?: string

}
export interface TODO_CARE_EXTEND extends TODO_CARE {
  note?: string

}
export class DataCareOffline {
  @observable lead_id?: number = undefined;
  @observable care_type_id?: number = undefined;
  @observable care_for_type?: string = undefined;
  // @observable care_data?: CareDataTypeModel = new CareDataTypeModel();
  @observable purpose?: string = undefined;
  @observable status?: boolean = false; // Trạng thái gặp được hay không
  @observable address_type?: TypeAddressOffline = TypeAddressOffline.HOME; //Loại địa chỉ
  @observable address?: AddressOffline = new AddressOffline() // tỉnh/ huyện / xã / detail 
  @observable coordinates?: Coordinates = new Coordinates(); // tọa độ
  @observable content_in_call?: string = undefined
  @observable time?: moment.Moment = moment()
  @observable media: Media[] = [];
  @observable date?: moment.Moment = moment();
  @observable care_data?: CareDataModel = new CareDataModel();
  @observable todo?: TODO_CARE_EXTEND = {
    type: 1,
    title: 'Gọi lại',
    time: moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss')
  }
  constructor() {
    makeObservable(this);
  }
}


export const dataTypeAddressCareOffline = [
  {
    value: TypeAddressOffline.HOME,
    label: "home"
  },
  {
    value: TypeAddressOffline.OFFICE,
    label: "office"
  },
  {
    value: TypeAddressOffline.COFFEE,
    label: "coffee"
  },
  {
    value: TypeAddressOffline.OTHER,
    label: "other"
  },
]
