import { IProductPriceConfig } from "core-server";

const BagSchema = {
    name: 'Bag',
    primaryKey: 'id',
    properties: {
        id: 'string',
        bagId: 'string?',
        product: 'string?',
        contactId: 'int?',
        config: { type: 'object', objectType: 'ConfigBag' },
        insertDate: 'double?',
        userInsert: "string?",
        is_pos: 'bool?',
        customerId: 'int?',
    },
};

const ConfigBagSchema = {
    name: 'ConfigBag',
    properties: {
        customer_group_id: 'int?',
        counting_unit_id: 'int?',
        qty: 'int?',
        price: 'double?',
        counting_unit_name: 'string?',
        discount: 'double?',
        taxes: { type: 'list', objectType: 'Tax', default: [], },
        configurable_attribute: 'int?[]',
        sku: 'string?',
    },
};
const TaxSchema = {
    name: 'Tax',
    properties: {
        id: 'int?',
        rate: 'double',
        name: 'string',
    },
};



class BagSchemaModel {
    id?: string;
    product: any;
    contactId?: number;
    config?: IProductPriceConfig;
    insertDate?: number;
    bagId?: string;
    userInsert?: string;
    is_pos?: boolean;
    customerId?: number;
}
class TaxModel {
    id?: number
    name!: string;
    rate!: number
}

export { BagSchema, BagSchemaModel, ConfigBagSchema, TaxModel, TaxSchema };

