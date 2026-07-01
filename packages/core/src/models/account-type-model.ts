export enum STATUS_ACCOUNT_TYPE {
    LOCK = 0,
    ACTIVE = 1,
    ALL = 2
  }
  
  export class AccountTypeModel {
    id?: number;
    name?: string;
    is_active?: STATUS_ACCOUNT_TYPE;
    description?: string;
    created_at?: string;
    text?: string
  }
  
  