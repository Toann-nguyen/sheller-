import { action, makeObservable, observable } from "mobx";
import { HAS_MULTIPLE_ZONE, ImagesProjectRealEstateModel, PROJECT_COMPANY_SPONSOR_TYPE, PROJECT_REAL_ESTATE_STATUS, PROJECT_SURVEY_RESULT_DRAFT, PROJECT_SURVEY_RESULT_TYPE, PROJECT_SURVEY_STATUS } from "../based/servers";
import { IUser } from "./user-model";


export enum ProjectUserCareActio {
    // 1: phân công dự án, 2: thu hồi phụ trách dự án
    asign = 1,
    recall = 2
}

export interface ProjectUserCareHistoryModel {
    id: number;
    user_id: number;
    user: IUser;
    project_id: number;
    note: string;
    date: string; // or Date
    type: ProjectUserCareActio;
}

export class IProjectManagment {
    id?: number;
    user_id?: number;
    user_infor?: IUser;
    project_id?: number;
    type?: number;
    note?: string;
    date?: string; // Use Date type if you'd like this field as a Date object
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string; // Use Date type if you'd like this field as a Date object
    lastest_update_by_id?: number | null;
    lastest_update_by_name?: string | null;
    lastest_update_at?: string | null; // Use Date type if you'd like this field as a Date object
    deleted_by_id?: number | null;
    deleted_by_name?: string | null;
    deleted_at?: string | null; // Use Date type if you'd like this field as a Date object
}

export interface ProjectRealEstateModelDetail {
    id: number; // int UNSIGNED
    category_ids: number[]; // JSON, can be more specific if known structure
    code: string; // varchar(30)
    name: string; // varchar(255)
    has_multiple_zone: number; // tinyint UNSIGNED
    description: string; // text
    additional_attributes: Record<string, any>; // JSON, can be more specific if known structure
    rental_purpose: number[]; // JSON, can be more specific if known structure
    wishes_purpose: number[]; // JSON, can be more specific if known structure
    project_managers: IUser[] // JSON, can be more specific if known structure
    project_clues: ProjectCluesModel[] //Đầu mối dự án
    wishes_note: string; // text
    zipcode: string; // varchar(20)
    timezone: string; // varchar(100)
    country_id: number; // int UNSIGNED
    province: string; // varchar(100)
    province_gso_id: string; // varchar(10)
    district: string; // varchar(100)
    district_gso_id: string; // varchar(10)
    ward: string; // varchar(100)
    ward_gso_id: string; // varchar(10)
    address: string; // varchar(255)
    lat: string; // varchar(50)
    lng: string; // varchar(50)
    map_url: string; // varchar(1000)
    investors?: PropCompanyModel[]
    image_ids: Record<string, any>; // JSON, can be more specific if known structure
    video_ids: Record<string, any>; // JSON, can be more specific if known structure
    status: number; // smallint UNSIGNED
    created_by_id: number; // int UNSIGNED
    created_by_name: string; // varchar(100)
    created_at: string; // timestamp, could also use Date
    lastest_update_by_id?: number; // int UNSIGNED, optional if can be null
    lastest_update_by_name?: string; // varchar(100), optional if can be null
    lastest_update_at?: string; // timestamp, could also use Date, optional if can be null
    deleted_by_id?: number; // int UNSIGNED, optional if can be null
    deleted_by_name?: string; // varchar(100), optional if can be null
    deleted_at?: string; // timestamp, could also use Date, optional if can be null
}


export class CreateSurveyPlanModel {
    @observable code?: string;
    @observable project_id?: number;
    @observable property_id?: number;
    @observable address?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable survey_performer_infors?: PropsProjectSurveyPerformerInforModel[] = [];
    @observable survey_support_infors?: PropsProjectSurveySupportInforModel[] = []
    @observable survey_expected_date?: string;
    @observable note?: string;
    @observable status?: PROJECT_SURVEY_STATUS;

    @observable created_at?: string; // Ngày lập phiếu
    @observable created_by_name?: string; // Người lập phiếu
    @observable created_by_id?: number;


    constructor() {
        makeObservable(this)
    }
}

export class SurveyPlanModel extends CreateSurveyPlanModel {
    @observable id?: number;
    @observable project?: ProjectRealEstateModel; // DỰ án\

    constructor() {
        super();
        makeObservable(this);
    }
}

