import moment from "moment";
import { RENTAL_PURPOSE_PROJECT } from "../../models";
import { CALL_AGAIN_TYPE, CONFIRM_RESULT_TYPE, CONTENT_RESULT_SURVEY_INVESTOR_GOAL, DATA_PURPOSE_USE_FLOOR, PROJECT_COMPANY_SPONSOR_TYPE, TASK_ACTION } from "../servers";
import { text } from "./colors";

export enum TYPE_INPUT {
  NORMAL_INPUT,
  PASSWORD_INPUT,
}

export const NATION_CODE = {
  VIETNAM: 84,
}

export const hitSlop = {
  top: 10,
  bottom: 10,
  left: 10,
  right: 10,
}


export const linkStore = {
  googlePlay:
    'https://play.google.com/store/apps/details?id=',
  appStore: 'https://apps.apple.com/us/app/',
};

export const static_filter_date_month = [
  {
    type: 'one',
    label: '1 tháng'
  },
  {
    type: 'three',
    label: '3 tháng'
  },
  {
    type: 'all',
    label: 'Tất cả'
  },
]

export const static_filter_date = [
  {
    type: 'imported_at',
    label: 'Ngày nhập vào'
  },
  {
    type: 'created_at',
    label: 'Ngày sản xuất'
  },
  {
    type: 'assign_date',
    label: 'Giao từ'
  },
  {
    type: 'level_transition_date',
    label: 'Ngày chuyển đổi'
  },
]

export const dataSuggest = [
  "Chăm sóc định kỳ",
  "Thông báo",
  "Chăm sóc contact",
  "Chăm sóc định kỳ lần 1",
  "Chăm sóc định kỳ lần 2",
  "Chăm sóc định kỳ lần 3",
]

export const dataSuggestPurposeCall = [
  {
    id: 1,
    name: "Tư vấn khách mới",
  },
  {
    id: 2,
    name: "Chăm sóc data chưa kết nối",
  },
  {
    id: 3,
    name: "Chăm sóc data tiềm năng"
  },
  {
    id: 4,
    name: "Chăm sóc data đã đặt hẹn"
  },
  {
    id: 5,
    name: "Nhắc lịch"
  },
  {
    id: 6,
    name: "Chăm sóc data đã đặt cọc"
  },
  {
    id: 7,
    name: "Chăm sóc data đã đến cửa"
  },
  {
    id: 8,
    name: "Chăm sóc KH đã làm dịch vụ"
  },
  {
    id: 9,
    name: "Chăm sóc CTV đã ký hợp đồng"
  },
  {
    id: 10,
    name: "Xử lý khiếu nại"
  },
]

export const dataCallOther = [
  {
    type: "DISCUSSED",
    label: 'Thành công',
    icon: 'call-outline',
    color: text.Base
  },
  {
    type: "OTHER_CALL_NOT_REPLY",
    label: 'Chưa phản hồi',
    icon: 'call-cancel',
    color: text.Base
  },
  {
    type: "CALL_AGAIN",
    label: 'Hẹn khi khác',
    icon: 'call-error',
    color: text.Base
  },
  {
    type: "CALL_CANCELED",
    label: 'Hủy bỏ',
    icon: 'call-cancel',
    color: text.Orange
  },
]

export const dataCallOtherTranslate = [
  {
    type: "DISCUSSED",
    label: 'call_success',
    icon: 'call-outline',
    color: text.Base
  },
  {
    type: "OTHER_CALL_NOT_REPLY",
    label: 'no_response',
    icon: 'call-cancel',
    color: text.Base
  },
  {
    type: "CALL_AGAIN",
    label: 'call_later',
    icon: 'call-error',
    color: text.Base
  },
  {
    type: "CALL_CANCELED",
    label: 'call_cancel',
    icon: 'call-cancel',
    color: text.Orange
  },
]

export let dataCall = [
  {
    type: "DISCUSSED",
    label: 'Thành công',
    icon: 'call-outline',
    color: text.Base
  },
  {
    type: "CALL_AGAIN",
    label: 'Hẹn gọi lại',
    icon: 'call-error',
    color: text.Base
  },
  {
    type: "REJECTED",
    label: 'Máy bận',
    icon: 'call-error',
    color: text.Red
  },
  {
    type: "CALL_CANCELED",
    label: 'Hủy bỏ',
    icon: 'call-cancel',
    color: text.Orange,
  },
  {
    type: "CANNOT_BE_REACHED",
    label: 'Không liên lạc được',
    icon: 'call-error',
    color: text.Orange
  },
  {
    type: "NOANSWER",
    label: 'Không nhấc máy',
    icon: 'call-error',
    color: text.Red
  },

]


