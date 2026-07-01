export const CustomerSchema = {
    name: 'Customer',
    primaryKey: 'id',
    properties: {
        id: "int?",
        name: "string?",
        email: "string?",
        email2: "string?",
        email3: "string?",

        phone_number: "string?",
        phone_number2: "string?",
        phone_number3: "string?",

        gender: "int?",
        dob: "string?",
        age_group: "string?",
        address: "string?",

        type: "int?",
        avatar: "string?",

        province: "string?",
        source: "string?",
        interested_products: "string?",
        product_name: "string?",
        state: "string?",
        language: "string?",

        company_name: "string?",
        business_code: "string?",
        company_address: "string?",
        company_phone_number: "string?",
        company_email: "string?",

        accountant_name: "string?",
        accountant_phone_number: "string?",
        accountant_email: "string?",
        business_areas: "string?",
        remarkable_product: "string?",
        headquarter_address: "string?",

        area: "string?",
        area_type: "string?",

        position: "string?",
        note: "string?",
        callback_at: "string?",
        imported_at: "string?",
        latest_care_at: "string?",
        order_qty: "string?",
        created_at: "string?",
        assign_at: "string?",
        latest_level_update_at: "string?",
        company: { type: 'object', objectType: 'CompanyCustomer' },
        userInsert: "string?",
    },
};


export const CompanyCustomerSchema = {
    name: 'CompanyCustomer',
    properties: {
        company_name: "string?",
        business_code: "string?",
        company_address: "string?",
        company_phone_number: "string?",
        company_email: "string?",

        accountant_name: "string?",
        accountant_phone_number: "string?",
        accountant_email: "string?",
        business_areas: "string?",
        remarkable_product: "string?",
        headquarter_address: "string?",

    },
};