export class CreateProjectSurveyResultModel {
    @observable code?: string;
    @observable project_id?: number;
    @observable property_id?: number;
    @observable type?: PROJECT_SURVEY_RESULT_TYPE = PROJECT_SURVEY_RESULT_TYPE.IN_PLAN; //1. Trong kế hoạch, 2. Ngoài kế hoạch
    @observable survey_plan_id?: number;
    @observable survey_date?: string;
    @observable survey_expected_date?: string;
    @observable status?: PROJECT_SURVEY_STATUS = PROJECT_SURVEY_STATUS.PROCESSING; // 6. Đang khảo sát
    @observable note?: string;
    @observable reason?: string;
    @observable survey_performer_infors?: PropsProjectSurveyPerformerInforModel[] = [];
    @observable survey_support_infors?: PropsProjectSurveySupportInforModel[] = []
    @observable wishes_purpose?: number[] = []; //Mục tiêu nhà đầu tư
    @observable rental_purpose?: number[] = []; //Hình thức thuê
    @observable is_draft?: PROJECT_SURVEY_RESULT_DRAFT = PROJECT_SURVEY_RESULT_DRAFT.DRAFT;

    constructor() {
        makeObservable(this)
    }
}

export class ProjectSurveyResultModel extends CreateProjectSurveyResultModel {
    @observable category_ids?: number[] = [];
    @observable services?: ServiceSurveyResultModel[] = []; // DỊch vụ
    @observable restrictions?: ServiceSurveyResultModel[] = [];//GIới hạn
    @observable utilities?: ServiceSurveyResultModel[] = [];//Tiện ích
    @observable furnitures?: any; // Nội thất có thể bỏ
    @observable map?: MapModel = new MapModel();
    @observable detail: CompanyDetailSurveyResultModel = new CompanyDetailSurveyResultModel();
    @observable has_multiple_zone?: HAS_MULTIPLE_ZONE = HAS_MULTIPLE_ZONE.SINGLE;
    @observable structure: ProjectSurveyResultStructureModel[] = [new ProjectSurveyResultStructureModel()];

    @observable id?: number;
    @observable project?: ProjectRealEstateModel; // DỰ án
    @observable created_by_id?: string;
    @observable created_by_name?: string;
    @observable created_at?: string;
    @observable lastest_update_at?: string;
    @observable deleted_at?: string;

    constructor() {
        super();
        makeObservable(this)
    }

    @action
    setFloorCount(count: number) {
        // Đồng bộ số lượng đối tượng trong floor_infor với floor_number
        if (this.structure.length < count) {
            while (this.structure.length < count) {
                this.structure.push(new ProjectSurveyResultStructureModel());
            }
        } else if (this.structure.length > count) {
            this.structure.splice(count); // Giữ lại số lượng tương ứng với floor_number
        }
    }
}

export class ServiceSurveyResultModel {
    @observable id?: number;
    @observable category_id?: number;
    @observable name?: string;
    @observable icon_name?: string;
    @observable quantity?: number;
    @observable is_favorite?: boolean = false;
    @observable fee?: number;
    @observable unit_name?: string;
    @observable unit_id?: number;
    constructor() {
        makeObservable(this)
    }
}

export class MapModel {
    @observable address?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable lng?: string; // Kinh độ
    @observable lat?: string; // Vĩ độ
    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailSurveyResultModel {
    @observable investors: PropCompanyModel[] = []; // Chủ đầu tư
    @observable distribution_units: PropCompanyModel[] = []; // Đơn vị phân phối
    @observable development_units: PropCompanyModel[] = []; // Đơn vị phát triển
    @observable financial_supports: PropCompanyModel[] = []; // Đơn vị bảo trợ tài chính
    @observable contractors: PropCompanyModel[] = []; // Nhà thầu thi công  . Hiện tại Interface trên Postman đang là contractors
    @observable supervision_consultings: PropCompanyModel[] = []; // Đơn vị tư vấn giám sát
    @observable planning_consultings: PropCompanyModel[] = []; // Tư vấn quy hoạch
    @observable construction_designs: PropCompanyModel[] = []; // Thiết kế công trình
    @observable landscape_designs: PropCompanyModel[] = []; //Thiết kế cảnh quan
    @observable distribution_managements: PropCompanyModel[] = []; // Quản lý phân phối
    @observable building_managements: PropCompanyModel[] = []; // Đơn vị quản lý dự án

    constructor() {
        makeObservable(this)
    }

}

export class ProjectSurveyResultStructureModel {
    @observable prop_item_type?: number; // Id loại tài sản (Example: 1. Tầng, 2. Phòng, 3. TMDV)
    @observable id?: number;
    @observable name?: string; // Tên loại tài sản
    @observable metadata: StructureMetadataModel = new StructureMetadataModel(); // Dữ liệu cụ thể của loại tài sản
    @observable items: ProjectSurveyResultStructureModel[] = []; // Danh sách các tài sản con

