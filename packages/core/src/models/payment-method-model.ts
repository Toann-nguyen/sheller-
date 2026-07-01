import { ListAccountModel } from "./list-account-model";

export enum STATUS_PAYMENT_METHOD {
  LOCK = 0,
  ACTIVE = 1,
  ALL = 2
}

export class PaymentMethodModel {
  id?: number;
  name?: string;
  is_active?: STATUS_PAYMENT_METHOD;
  money_accounts?: ListAccountModel[] = [];
  description?: string;
  created_at?: string;
  isSelected?: boolean;
  text?: string
}