export let dataCallTranslate = [
  {
    type: CONFIRM_RESULT_TYPE.CALL_DISCUSSED,
    label: 'call_success',
    icon: 'call-outline',
    color: text.Base
  },
  {
    type: CONFIRM_RESULT_TYPE.CALL_AGAIN,
    label: 'call_later',
    icon: 'call-error',
    color: text.Base
  },
  {
    type: CONFIRM_RESULT_TYPE.CALL_REJECTED,
    label: 'missing_call',
    icon: 'call-error',
    color: text.Red
  },
  {
    type: CONFIRM_RESULT_TYPE.CALL_CANCELED,
    label: 'call_cancel',
    icon: 'call-cancel',
    color: text.Orange,
  },
  {
    type: CONFIRM_RESULT_TYPE.CALL_CANNOT_BE_REACHED,
    label: 'unable_contact',
    icon: 'call-error',
    color: text.Orange
  },
  {
    type: CONFIRM_RESULT_TYPE.CALL_NOANSWER,
    label: 'missing_call2',
    icon: 'call-error',
    color: text.Red
  },
  // {
  //   type: CONFIRM_RESULT_TYPE.,
  //   label: 'wrong_phone_number',
  //   icon: 'call-error',
  //   color: text.Red
  // },

]


export const dataSocial = [
  {
    label: 'Facebook',
    type: 15,
    icon: 'facebook-outline',
    color: text.Base
  },
  {
    label: 'Zalo',
    type: 14,
    icon: 'zalo-outline',
    color: text.Base
  },
  {
    label: 'Line',
    type: 16,
    icon: 'line-outline',
    color: text.Base
  },
  {
    label: 'Khác',
    type: 17,
    icon: '',
    color: text.Base
  },
]


export const dataSocialTranslate = [
  {
    label: 'facebook',
    type: 15,
    icon: 'facebook-outline',
    color: text.Base
  },
  {
    label: 'zalo',
    type: 14,
    icon: 'zalo-outline',
    color: text.Base
  },
  {
    label: 'line',
    type: 16,
    icon: 'line-outline',
    color: text.Base
  },
  {
    label: 'call_type_other',
    type: 17,
    icon: '',
    color: text.Base
  },
]


export const dataTaskActionTranslate = [
  {
    label: 'call_back',
    type: TASK_ACTION.CALL,
    icon: 'call-outline'
  },
  {
    label: 'send_sms',
    type: TASK_ACTION.SMS,
    icon: 'mail-outline'
  },
  {
    label: 'send_email',
    type: TASK_ACTION.EMAIL,
    icon: 'mail-outline'
  },
  {
    label: 'takecare_again',
    type: TASK_ACTION.CARE_AGAIN,
    icon: 'notification-outline'
  },
  {
    label: 'add_task',
    type: TASK_ACTION.OTHER,
    icon: 'task-outline'
  },
]
export const dataTaskActionOffline = [
  {
    label: 'call_back',
    type: TASK_ACTION.CALL,
    icon: 'call-outline'
  },
  {
    label: 'send_sms',
    type: TASK_ACTION.SMS,
    icon: 'sms-outline'
  },
  {
    label: 'send_email',
    type: TASK_ACTION.EMAIL,
    icon: 'mail-outline'
  },
  {
    label: 'takecare_again',
    type: TASK_ACTION.CARE_AGAIN,
    icon: 'takecare-outline'
  },
  {
    label: 'add_task',
    type: TASK_ACTION.OTHER,
    icon: 'add-outline'
  },
]
export const dataTaskAction = [
  {
    label: 'Gọi lại',
    type: TASK_ACTION.CALL,
    icon: 'call-outline'
  },
  {
    label: 'Gửi SMS',
    type: TASK_ACTION.SMS,
    icon: 'mail-outline'
  },
  {
    label: 'Gửi Email',
    type: TASK_ACTION.EMAIL,
    icon: 'mail-outline'
  },
  {
    label: 'Chăm sóc lại',
    type: TASK_ACTION.CARE_AGAIN,
    icon: 'notification-outlines'
  },
  {
    label: 'Thêm hành động',
    type: TASK_ACTION.OTHER,
    icon: 'task-outline'
  },
]