    constructor() {
        makeObservable(this)
    }
}

export class StructureMetadataModel {
    //Đối với tầng
    @observable code?: string;
    @observable area?: string;
    @observable area_unit?: string;
    @observable purpose_usages?: PurposeUsagesModel[] = [];
    @observable room_total?: number;

    // Đối với phòng
    @observable room_type_id?: number;
    @observable room_type_name?: string;
    @observable room_class_id?: number;
    @observable room_class_name?: string;
    @observable price?: number;
    @observable currency?: string;
    @observable image_ids?: number[];
    @observable cover_image_id?: number;
    @observable bedroom_count?: number;
    @observable bathroom_count?: number;
    @observable has_furniture?: number;
    @observable furnitures?: FurnituresModel[] = [];

    constructor() {
        makeObservable(this)
    }
}

export class PurposeUsagesModel {
    @observable id?: number;
    @observable name?: string;
    @observable percentage?: string;

    constructor() {
        makeObservable(this)
    }
}

export class FurnituresModel {
    @observable id?: number;
    @observable icon_name?: string;
    @observable name?: string;

    constructor() {
        makeObservable(this)
    }
}

export class ProjectSurveyModel extends CreateSurveyPlanModel {
    @observable id?: number;
    @observable project?: ProjectRealEstateModel; // DỰ án\
    @observable lastest_update_at?: string;
    @observable deleted_at?: string

    constructor() {
        super();
        makeObservable(this)
    }
}

export class PropDefinitionFloorModel {
    @observable id?: number;
    @observable name?: string;
    @observable created_by_id?: number;
    @observable created_by_name?: string;
    constructor() {
        makeObservable(this)
    }
}

//BBBB
export class ProjectRealEstateModel {
    @observable id?: number;
    @observable code?: string;
    @observable images: ImagesProjectRealEstateModel[] = [
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
        { id: undefined, image_link: undefined, id_mapping: undefined },
    ];
    @observable image_ids: number[] = [];
    @observable name?: string;
    @observable category_ids?: number[] = [];
    @observable address?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable rental_purpose?: number[] = []; //Mục đích thuê | 1: cho thuê sỉ, 2: cho thuê lẻ, 3: rao bán
    @observable investors: PropCompanyModel[] = []; // Chủ đầu tư
    @observable development_units: PropCompanyModel[] = []; // Đơn vị phát triển
    @observable description?: string;
    @observable status?: PROJECT_REAL_ESTATE_STATUS; //Trạng thái?
    @observable err_name?: string;

    //Chi tiết dự án
    @observable project_managers: IUser[] = []; //Phụ trách dự án
    @observable project_clues: ProjectCluesModel[] = []; //Đầu mối dự án

    @observable financial_supports: PropCompanyModel[] = []; // Đơn vị bảo trợ tài chính
    @observable contractors: PropCompanyModel[] = []; // Nhà thầu thi công
    @observable supervision_consulting_units: PropCompanyModel[] = []; // Đơn vị tư vấn giám sát
    @observable planning_consultings: PropCompanyModel[] = []; // Tư vấn quy hoạch
    @observable construction_designs: PropCompanyModel[] = []; // Thiết kế công trình
    @observable landscape_designs: PropCompanyModel[] = []; //Thiết kế cảnh quan
    @observable distribution_managements: PropCompanyModel[] = []; // Quản lý phân phối
    @observable building_managements: PropCompanyModel[] = []; // Đơn vị quản lý dự án
    @observable property_project: PropCompanyModel[] = []; // Tài sản thuộc công ty
    @observable distribution_units: PropCompanyModel[] = []; // Đơn vị phân phối

    //step 2
    @observable purpose_wishes: number[] = []//Mong muốn chủ đầu tư
    @observable note_wishes?: string; //Ghi chú mong muốn
    @observable survey_plan: IProjectSurveyPlan = new IProjectSurveyPlan(); //Kế hoạch khảo sát


