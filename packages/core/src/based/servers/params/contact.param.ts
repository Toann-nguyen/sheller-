import { makeObservable, observable } from "mobx";

export interface ICheckChangeLevel {
  lead_id: string;
  to_level_id: string;
}

export interface ListFilterParam {
  page: number;
  page_size: number;
  query?: string;
  date_filter_type?: 'created_at' | 'assign_date' | 'level_transition_date' | 'imported_at';
  start_date?: string; // format DD-MM-YYYY
  end_date?: string; // format DD-MM-YYYY
  interested_products?: string;
  lead_level_id?: string;
  callback?: boolean;
  is_get_all?: number;
  face_id?: string;
}

export class CareDataModel {
  @observable lead_level_id?: number = undefined;
  @observable care_type_other_name?: string = undefined;
  @observable care_time?: string = undefined;
  @observable call_canceled_type?: CALL_CANCELED_REASON = undefined;
  @observable confirmation_result_type?: CONFIRM_RESULT_TYPE = CONFIRM_RESULT_TYPE.CALL_DISCUSSED;
  @observable call_again_type?: CALL_AGAIN_TYPE = undefined;
  @observable call_again_on?: string = undefined;
  @observable content_in_call?: string = undefined;
  @observable call_uuid?: string = undefined;
  @observable call_record?: string = undefined;
  @observable call_status?: string = undefined;
  @observable call_to_number?: string = undefined;
  @observable call_from_number?: string = undefined;
  @observable call_extension_id?: number = undefined;
  @observable receivers?: string[] = []
  @observable email?: string = undefined;
  @observable subject?: string = undefined;
  @observable content?: string = undefined;
  @observable template_email?: number = undefined;
  @observable template_emaill_full?: any = undefined;
  @observable is_confirmed_by_user?: boolean = undefined;
  @observable call_again_type_time?: CALL_AGAIN_TYPE = undefined;
  @observable care_todo?: any;
  @observable care_offline_data?: any;

  @observable order_code?: string = undefined;
  @observable pay_type?: string = undefined;
  @observable grand_total?: number = undefined;
  @observable deposit_amount?: number = undefined;

  @observable content_in_info?: string = undefined;
  @observable is_confirmed?: boolean;
  constructor() {
    makeObservable(this)
  }
}
export interface TODO_CARE {
  type?: TASK_ACTION;
  title: string;
  time?: string; //2022-07-27 17:00:00
}
export class ICare {
  @observable id?: number = undefined
  @observable lead_id?: number = undefined
  @observable customer_id?: number = undefined
  @observable care_type_id?: CARE_TYPE = undefined
  @observable care_for_type?: CARE_FOR_TYPE = undefined
  @observable purpose?: string = undefined;
  @observable care_data?: CareDataModel = new CareDataModel();
  @observable created_by_entity_type_id?: number = undefined
  @observable created_by_name?: string = undefined
  @observable created_at?: string = undefined
  @observable is_data_updated?: boolean = undefined
  @observable status?: number = undefined
  @observable todo?: TODO_CARE = undefined
  @observable created_by_id?: number = undefined
  @observable avatar_created_by?: string = undefined
  constructor(json?: ICare) {
    if (json)
      Object.assign(this, json);
    makeObservable(this)
  }
}

export interface ICareLatestHistoryParams {
  care_type?: CARE_TYPE;
  care_for_type?: CARE_FOR_TYPE;
}

export enum CARE_FOR_TYPE {
  LEAD = 'lead',
  CUSTOMER = 'customer',
}

export enum CARE_CALL_METHOD {
  PHONE = 'phone',
  OTHER = 'other',
}

export enum CONFIRM_RESULT_TYPE {
  CALL_CANCELED = 'CALL_CANCELED',
  CALL_CANNOT_BE_REACHED = 'CANNOT_BE_REACHED',
  CALL_NOANSWER = 'NOANSWER',
  CALL_REJECTED = 'REJECTED',
  CALL_AGAIN = 'CALL_AGAIN',
  CALL_DISCUSSED = 'DISCUSSED',
  OTHER_CALL_AGAIN = 'OTHER_CALL_AGAIN',
  OTHER_CALL_NOT_REPLY = 'OTHER_CALL_NOT_REPLY',
  OTHER_CALL_CANNOT_BE_REACHED = 'OTHER_CALL_CANNOT_BE_REACHED',
  OTHER_CALL_DISCUSSED = 'OTHER_CALL_DISCUSSED',
}

export enum CALL_AGAIN_TYPE {
  AFTER_TWO_HOURS = 1,
  TODAY_AFTERNOON = 2,
  TODAY_EVENING = 3,
  TOMORROW_MORNING = 4,
  TOMORROW_NOON = 5,
  TOMORROW_AFTERNOON = 6,
  TOMORROW_EVENING = 7,
  OTHER = 8,
  DO_NOTHING = 9,
}

export enum TASK_ACTION {
  CALL = 1,
  SMS = 2,
  EMAIL = 3,
  CARE_AGAIN = 4,
  OTHER = 5,
}


export enum CALL_CANCELED_REASON {
  NOT_PICK_UP_PHONE = 1,
  PRESS_WRONG_NUMBER = 2,
}

export enum CARE_TYPE {
  ALL = 0,
  CALL = 1,
  SEND_EMAIL = 2,
  SEND_SMS = 3,
  SELL_PRODUCT = 4,
  ACTIVE_PRODUCT = 5,
  EXTEND_PRODUCT = 6,
  CANCEL_PRODUCT = 7,
  CHANGE_PRODUCT = 8,
  INSTALL_PRODUCT = 9,
  CHAT_ZALO_PAGE = 10,
  CHAT_ZALO_PERSONAL = 11,
  CHAT_MESSENGER_PAGE = 12,
  CHAT_MESSENGER_PERSONAL = 13,
  CALL_ZALO = 14,
  CALL_MESSENGER = 15,
  CALL_LINE = 16,
  CALL_OTHER_METHOD = 17,
  BILL_CREATE = 27,
  BILL_PAID = 28,
  BILL_CONFIRMATION = 29,
  TEST_BOOKED = 30,
  TEST_CANCELED = 31,
  TEST_HAS_RESULT = 32,
  CARE_OFFLINE = 34,
  CARE_TYPE_LEAD_PROFILE = 35,
  CARE_TYPE_LEAD_ADDRESS = 36,
  CARE_TYPE_LEAD_JOB = 37,
  CARE_TYPE_LEAD_FAMILY_FRIEND = 38,
}

export enum CARE_TYPE_NAME_LIST {
  ADD = "Add",
  UPDATE = "Update",
  DELETE = "Delete"
}

export class UpdateLevelContactParam {
  _token!: string;
  lead_id!: number;
  reseller_id!: string;
  lead_level_id!: number;
  update_only_status!: number;
}

export class CreateContactModel {
  phone_number!: string;
  firstname!: string;
  email!: string;
}