export let dataTimeActionTranslate = [
  {
    label: "after_two_hour",
    type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS,
    time: moment().add(2, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "after_four_hour",
    type: CALL_AGAIN_TYPE.TODAY_AFTERNOON,
    time: moment().add(4, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "tmr_morning",
    type: CALL_AGAIN_TYPE.TOMORROW_MORNING,
    time: moment().add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: "tmr_noon",
    type: CALL_AGAIN_TYPE.TOMORROW_NOON,
    time: moment().add(1, 'day').set('hour', 12).set('minute', 0).set('second', 0),
  },
  {
    label: 'tmr_afternoon',
    type: CALL_AGAIN_TYPE.TOMORROW_AFTERNOON,
    time: moment().add(1, 'day').set('hour', 13).set('minute', 30).set('second', 0),
  },
  {
    label: "next_week",
    type: CALL_AGAIN_TYPE.TOMORROW_EVENING,
    time: moment().endOf('week').add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'other_action',
    type: CALL_AGAIN_TYPE.OTHER,
    time: moment()
  },
]

export let dataTimeActionOffline = [
  {
    label: "after_two_hour",
    type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS,
    time: moment().add(2, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "after_four_hour",
    type: CALL_AGAIN_TYPE.TODAY_AFTERNOON,
    time: moment().add(4, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "tmr_morning",
    type: CALL_AGAIN_TYPE.TOMORROW_MORNING,
    time: moment().add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'tmr_afternoon',
    type: CALL_AGAIN_TYPE.TOMORROW_AFTERNOON,
    time: moment().add(1, 'day').set('hour', 13).set('minute', 30).set('second', 0),
  },
  {
    label: "next_week",
    type: CALL_AGAIN_TYPE.TOMORROW_EVENING,
    time: moment().endOf('week').add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  }
]

export let dataTimeAction = [
  {
    label: 'Sau 2 giờ',
    type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS,
    time: moment().add(2, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: 'Sau 4 giờ',
    type: CALL_AGAIN_TYPE.TODAY_AFTERNOON,
    time: moment().add(4, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: 'Sáng mai',
    type: CALL_AGAIN_TYPE.TOMORROW_MORNING,
    time: moment().add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'Trưa mai',
    type: CALL_AGAIN_TYPE.TOMORROW_NOON,
    time: moment().add(1, 'day').set('hour', 12).set('minute', 0).set('second', 0),
  },
  {
    label: 'Chiều mai',
    type: CALL_AGAIN_TYPE.TOMORROW_AFTERNOON,
    time: moment().add(1, 'day').set('hour', 13).set('minute', 30).set('second', 0),
  },
  {
    label: 'Tuần tới',
    type: CALL_AGAIN_TYPE.TOMORROW_EVENING,
    time: moment().endOf('week').add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'Tùy chọn',
    type: CALL_AGAIN_TYPE.OTHER,
    time: moment()
  },
]

export let dataTimeOtherActionTranslate = [
  {
    label: "after_two_hour",
    type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS,
    time: moment().add(2, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "after_four_hour",
    type: CALL_AGAIN_TYPE.TODAY_AFTERNOON,
    time: moment().add(4, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: "tmr_morning",
    type: CALL_AGAIN_TYPE.TOMORROW_MORNING,
    time: moment().add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'tmr_afternoon',
    type: CALL_AGAIN_TYPE.TOMORROW_AFTERNOON,
    time: moment().add(1, 'day').set('hour', 13).set('minute', 30).set('second', 0),
  },
  {
    label: "next_week",
    type: CALL_AGAIN_TYPE.TOMORROW_EVENING,
    time: moment().endOf('week').add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
]

export let dataTimeOtherAction = [
  {
    label: 'Sau 2 giờ',
    type: CALL_AGAIN_TYPE.AFTER_TWO_HOURS,
    time: moment().add(2, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: 'Sau 4 giờ',
    type: CALL_AGAIN_TYPE.TODAY_AFTERNOON,
    time: moment().add(4, 'hours').set('minute', 0).set('second', 0),
  },
  {
    label: 'Sáng mai',
    type: CALL_AGAIN_TYPE.TOMORROW_MORNING,
    time: moment().add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
  {
    label: 'Chiều mai',
    type: CALL_AGAIN_TYPE.TOMORROW_AFTERNOON,
    time: moment().add(1, 'day').set('hour', 13).set('minute', 30).set('second', 0),
  },
  {
    label: 'Tuần tới',
    type: CALL_AGAIN_TYPE.TOMORROW_EVENING,
    time: moment().endOf('week').add(1, 'day').set('hour', 8).set('minute', 30).set('second', 0),
  },
]

export enum CURRENCY_MONEY {
  VND = 'VNĐ'
}

export enum CURRENCY_SHORT_MONEY {
  VND = 'đ'
}

export enum CALL_STATUS {
  INVITE = 0,
  CALLING = 1,
  CALLED = 2,
  END = 3,
  INCOMING_CONNECTING = 4,
  BUSY = 5,
}

export enum StatusFilterContact {
  created_at = "created_at",
  assign_date = "assign_at",
  level_transition_date = "level_transition_date",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusFilterProducQuotationSheet {
  created_at = "created_at",
  total_amount = "total_amount",
}

export enum StatusSortContact {
  contract_value = "contract_value",
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortShipping {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortShippingPartner {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortPaymentMethod {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortAccountType {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortListAccount {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusSortWarehouse {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusAdvance {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}
export enum StatusChat {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}

export enum StatusSortAgencyDistribution {
  created_at = "created_at"
}

export enum StatusSortAccountAgency {
  created_at = "created_at",
}

export enum StatusWarehouse {
  name = "name",
}
export enum StatusAssign {
  STATE_WAITING_ASSIGNMENT = 1, // Chưa bàn giao
  STATE_WAITING_CARE = 2, //  Đã bàn giao
  STATE_REVOKED = 3 // Đã thu hồi
}
export enum StatusSortProductList {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}

export enum StatusSortCustomerList {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}

export enum StatusSortReport {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}

export enum StatusSortPaymentOrder {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
}

export enum StatusSortAdvanceOrderMoney {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  return_advances_due_date = "return_advances_due_date",
  callback_at = "callback_at",
}

export enum StatusSortProductPrice {
  high_low = "high_low",
  low_high = "low_high",
}


export const dataCustomersFilterList = [
  {
    id: 0,
    name: "Ngày sản xuất",
    type: StatusFilterContact.created_at,
  },
  {
    id: 2,
    name: "Ngày giao/được giao",
    type: StatusFilterContact.assign_date,
  },
]

export const dataContactFilterList = [
  {
    id: 0,
    name: "Ngày sản xuất",
    type: StatusFilterContact.created_at,
  },
  {
    id: 1,
    name: "Ngày nhập vào",
    type: StatusFilterContact.imported_at,
  },
  {
    id: 2,
    name: "Ngày giao/được giao",
    type: StatusFilterContact.assign_date,
  },
  {
    id: 3,
    name: "Ngày chuyển đổi",
    type: StatusFilterContact.level_transition_date,
  },
  {
    id: 4,
    name: "Hẹn gọi lại",
    type: StatusFilterContact.callback_at,
  },
]

export enum TYPE_DATE {
  TODAY = 'today',
  WEEKDAY = 'weekday',
  PREV_WEEK = 'prev_week',
  NEXT_WEEK = "next_week",
  NEXT_MONTH = 'next_month',
  NEXT_TWO_MONTH = 'next_two_month',
  IN_MONTH = 'IN_MONTH',
  MONTH = 'month',
  DAYS_35 = 'DAYS_35',
  TWO_MONTH = 'two_month',
  ALL = "all",
}



export const typeDateData = [
  {
    id: 0,
    name: "Hôm nay",
    type: TYPE_DATE.TODAY,
  },
  {
    id: 1,
    name: "Tuần này",
    type: TYPE_DATE.WEEKDAY,
  },
  {
    id: 1,
    name: "Tuần trước",
    type: TYPE_DATE.PREV_WEEK,
  },
  {
    id: 3,
    name: "Tháng này",
    type: TYPE_DATE.IN_MONTH
  },
  {
    id: 2,
    name: "30 ngày gần đây",
    type: TYPE_DATE.MONTH,
  },
  {
    id: 5,
    name: '35 ngày gần đây',
    type: TYPE_DATE.DAYS_35,
  },
  {
    id: 3,
    name: "60 ngày gần đây",
    type: TYPE_DATE.TWO_MONTH
  },
  {
    id: 4,
    name: "Tất cả",
    type: TYPE_DATE.ALL
  },
]

export enum TYPE_DATE_MONTH {
  IN_MONTH = "IN_MONTH",
  LAST_MONTH = "LAST_MONTH",
  TWO_MONTH = "TWO_MONTH",
  THREE_MONTH = "THREE_MONTH",
  FOUR_MONTH = "FOUR_MONTH",

}

export const dateMonth = [
  {
    id: 0,
    name: "in_month",
    type: TYPE_DATE_MONTH.IN_MONTH,
    time_add: 0,
  },
  {
    id: 1,
    name: "last_month",
    type: TYPE_DATE_MONTH.LAST_MONTH,
    time_add: -1,
  },
  {
    id: 2,
    name: "two_month",
    type: TYPE_DATE_MONTH.TWO_MONTH,
    time_add: -2,
  },
  {
    id: 3,
    name: "three_month",
    type: TYPE_DATE_MONTH.THREE_MONTH,
    time_add: -3,
  },
  {
    id: 4,
    name: "four_month",
    type: TYPE_DATE_MONTH.FOUR_MONTH,
    time_add: -4,
  },
]

export const dataDateRangeFilter = [
  {
    id: 0,
    name: 'Hôm nay',
    type: TYPE_DATE.TODAY,
    fromDate: moment().startOf('day'),
    toDate: moment().endOf('day')
  },
  {
    id: 1,
    name: 'Tuần này',
    type: TYPE_DATE.WEEKDAY,
    fromDate: moment().startOf('week'),
    toDate: moment().endOf('week')
  },
  {
    id: 2,
    name: 'Một tuần trước',
    type: TYPE_DATE.PREV_WEEK,
    fromDate: moment().add(-1, 'week').startOf('week'),
    toDate: moment().add(-1, 'week').endOf('week')
  },
  {
    id: 3,
    name: 'Tháng này',
    type: TYPE_DATE.IN_MONTH,
    fromDate: moment().startOf('month'),
    toDate: moment().endOf('month')
  },
  {
    id: 4,
    name: '30 ngày gần đây',
    type: TYPE_DATE.MONTH,
    fromDate: moment().add(-30, 'day'),
    toDate: moment()
  },
  {
    id: 5,
    name: '35 ngày gần đây',
    type: TYPE_DATE.DAYS_35,
    fromDate: moment().add(-35, 'day'),
    toDate: moment()
  },
  {
    id: 6,
    name: '60 ngày gần đây',
    type: TYPE_DATE.TWO_MONTH,
    fromDate: moment().add(-60, 'day'),
    toDate: moment()
  },
  {
    id: 7,
    name: 'Tất cả',
    type: TYPE_DATE.ALL,
    fromDate: moment().add(-2, 'year'),
    toDate: moment().add(2, 'year')
  },
]


export const dataDateRangeFilterCallBack = [
  {
    id: 0,
    name: 'Hôm nay',
    type: TYPE_DATE.TODAY,
    fromDate: moment().startOf('day'),
    toDate: moment().endOf('day')
  },
  {
    id: 0,
    name: 'Tuần này',
    type: TYPE_DATE.WEEKDAY,
    fromDate: moment().startOf('week'),
    toDate: moment().endOf('week')
  },
  {
    id: 4,
    name: 'Tuần tới',
    type: TYPE_DATE.NEXT_WEEK,
    fromDate: moment().add(1, 'week').startOf('week'),
    toDate: moment().add(1, 'week').endOf('week')
  },
  {
    id: 5,
    name: '30 ngày tới',
    type: TYPE_DATE.NEXT_MONTH,
    fromDate: moment(),
    toDate: moment().add(30, 'day'),
  },
  {
    id: 6,
    name: '60 ngày tới',
    type: TYPE_DATE.NEXT_TWO_MONTH,
    fromDate: moment(),
    toDate: moment().add(60, 'day'),
  },
  {
    id: 1,
    name: 'Một tuần trước',
    type: TYPE_DATE.PREV_WEEK,
    fromDate: moment().add(-1, 'week').startOf('week'),
    toDate: moment().add(-1, 'week').endOf('week')
  },
  {
    id: 2,
    name: '30 ngày trước',
    type: TYPE_DATE.MONTH,
    fromDate: moment().add(-30, 'day'),
    toDate: moment()
  },
  {
    id: 3,
    name: '60 ngày trước',
    type: TYPE_DATE.TWO_MONTH,
    fromDate: moment().add(-60, 'day'),
    toDate: moment()
  },
  {
    id: 6,
    name: 'Tất cả',
    type: TYPE_DATE.ALL,
    fromDate: moment().add(-2, 'year'),
    toDate: moment().add(2, 'year')
  },
]



export const dataAdvanceSortCallBack = [
  {
    name: 'Ngày sản suất',
    type: 'created_at'
  },
  {
    name: 'Ngày giao cuối',
    type: 'callback_at'
  },
  {
    name: 'Lần chăm sóc cuối',
    type: 'lastest_care_at'
  },
]

export const dataAdvanceSortCreate = [
  {
    name: 'Ngày sản suất',
    type: 'created_at'
  },
  {
    name: 'Hẹn gọi lại',
    type: 'callback_at'
  },
  {
    name: 'Lần cuối chăm sóc',
    type: 'lastest_care_at'
  },
]

export const dataAdvanceSortAssign = [
  {
    name: 'Ngày sản suất',
    type: 'created_at'
  },
  {
    name: 'Hẹn gọi lại',
    type: 'callback_at'
  },
  // {
  //   name: 'Lần cuối chăm sóc',
  //   type: 'assign_at'
  // },
]
export const dataAdvanceSortImported = [
  {
    name: 'Ngày sản suất',
    type: 'created_at'
  },
  {
    name: 'Hẹn gọi lại',
    type: 'callback_at'
  },
  {
    name: 'Lần cuối chăm sóc',
    type: 'lastest_care_at'
  },
]

export const dataSortType = [
  {
    name: 'Mới nhất -> cũ nhất',
    type: '-',
    short_name: 'Mới nhất',
  },
  {
    name: 'Cũ nhất -> mới nhất',
    type: '+',
    short_name: 'Cũ nhất',
  },
]

export const dataSortLargeToSmall = [
  {
    name: 'Lớn -> nhỏ',
    type: '-'
  },
  {
    name: 'Nhỏ -> lớn',
    type: '+'
  },
]

export enum StatusSortOrder {
  created_at = 'created_at',
  payment_date = "payment_date",
}

export enum StatusSortBill {
  amount = "amount",
  id = "id",
  created_at = "created_at",
  expected_date = "expected_date",
  payment_date = "payment_date",
  payment_duedate = "payment_duedate",
  payment_at = "payment_at",
  sales_receipt_at = "sales_receipt_at",
}

export enum StatusSortRefundDeposit {
  // maturity_at: hạn cọc, refund_at: hạn hoàn
  maturity_at = "maturity_at",
  refund_at = "refund_at",
  created_at = "created_at",
}

export enum BillPaymentStatus {
  ABOUT_TO_EXPIRE = 1,
  OUT_OF_DATE = 5,
  DONE = 2,
  CANCEL = 3,
  ALL = 4
}

export const dataSortProductPos = [
  {
    name: 'Hiện thị theo dạng thuộc tính',
    type: 1
  },
  {
    name: 'Hiển thị dạng tất cả',
    type: 2
  },
]

export enum ROLE {
  ROLE_TYPE_ADMIN = 1,
  ROLE_TYPE_OWS_SALE_MANAGER = 2,
  ROLE_TYPE_OWS_SALE_STAFF = 3,
  ROLE_TYPE_OWS_ACCOUNTANT = 6,
  ROLE_TYPE_OWS_WAREHOUSE_STAFF = 7,
}

export enum LEVEL_CHANGE_STATUS {
  LEVEL_CHANGING_CHECK_TYPE_ALLOWED = 'ALLOWED',
  LEVEL_CHANGING_CHECK_TYPE_NEED_SELL = 'NEED_SELL',
  LEVEL_CHANGING_CHECK_TYPE_NEED_PAY = 'NEED_PAY'
}

export enum StatusFilterOrderProcess {
  created_at = "created_at",
  payment_date = "payment_date",
  expected_date = "expected_date",
}

export enum StatusSortrOrderProcess {
  created_at = "created_at",
  payment_date = "payment_date",
  expected_date = "expected_date",
}

export enum StatusWarehouseProcessOrderList {
  created_at = "created_at",
  assign_at = "assign_at",
  level_transition_date = "lastest_care_at",
  imported_at = "imported_at",
  callback_at = "callback_at",
  payment_date = "payment_date",
}

export enum StatusCompany {
  name = "name",
}

export const InfoCompanyStatic = {
  name: "OWS",
  address: "67A Trương Định, phường Trương Định, quận Hai Bà Trưng, Hà Nội",
  phone: "0987243431"
}

export const dataRealEstateCategories = [
  {
    id: 1,
    icon: "motel-outline",
    label: "motel"
  },
  {
    id: 2,
    icon: "house-outline",
    label: "home"
  },
  {
    id: 3,
    icon: "penthouse-outline",
    label: "mini_apartment"
  },
  {
    id: 4,
    icon: "building-outline",
    label: "office"
  },
  {
    id: 5,
    icon: "bungalow-outline",
    label: "bungalow"
  },
  {
    id: 6,
    icon: "villa-outline",
    label: "villa"
  },

]

export const dataRoomType = [
  {
    id: 1,
    label: 'studio',
  },
  {
    id: 2,
    label: 'studio_special',
  },
  {
    id: 3,
    label: 'standard',
  },
  {
    id: 4,
    label: 'superior',
  },
  {
    id: 5,
    label: 'deluxe',
  },
  {
    id: 6,
    label: 'suite_studio',
  },
  {
    id: 7,
    label: 'suite_1',
  },
  {
    id: 8,
    label: 'suite_2',
  },
  {
    id: 9,
    label: 'suite_3',
  },
  {
    id: 10,
    label: 'suite_4',
  },
  {
    id: 11,
    label: 'officetel',
  },
  {
    id: 12,
    label: 'duplex',
  },
  {
    id: 13,
    label: 'penhouse',
  },
  {
    id: 14,
    label: 'office',
  },
  {
    id: 15,
    label: 'shop_house',
  },
  {
    id: 16,
    label: 'whole_house',
  },
  {
    id: 17,
    label: 'sleep_box',
  }
]

export const dataRoomCategories = [
  {
    id: 1,
    label: "S"
  },
  {
    id: 2,
    label: "A"
  },
  {
    id: 3,
    label: "B"
  },
  {
    id: 4,
    label: "C"
  },
  {
    id: 5,
    label: "D"
  },
]

export const dataRoomInterior = [
  {
    id: 1,
    label: 'bed',
    icon: 'bed'
  },
  {
    id: 2,
    label: 'wardrobe',
    icon: 'wardrobe-outline'
  },
  {
    id: 3,
    label: 'water_heater',
    icon: 'hotwaterbath-outline'
  },
  {
    id: 4,
    label: 'air_conditioner',
    icon: 'airconditioner-outline'
  },
  {
    id: 5,
    label: 'sofa',
    icon: 'sofa-outline'
  },
  {
    id: 6,
    label: 'electric_fan',
    icon: 'fan-outline'
  },
  {
    id: 7,
    label: 'washing_machine',
    icon: 'washingmachine-outline'
  },
  {
    id: 8,
    label: 'tv',
    icon: 'tivi-outline'
  },
  {
    id: 9,
    label: 'electric_stove',
    icon: 'electricstove-outline'
  },
  {
    id: 10,
    label: 'gas_stove',
    icon: 'gasstove-outline'
  },
  {
    id: 11,
    label: 'mattress',
    icon: 'mattress-outline'
  },
  {
    id: 12,
    label: 'hood',
    icon: 'hood-outline'
  },
];

export const dataRentalPurposeProject = [
  {
    id: RENTAL_PURPOSE_PROJECT.WHOLESALE_RENTAL,
    label: 'wholesale_rental'
  },
  {
    id: RENTAL_PURPOSE_PROJECT.RETAIL_RENTAL,
    label: 'retail_rental'
  },
  {
    id: RENTAL_PURPOSE_PROJECT.FOR_SALE,
    label: 'for_sale'
  },
]

export const dataInvestmentGoalsProject = [
  { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.SELL, label: 'sell' },
  { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.RENT_FOR_RENT, label: 'rent_for_rent' },
  { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.OPERATE_MINING_YOURSELF, label: 'operate_mining_yourself' },
  { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.RENTAL_FRANCHISE, label: 'rental_franchise' },
  { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.EXPLOIT_FRANCHISE, label: 'exploit_franchise' },
]

export const dataPurposeUseFloor = [
  { id: DATA_PURPOSE_USE_FLOOR.TO_STAY, name: "to_stay" },
  { id: DATA_PURPOSE_USE_FLOOR.PARK_THE_CAR, name: "park_the_car" },
  { id: DATA_PURPOSE_USE_FLOOR.SERVICE_TRADE_SHORT, name: "service_trade_short" },
  { id: DATA_PURPOSE_USE_FLOOR.OTHER, name: "other" },
];

export const dataFeatureProject = [
  { id: 1, icon: 'coffee', label: 'waiting_lobby_to_welcome_guests' },
  { id: 2, icon: 'tennis', label: 'tennis_court' },
  { id: 3, icon: 'lake-outline', label: 'air_conditioning_lake' },
  { id: 4, icon: 'rooftop-outline', label: 'rooftop' },
  { id: 5, icon: 'football-outline', label: 'footbal_field' },
  { id: 6, icon: 'hospital-outline', label: 'hospital' },
  { id: 7, icon: 'market-outline', label: 'super_market' },
  { id: 8, icon: 'playground-outline', label: 'children_play_area' },
  { id: 9, icon: 'park-outline', label: 'park' },
  { id: 10, icon: 'mall-outline', label: 'shopping_mall' },
  { id: 11, icon: 'pool-outline', label: 'pool' },
  { id: 12, icon: 'cinema-outline', label: 'cinema' },
  { id: 13, icon: 'washingmachine-outline', label: 'laundry_service' },
  { id: 14, icon: 'gym-outline', label: 'gym_yoga' },
  { id: 15, icon: 'coffee', label: 'cafe' }
]

export const dataLimitationProject = [
  { id: 1, icon: 'pet-outline', label: 'raise_pets' },
  { id: 2, icon: 'none-outline', label: 'no_let_strangers_overnight' },
  { id: 3, icon: 'man-outline', label: 'only_for_men_to_rent' },
  { id: 4, icon: 'clock-outline', label: 'limited_travel_time' },
  { id: 5, icon: 'family-outline', label: 'only_for_family_rental' },
  { id: 6, icon: 'vali-outline', label: 'only_for_hired_workers' },
  { id: 7, icon: 'woman-outline', label: 'only_for_female_rental' }
]

export const dataServiceProjectSurvey = [
  { id: 1, icon: "parking-outline", label: 'car_parking', is_parking: true },
  { id: 2, icon: "motobike-outline", label: 'motorbike_paking', is_parking: true },
  { id: 3, icon: "bikeparking-outline", label: 'bicycles_paking', is_parking: true },
  { id: 4, icon: "electricparking-outline", label: 'electice_paking', is_parking: true },
]

export const dataUnitServiceProjectSurvey = [
  { id: 1, name: "VNĐ/Kwh" },
  { id: 2, name: "VNĐ/Khối" },
  { id: 3, name: "VNĐ/chiếc/tháng" },
  { id: 4, name: "VNĐ/người/tháng" },
]

export const dataProjectRelatedUnits = [
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR,
    label: 'investor',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.DEVELOPMENT_UNIT,
    label: 'development_unit',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_UNIT,
    label: 'distribution_unit',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.FINANCIAL_SPONSOR_UNIT,
    label: 'financial_sponsor_unit',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.CONSTRUCTION_CONTRACTOR,
    label: 'construction_contractor',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.SUPERVISION_CONSULTING_UNIT,
    label: 'supervision_consulting_unit',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.PLANNING_CONSULTING,
    label: 'planning_consulting',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.PROJECT_DESIGN,
    label: 'project_design',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.LANDSCAPE_DESIGN,
    label: 'landscape_design',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_MANAGEMENT,
    label: 'distribution_management',
  },
  {
    id: PROJECT_COMPANY_SPONSOR_TYPE.BUILDING_MANAGEMENT,
    label: 'building_management',
  },
]

export const dataAreaActivityAgency = [
  {
    id: 1,
    label: 'no_regional_restrictions'
  },
  {
    id: 2,
    label: 'area_online',
  },
  {
    id: 3,
    label: 'area_north',
  },
  {
    id: 4,
    label: 'area_south',
  },
]
