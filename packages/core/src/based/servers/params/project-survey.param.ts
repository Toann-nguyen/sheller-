import { makeObservable, observable } from "mobx";

export enum PROJECT_SURVEY_SCREEN {
  DUE_SOON = "due_soon", //Sắp đến lịch
  RESULT = "result", // Kết quả khảo sát
  PROCESSING = "processing", // Các dự án đang khảo sát
  CANCEL = "cancel" // Các dự án bị hủy lịch khảo sát
}

export enum KEY_PERSONAL_SERVICE {
  LOCATION = 'LOCATION',
  FLOOR_MAP = 'FLOOR_MAP',
  FEATURE = 'FEATURE',
  LIMIT = 'LIMIT',
  SERVICE = 'SERVICE',
  DETAIL_INFO = 'DETAIL_INFO'
}

export enum TAB_PROJECT_DETAIL {
  PROFESSION = 1, // Nghiệp vụ
  INFORMATION = 2, // Thông tin dự án
  EXPLOITATION = 3, // Khai thác
  POLICY = 4, // Chính sách
  PAYMENT = 5 // Thanh toán
}

export enum PROJECT_SURVEY_RESULT_TYPE {
  IN_PLAN = 1, // Trong kế hoạch,
  OUT_PLAN = 2 // Ngoài kế hoạch
}

export class ImagesProjectRealEstateModel {
  // @observable image?: File = undefined;
  @observable image_link?: string = undefined;
  @observable id?: number = undefined;
  @observable id_mapping?: string = undefined;
  constructor() {
    makeObservable(this)
  }
}


// Nội dung & kết quả khảo sát - Trạng thái
export enum CONTENT_RESULT_SURVEY_STATUS {
  SURVEY_SUCCESSFUL = 1, // Khảo sát thành công 
  INACCESSIBLE = 2, // Không tiếp cận được
  REFUSE_SURVEY = 3, // Từ chối khảo sát
  RESCHEDULE_SURVEY = 4, // Đổi lịch khảo sát
  OTHER = 5 // Khác
}

// Nội dung & kết quả khảo sát - Mục tiêu chủ đầu tư
export enum CONTENT_RESULT_SURVEY_INVESTOR_GOAL {
  SELL = 1, // Bán
  RENT_FOR_RENT = 2, // Thuê cho thuê
  OPERATE_MINING_YOURSELF = 3, // Tự vận hành khai thác
  RENTAL_FRANCHISE = 4, // Nhường quyền cho thuê
  EXPLOIT_FRANCHISE = 5 // Nhượng quyền khai thác
}

// Nội dung & kết quả khảo sát - Hình thức thuê
export enum CONTENT_RESULT_SURVEY_RENTAL_FORM {
  WHOLESALE_RENTAL = 1, // Cho thuê sỉ
  RETAIL_RENTAL = 2, // Cho thuê lẻ
  FOR_SALE = 3 // Rao bán
}

//Trạng thái của khảo sát dự án
export enum PROJECT_SURVEY_STATUS {
  ALL = 0, // Tất cả
  NEW = 1, // Mới => tab SẮP ĐẾN HẠN & QUÁ HẠN
  SUCCESS = 2, // Thành công => tab KẾT QUẢ
  CANCEL = 3, // Hủy => tab HỦY
  REFUSE = 4, // Từ chối => tab KẾT QUẢ
  FAILURE = 5, // Thất bại => tab KẾT QUẢ
  PROCESSING = 6, // Đang xử lý => tab ĐANG KHẢO SÁT
  INACCESSIBLE = 7, // Không tiếp cận được => TAB KẾT QUẢ
  RENEW = 8,  //Đổi mới => tab KẾT QUẢ
  DUE_DATE = 9, // Sắp đến hạn => tab SẮP ĐẾN HẠN & QUÁ HẠN
  OVER_DUE = 10, // Quá hạn => tab QUÁ HẠN & QUÁ HẠN
  OTHER = 11 //Khác
}

export enum PROJECT_REAL_ESTATE_STATUS {
  ALL = '',
  NEW = 1, // Mới
  SURVEYING = 2, // Đang khảo sát
  SURVEYED = 3, // Đã khảo sát
  APPROVING = 4, // Đang chờ phê duyệt
  APPROVED = 5, // Đã phê duyệt
  SIGNING = 6, // ?
  SIGNED = 7, // ?
  UPPING = 8, // ?
  UPPED = 9, // ?
  COMPLETED = 10, //Hoàn thành
}

export enum PROJECT_COMPANY_POSITION {
  INVESTOR = 1,  // Chủ đầu tư
  DEVELOPMENT_UNIT = 2,  // Đơn vị Phát triển
  DISTRIBUTION_UNIT = 3,  // Đơn vị Phân phối
  FINANCIAL_SPONSOR = 4,  // Nhà tài trợ tài chính
  CONSTRUCTION_CONTRACTOR = 5,  // Nhà thầu thi công
  SUPERVISION_CONSULTING_UNIT = 6,  // Đơn vị giám sát tư vấn
  PLANNING_CONSULTING = 7,  // Tư vấn quy hoạch
  PROJECT_DESIGN = 8,  // Thiết kế công trình
  LANDSCAPE_DESIGN = 9,  // Thiết kế cảnh quan
  DISTRIBUTION_MANAGEMENT = 10,  // Quản lý phân phối
  BUILDING_MANAGEMENT = 11, // Quản lý toàn nhà
}

