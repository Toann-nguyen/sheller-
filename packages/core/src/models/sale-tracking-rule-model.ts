export  interface SalesTrackingRules {
    id: number;
    code: string;
    value: {
      "sales.tracking-rules.lead_duplication": {
        duplication_rules: {
          appear_times: {
            value: number;
          };
          different_products: number;
        };
        update_imported_at: number;
      };
      "sales.tracking-rules.no_tracker_rules": {
        tracker_for_importing: {
          use_tracker: number;
          tracker_id: number;
        };
        default_level_id_import: number;
        default_date_import: string; // e.g., 'creation_date'
        tracking_mode: string;       // e.g., 'only_lead_customer'
      };
      "sales.tracking-rules.has_tracker_rules": {
        tracker_id: number;
        tracker_name: string;
        default_level_import_type: string; // e.g., 'default'
        default_level_id_import: number;
      }[];
    };
  }
  

export enum SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT {
    CREATION_DATE = "creation_date",
    IMPORT_DATE = "import_date"
}

export enum SALE_TRACKING_RULE_TRACKING_MODE {
    ONLY_LEAD_CUSTOEMR = "only_lead_customer"
}

export enum CONTRACT_DUPLICATE_UPDATE_OPTION {
    YES = 1,
    NO = 0
}

export enum SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT {
    DEFAULT = "default",
    IMPORT_VALUE = "input_value"
}

export enum SALE_TRACKING_RULE_APPLY_OPTION {
    USE_DEFAULT_SYSTEM_LEVEL_SET = 1,
    UNUSE = 0
}