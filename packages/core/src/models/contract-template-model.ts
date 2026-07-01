
export enum CONTRACT_TEMPLATE_TYPE {
    ALL = 0, // Tất cả    
    BUY = 1, // mua
    SELL = 2, // bán
    RULE = 3, // nguyên tắc,
    OTHER = 4, // khác
    ADDENDUM = 5, // Phụ lục hợp đồng
}

export class ContractTemplateModel {
    id?: number
    created_at?: string
    created_by_id?: number
    created_by_name?: string
    contract_template_category_id?: CONTRACT_TEMPLATE_TYPE
    name?: string
    description?: string
    is_active?: number
    type?: CONTRACT_TEMPLATE_TYPE
    template_text?: string
}