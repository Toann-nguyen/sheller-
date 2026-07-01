export class FistNumberType {
    id?: number
    value?: string
  
  }
export class IAccountInSwitchboard {
    id?: number
    username?: string
    password?: string
    branch_number?: string
    is_active?: number
    employees?: string
}

export interface ISwitchboardCreate {
    id?: number;
    accounts?: IAccountInSwitchboard[]
    vendor?: string;
    server?: string;
    port?: string;
    token?: string;
    fist_number?: FistNumberType[]
}