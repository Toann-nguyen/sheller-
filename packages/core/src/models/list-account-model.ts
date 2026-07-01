import { AccountTypeModel } from "./account-type-model";
import { BanksModel } from "./banks-model";
import { PaymentMethodModel } from "./payment-method-model";

export enum STATUS_LIST_ACCOUNT {
  LOCK = 0,
  ACTIVE = 1,
  ALL = 2
}

export enum ACCOUNT_TYPE {
  PERSONAL = 1,
  COMPANY = 2
}
export class TypeAccountList {
  id?: number
  text!: string
}
export class PaymentMethodAccounts {
  id?: number
  text!: string
  code?: string
}
export class ListAccountModel {
  id?: number;
  number?: string;
  is_active?: STATUS_LIST_ACCOUNT;
  description?: string;
  created_at?: string;
  banks?: BanksModel
  owner?: string
  account_type?: AccountTypeModel
  payment_methods?: PaymentMethodModel[]
  payment_method_name?: string
  is_default?: number
  bank_name?: any;
  bank_bin?: string;
  amount?: number;
  bank_logo?: string;
}