    @observable created_at?: string;
    @observable updated_at?: string;
    @observable created_by?: {
        id?: number;
        fullname?: string;
    }
    constructor() {
        makeObservable(this)
    }
}


export class CreateProjectRealEstateModel {
    @observable category_ids?: number[] = [];
    @observable name?: string;
    @observable description?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable address?: string;
    @observable image_ids: number[] = [];
    @observable rental_purpose: number[] = []; //Mục đích thuê | 1: cho thuê sỉ, 2: cho thuê lẻ, 3: rao bán
    @observable investors?: number[] = []; // Chủ đầu tư
    @observable development_units?: number[] = []; // Đơn vị phát triển
    @observable status?: PROJECT_REAL_ESTATE_STATUS; //Trạng thái?
    constructor() {
        makeObservable(this);
    }
}

export class CreateProjectDetailRealEstateModel extends CreateProjectRealEstateModel {
    @observable project_managers: number[] = [];
    @observable project_clues: ProjectCluesModel[] = [];
    @observable purpose_wishes: number[] = [];
    @observable note_wishes?: string;
    @observable survey_plan?: IProjectSurveyPlan = new IProjectSurveyPlan();
    @observable financial_supports: number[] = []; // Đơn vị bảo trợ tài chính
    @observable contractors: number[] = []; // Nhà thầu thi công
    @observable supervision_consulting_units: number[] = []; // Đơn vị tư vấn giám sát
    @observable planning_consultings: number[] = []; // Tư vấn quy hoạch
    @observable construction_designs: number[] = []; // Thiết kế công trình
    @observable landscape_designs: number[] = []; //Thiết kế cảnh quan
    @observable distribution_managements: number[] = []; // Quản lý phân phối
    @observable building_managements: number[] = []; // Đơn vị quản lý dự án
    @observable property_id?: number; // Tài sản thuộc công ty
    @observable distribution_units: number[] = []; // Đơn vị phân phối
}

export interface ICompanyProject {
    id?: number;
    name?: string;
    type?: TYPE_PROJECT;
}


export enum TYPE_PROJECT {
    CONTACT = 1,
    COMPANY = 2,
}


export enum PROJECT_SURVEY_TYPE {
    ALL = 0,
    DEADLINE_OVERDUE = 1, // Sắp đến lịch và quá hạn
    SURVEY_RESULTS = 2, //'Kết quả khảo sát
    PROJECT_SURVEYING = 3,// Các dự án đang khảo sát
    CANCELED = 4, // Các dự án bị hủy lịch khảo sát
}

export enum RENTAL_PURPOSE_PROJECT {
    WHOLESALE_RENTAL = 1, //Cho thuê sỉ
    RETAIL_RENTAL = 2, //Cho thuê lẻ
    FOR_SALE = 3 //Rao bán
}

export class IProjectSurveyPlan {
    @observable code?: string; //Ngày dự kiến
    @observable survey_expected_date?: string; //Ngày dự kiến
    @observable survey_performer_infors?: PropsProjectSurveyPerformerInforModel[] = []
    @observable survey_support_infors?: PropsProjectSurveySupportInforModel[] = []
    @observable address?: string;
    @observable survey_note?: string;
    @observable province?: string;
    @observable district?: string;
    @observable ward?: string;
    @observable province_gso_id?: string;
    @observable district_gso_id?: string;
    @observable ward_gso_id?: string;

    constructor() {
        makeObservable(this)
    }
}

// Định nghĩa Interface cho phần thêm tầng 3/11

export class PropsFloorsModel {
    id?: number;
    project_id?: number;
    property_id?: number;
    name?: string;
    prop_definition_floor_id?: number;
    code?: string;
    area?: string;
    usage_purposes?: {
        id: number;
        type?: number;
        name: string;
        percentage: string;
    }[] = [];
}

//Loại phòng
export class PropRoomTypesModel {
    id?: number;
    name?: string;
    code?: string;
    create_by_id?: number;
}


// Hạng phòng
export class PropRoomClasses {
    id?: number;
    name?: string;
    code?: string;
    created_by_id?: number;
}

// Tầng định nghĩa sẵn
export class PropDefinitionFloor {
    id?: number;
    name?: string;
    created_by_id?: number;
}

export class PropCompanyModel {
    @observable id?: number;
    @observable name?: string;
    @observable short_name?: string;
    @observable tax_code?: string;
    @observable address?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string
    @observable is_active?: number;
    @observable phone_number?: string;
    @observable email?: string;
    @observable fax?: string;
    @observable position?: string;
    @observable representative?: string;

