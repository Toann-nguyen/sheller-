export const ContactSchema = {
    name: 'Contact',
    primaryKey: 'id',
    properties: {
        id: 'int',
        email: 'string?',
        email2: 'string?',
        email3: 'string?',
        email4: 'string?',
        email5: 'string?',
        firstname: 'string?',
        gender: 'int?',
        phone_number: "string?",
        phone_number2: "string?",
        phone_number3: "string?",
        phone_number4: "string?",
        phone_number5: "string?",
        dob: "string?",
        age_group: 'string?',
        address: "string?",
        province: "string?",
        product_name: "string?",
        state: 'int?',
        language: 'int?',
        company: "string?",
        note: "string?",
        level: { type: 'object', objectType: 'LevelContact' },
        callback_at: "string?",
        imported_at: "string?",
        latest_care_at: "string?",
        order_qty: 'int?',
        created_at: "string?",
        assign_at: "string?",
        latest_level_update_at: "string?",
        userInsert: "string?"
    },
};


export const LevelContactSchema = {
    name: 'LevelContact',
    properties: {
        id: 'int?',
        name: 'string?',
        short_name: "string?",
        latest_update_at: 'string?',
    },
};
