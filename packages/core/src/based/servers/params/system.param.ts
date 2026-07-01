export enum USE_FOR_ENTITY {
    CUSTOMER = 1,
    RESELLER = 2,
    CONTACT = 3,
}
export interface IParamEmailTemplate {
    used_for_entity: USE_FOR_ENTITY.CONTACT,
}
