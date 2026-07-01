import { ContactModel } from "core-model";

export const BagMultiSchema = {
    name: 'BagMulti',
    primaryKey: 'id',
    properties: {
        id: 'string',
        lead_id: 'int?',
        name: 'string?',
        active: 'bool?',
        insertDate: 'double?',
        userInsert: "string?",
        is_pos: 'bool?',
        contact: { type: 'object', objectType: 'Contact' },
        customer_id: 'int?',
    },
};

export class BagMultiSchemaModel {
    id?: string;
    lead_id?: number;
    name?: string;
    active?: boolean;
    insertDate?: number;
    userInsert?: string;
    is_pos?: boolean;
    contact?: ContactModel;
    customer_id?: number;
}