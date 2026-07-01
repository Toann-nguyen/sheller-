export interface IBroadCastMessage {
    entity_id?: number;
    trigger: boolean;
    action: CRUDAction
}

export type CRUDAction = 'create' | 'update' | 'delete' | string; 