export enum DATA_PURPOSE_USE_FLOOR {
  TO_STAY = 1,
  PARK_THE_CAR = 2,
  SERVICE_TRADE_SHORT = 3,
  OTHER = 4
}

export enum MODAL_PROJECT_NAME_TYPE {
  ADD_NEW_USER_CARE = "ADD_NEW_USER_CARE",//Thêm người phụ trách
  RECALL = "RECALL",
  HISTORY = "HISTORY",
  MINING_PROPOSAL = "MINING_PROPOSAL",
  DELETE  = "DELETE"
}

export enum DATA_SERVICE_FEE_PAYMENT_GROUP {
  PAYMENT_END_MINING = 1,  //Thanh toán vào cuối kỳ khai thác
  PAYMENT_AFTER_SIGN_CONTACT = 2, //Thanh toán ngay sau khi khách ký hợp đồng
  OTHER = 3 //Khác
}

export enum PROJECT_COMPANY_SPONSOR_TYPE {
  INVESTOR = 1,  // Chủ đầu tư
  DEVELOPMENT_UNIT = 2,  // Đơn vị Phát triển
  DISTRIBUTION_UNIT = 3,  // Đơn vị Phân phối
  FINANCIAL_SPONSOR_UNIT = 4,  // Đơn vị bảo trợ tài chính
  CONSTRUCTION_CONTRACTOR = 5,  // Nhà thầu thi công
  SUPERVISION_CONSULTING_UNIT = 6,  // Đơn vị tư vấn giám sát
  PLANNING_CONSULTING = 7,  // Tư vấn quy hoạch
  PROJECT_DESIGN = 8,  // Thiết kế công trình
  LANDSCAPE_DESIGN = 9,  // Thiết kế cảnh quan
  DISTRIBUTION_MANAGEMENT = 10,  //Phân phối và quản lý
  BUILDING_MANAGEMENT = 11, // Quản lý toàn nhà
}

export enum PROJECT_COMPANY_SPONSOR_ACTION {
  INVESTOR = "PropCompanyInvestor",  // Chủ đầu tư
  DEVELOPMENT_UNIT = "PropCompanyDevelopment",  // Đơn vị Phát triển
  DISTRIBUTION_UNIT = "PropCompanyDistribution",  // Đơn vị Phân phối
  FINANCIAL_SPONSOR_UNIT = "PropCompanyFinancialSupport",  // Đơn vị bảo trợ tài chính
  CONSTRUCTION_CONTRACTOR = "PropCompanyContractor",  // Nhà thầu thi công
  SUPERVISION_CONSULTING_UNIT = "PropCompanySupervision",  // Đơn vị tư vấn giám sát
  PLANNING_CONSULTING = "PropCompanySupervision",  // Tư vấn quy hoạch
  PROJECT_DESIGN = "PropCompanyConstructionDesign",  // Thiết kế công trình
  LANDSCAPE_DESIGN = "PropCompanyLandscapeDesign",  // Thiết kế cảnh quan
  DISTRIBUTION_MANAGEMENT = "PropCompanyDistributionManagement",  //Phân phối và quản lý
  BUILDING_MANAGEMENT = "PropCompanyBuildingManagement", // Quản lý toàn nhà
}

export enum TAKE_PROJECT_SURVEY_STEP {
  PROJECT_INFORMATION = 1, // Thông tin dự án
  LOCATION_FLOOR_MAP = 2, // Vị trí & Bản đồ tầng
  UTILITIES_SERVICE = 3, // Đặc điểm & Dịch vụ
  DETAIL_INFORMATION = 4, // Thông tin chi tiết
}

export enum PROJECT_SURVEY_HEADER {
  ADD_PLAN = 1, // Thêm kế hoạch
  CARRY_OUT_SURVEY = 2, // Thực hiện khảo sát
}

export enum PROJECT_SURVEY_RESULT_DRAFT {
  DRAFT = 1, // Bản nháp
  FINAL = 0, // Bản cuối
}

export enum HAS_MULTIPLE_ZONE {
  SINGLE = 1, // 1 tòa nhà
  MULTIPLE = 0, // Nhiều khu vực
}

// Định nghĩa loại tài sản (Bản chất Call API về)
export enum PROPS_PROPERTY_TYPE {
  FLOOR = 1, // Tầng
  ROOM = 2, // Phòng
}

// Định nghĩa đơn vị của diện tích tầng
export enum AREA_UNIT {
  M2 = "m2", // m2
  M = "m", // m
  HA = "ha", // ha
}


// Định nghĩa thể loại của Prop dịch vụ (Bản chất Call API về)
export enum PROPS_PROPERTY_SERVICE_CATEGORY {
  "PARKING" = 1, // Bãi đỗ xe
  "CHARGING" = 2, // Bãi sạc xe
  "ACTIVITIES" = 3, // Sinh hoạt
}

export enum MODAL_TYPE_PROJECT_PROPERTY {
  PROJECT = 1, // Dự án
  PROPERTY = 2, // Tài sản
}

export enum UPDATE_FROM_PROJECT_SURVEY_STEP {
  SELECT = 1, //Chọn
  INFORMATION = 2, //Thông tin dự án/ tài sản
  DIAGRAM = 3, // Sơ đồ
  INTERIOR = 4, // Nội thất
  UTILITY = 5, // Tiện ích
  LIMITATION = 6, // Giới hạn
  SERVICE = 7, // Dịch vụ
  DETAIL = 8, // Chi tiết
  COMPLETE = 9, // Hoàn thành 
}