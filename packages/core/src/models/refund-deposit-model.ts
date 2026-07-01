export class RefunđepositModel {
    id?: number
    actually_maturity_at?: string; // Date or null
    actually_refund_at?: string; // Date or null
    amount?: string; // Represents the monetary amount
    buyer_name?: string;
    cancellation_date?: string; // Date or null
    code?: string;
    contract_id?: string; // Identifier or null
    income_plan_id?: string; // Identifier or null
    is_confirmed?: number; // 0 là chưa đặt cọc, 1 là đã đặt cọc
    is_refunded?: number; // 0 là chưa hoàn tiền, 1 là đã hoàn tiền
    maturity_at?: string; // Date in string format
    order_id?: number; // Numeric identifier
    refund_at?: string; // Date in string format
    value_total?: string; // Represents the total monetary value
    status?: string
}

export enum DepositStatus {
    DUE_SOON_RECEIPT = 'due_soon_receipt', // cái này fontend định nghĩa
    DUE_SOON_EXPENSE = 'due_soon_expense', // cái này fontend định nghĩa
    ALL = "", // cái này fontend định nghĩa
    NOT_DEPOSIT = 'not_deposit',
    DEPOSIT = 'deposit',
    REFUNDED = 'refunded',
    CANCELLED = 'cancelled',
}

export enum DepositObjectType {
    CONTACT = 1,
    CUSTOMER = 2,
    ENTERPRISE = 3,
}

export enum DepositFilterStatus {
    ONTIME = 1,
    OVERDUE = 2,
}

export enum DepositCategories {
    ORDER = 1,
    CONTRACT = 2
} 