    @observable error_name?: string;
    @observable error_tax_code?: string;
    @observable error_short_name?: string;
    constructor() {
        makeObservable(this)
    }
}

export class ProjectCluesModel {
    @observable lead_id?: number;
    @observable customer_id?: number;
    @observable fullname?: string;
    @observable phone_number?: string;
    @observable job_address?: string;
    @observable department?: string;
    @observable project_role_type?: PROJECT_COMPANY_SPONSOR_TYPE = PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR;

    constructor() {
        makeObservable(this)
    }
}
export class PropProjectCategoriesModel {
    @observable id?: number;
    @observable parent_id?: number;
    @observable name?: string;
    @observable description?: string;
    @observable is_active?: number; // 1. Active, 0. Deactive
    @observable is_active_label?: string;
    @observable created_at?: string;
    @observable updated_at?: string;
    @observable icon_name?: string;

    constructor() {
        makeObservable(this)
    }
}

export class PropsProjectSurveyPerformerInforModel {
    @observable user_id?: number;
    @observable fullname?: string;
    @observable phone_number?: string;

    constructor() {
        makeObservable(this)
    }
}

export class PropsProjectSurveySupportInforModel {
    @observable lead_id?: number;
    @observable customer_id?: number;
    @observable fullname?: string;
    @observable phone_number?: string;

    constructor() {
        makeObservable(this)
    }
}

export class PropsFloorModel {
    @observable id?: number;
    @observable name?: string;
    @observable code?: string;
    @observable area?: string;
    @observable purpose_usages?: PurposeUsagesModel[] = [];

    constructor() {
        makeObservable(this);
    }

}

export class PropsRoomModel {
    @observable id?: string;
    @observable floor_id?: number;
    @observable floor_name?: string;
    @observable floor_code?: string;
    @observable room_id?: number;
    @observable room_type_name?: string;
    @observable room_type_id?: number;
    @observable room_category_name?: string;
    @observable room_category_id?: number;
    @observable room_total?: number;
    @observable rooms: PropsRoomUniqueModel[] = [];

    constructor() {
        makeObservable(this)
    }

    @action
    setRoomUnique(count: number) {
        // Đồng bộ số lượng đối tượng trong floor_infor với floor_number
        if (this.rooms.length < count) {
            let i = 1;
            while (this.rooms.length < count) {
                this.rooms.push({
                    id: `${this.floor_code}${this.room_category_name}${this.room_type_name}${i++}`,
                    parent_id: this.id,
                    room_name: "",
                    room_area: "",
                    room_price: "",
                    image_ids: []
                });
            }
        } else if (this.rooms.length > count) {
            this.rooms.splice(count); // Giữ lại số lượng tương ứng với floor_number
        }
    }
}

export class PropsRoomUniqueModel {
    @observable id?: string; // Định danh duy nhất cho phòng
    @observable parent_id?: string;
    @observable room_name?: string; // Tên phòng
    @observable room_area?: string; //Diện tích phòng
    @observable room_price?: string;
    @observable image_ids?: PropImageModel[] = []

    constructor() {
        makeObservable(this)
    }
}

export class PropImageModel {
    @observable id?: number;
    @observable is_cover: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export class PropsRoomSettingModel {
    @observable room_type?: string;
    @observable room_type_id?: number;
    @observable room_category?: string;
    @observable room_category_id?: number;
    @observable bedroom_count?: number;
    @observable bathroom_count?: number;
    @observable room_area?: string;
    @observable room_price?: string;

    @observable has_furniture?: boolean; // có trang bị nội thất hay không
    @observable furnitures?: FurnituresModel[] = []; // nội thất
    // @observable furnitures?: FurnituresModel[] = []; // nội thất

    constructor() {
        makeObservable(this)
    }
}

export class PropsFloorMapModel {
    @observable floor_infor: PropsFloorModel[] = [];
    @observable room_infor: PropsRoomModel[] = [];
    @observable room_setting: PropsRoomSettingModel[] = [];

    constructor() {
        makeObservable(this)
    }
}
