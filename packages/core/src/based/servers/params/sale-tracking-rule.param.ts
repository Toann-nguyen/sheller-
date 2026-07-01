import { makeObservable, observable } from "mobx";
import { CONTRACT_DUPLICATE_UPDATE_OPTION, LeadLevelSetModel, LeadLevelStatus, SALE_TRACKING_RULE_APPLY_OPTION, SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT, SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT, SALE_TRACKING_RULE_TRACKING_MODE } from "../../../models";

export class ContactDuplicationTrackingRule {
    @observable appear_times_value: number = 1
    @observable appear_times_unit: string = "month"
    @observable different_products?: number = 1 // 1 or 0
    @observable is_greatter_one?: number = 1 // 1 or 0
    @observable update_imported_at?: number = CONTRACT_DUPLICATE_UPDATE_OPTION.YES
    constructor() {
        makeObservable(this)
    }
}

export class SaleTrackingRuleToSubjectWithNoTracking {
    @observable default_level_id_import?: number = undefined
    @observable tracker_id?: number = undefined
    @observable tracker?: LeadLevelSetModel = undefined
    @observable tracking_set_import_option: SALE_TRACKING_RULE_APPLY_OPTION = SALE_TRACKING_RULE_APPLY_OPTION.USE_DEFAULT_SYSTEM_LEVEL_SET
    @observable default_date_import: SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT = SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT.CREATION_DATE
    @observable tracking_mode: SALE_TRACKING_RULE_TRACKING_MODE = SALE_TRACKING_RULE_TRACKING_MODE.ONLY_LEAD_CUSTOEMR
    constructor() {
        makeObservable(this)
    }
}

export class SaleTrackignRuleToSubjectWithTracking {
    @observable tracker_name?: string = undefined
    @observable tracker_id?: number = undefined
    @observable levels?: LeadLevelStatus[] = []
    @observable default_level_id_import?: number = undefined
    @observable default_level_import_type: SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT = SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.DEFAULT

    constructor() {
        makeObservable(this)
    }
}

export class DataSaleTrackingRule {
    @observable duplicationRule: ContactDuplicationTrackingRule = new ContactDuplicationTrackingRule()
    @observable noTrackingRule: SaleTrackingRuleToSubjectWithNoTracking = new SaleTrackingRuleToSubjectWithNoTracking()
    @observable hasTrackingRule: SaleTrackignRuleToSubjectWithTracking[] = []
    @observable errorInputMonth: string = ""
    @observable errorSelectTracker: string = ""
    @observable errorsSelectLevel: string = ""
    @observable isLoading: boolean = false;

    constructor() {
        makeObservable(this);
    }
} 