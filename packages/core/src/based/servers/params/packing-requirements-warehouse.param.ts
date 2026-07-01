import { makeObservable, observable } from "mobx";
import moment from "moment";
import { CountingUnitQuantityModel, IUser, IWarehouseAddress } from "../../../models";
import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS, REASON_PACKING_REQUIREMENTS_TYPE } from "../../../models/warehouse-packing-requirements-model";
import { ICountingUnit, IProduct } from "./product.param";

export class RequestQuantity {
    @observable qty?: number = undefined;
    @observable counting_unit_id?: number;
    @observable counting_unit_name?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}
export class ProductPackingReqExtends extends IProduct {
    @observable id?: number = undefined;
    @observable idUpdate?: number;
    @observable selected?: boolean = false;
    @observable ingredient_products: ProductInPackingReq[] = [];
    @observable barcode?: string = undefined;
    @observable name?: string = undefined;
    @observable sku?: string = undefined;
    @observable product_id?: number;
    @observable image_ids?: number[] = [];
    @observable counting_units: ICountingUnit[] = [];
    @observable request_qty: RequestQuantity[] = []
    constructor() {
        super();
        makeObservable(this);
    }
}
export class ProductInPackingReq {
    product_image_ids?: number[] = []
    product_id?: number = undefined;
    product_name?: string = undefined;
    product_sku?: string = undefined;
    product_barcode?: string = undefined;
    selected?: boolean = undefined;
    counting_units: ICountingUnit[] = [];
    quantity: CountingUnitQuantityModel[] = [];
}


export class CreatePackingRequirementWarehouseModel {
    @observable id?: number;
    @observable reason_type?: REASON_PACKING_REQUIREMENTS_TYPE = undefined;
    @observable code?: string = '';
    @observable status: PACKING_REQUIREMENTS_WAREHOUSE_STATUS = PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT;
    @observable created_at: moment.Moment = moment();
    @observable isViewDetail: boolean = false;
    @observable isCreateOrUpdate: boolean = false;
    @observable created_by?: IUser = new IUser();
    @observable barcode_url?: string;
    @observable packing_due_date?: moment.Moment = moment();
    @observable attachments?: string;
    @observable notes?: string;
    @observable request_by?: IUser = new IUser();
    @observable err_req_by: string = ''
    @observable err_reason_type: string = '';
    @observable err_warehouse: string = ''
    @observable items: ProductPackingReqExtends[] = [];
    @observable warehouse?: IWarehouseAddress = undefined;


    constructor() {
        makeObservable(this);
    }
}