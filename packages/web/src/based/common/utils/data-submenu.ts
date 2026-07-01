
export const dataSubMenu: any[] = [
  {
    route: "my_tasks",
    parent: 'task',
    icon: 'task-outline',
  },
  // {
  //     route: "appointment",
  //     parent: 'task',
  //     icon: 'customer-outline',
  // },
  {
    route: "all_tasks",
    parent: 'task',
    icon: 'task-outline',
  },
  //sale
  {
    route: "contacts",
    parent: 'sale',
    icon: 'contactstore-outline',
  },
  {
    route: "customer_list",
    parent: 'sale',
    icon: 'order-outline',

  },
  {
    route: "customer_group",
    parent: 'sale',
    icon: 'group-outline',
  },
  {
    route: "company",
    parent: 'sale',
    icon: 'company-outline',
    border: true,
  },
  {
    route: "contracts",
    parent: 'sale',
    icon: 'contract-outline'
  },
  {
    route: "expected_price",
    parent: 'sale',
    icon: 'pricing-outline'
  },
  {
    route: "approve_product_quote",
    parent: 'sale',
    icon: 'bill-outline',
    // icon: 'approved-outline'
  },
  {
    route: "orders",
    parent: 'sale',
    icon: 'order-outline',
  },
  {
    route: "approve_orders",
    parent: 'sale',
    icon: 'approved-outline',
  },
  {
    route: "sale_colect_money",
    parent: 'sale',
    icon: 'order-outline',
    border: true,
  },
  {
    route: "duplication_contacts",
    parent: 'sale',
    icon: 'filter-outline',
    border: true,
  },
  {
    route: "meetup",
    parent: 'sale',
    icon: 'facetoface'
  },
  {
    route: "approve_care_offline",
    parent: 'sale',
    icon: 'order-outline'
  },
  {
    route: "meetup_restaurant",
    parent: 'sale',
    icon: 'contactstore-outline'
  },
  {
    route: "meetup_calendar",
    parent: 'sale',
    icon: 'settings-outline',
    border: true,
  },
  {
    route: "allocate_kpi",
    parent: 'sale',
    icon: 'settings-outline',
  },
  {
    route: "revenue_plan",
    parent: 'sale',
    icon: 'task-outline',
  },
  {
    route: "level_kpi_revenue",
    parent: 'sale',
    icon: 'level-outline',
  },
  {
    route: "option_kpi",
    parent: 'sale',
    icon: 'KPI-outline',
  },
  {
    route: "follow_kpi",
    parent: 'sale',
    icon: 'search-outline',
  },
  {
    route: "group_sales",
    parent: 'sale',
    icon: 'group-outline',
  },


  //warehouse
  {
    route: "products_in_warehouse",
    parent: 'warehouses',
    icon: 'storehouse-outline',
    // border: true,
  },
  {
    route: "order_processing",
    parent: 'warehouses',
    icon: 'bill-outline'
  },
  // {
  //     route: "check_product",
  //     parent: 'warehouses',
  //     icon: 'bill-outline',
  //     border: true,
  // },
  {
    route: "check",
    parent: 'warehouses',
    icon: 'checkinventory-outline'
  },
  {
    route: "export",
    parent: 'warehouses',
    icon: 'export-outline'
  },
  {
    route: "import",
    parent: 'warehouses',
    icon: 'import-outline',
    border: true,
  },
  {
    route: "transfer",
    parent: 'warehouses',
    icon: 'iventoryrotation-outline'
  },
  {
    route: "create_order",
    parent: 'warehouses',
    icon: 'order-outline',
  },
  {
    route: "packing_repuirements",
    parent: 'warehouses',
    icon: 'packingrequest-outline',
  },
  {
    route: "packing",
    parent: 'warehouses',
    icon: 'product-outline',
  },
  {
    route: "package_lists",
    parent: 'warehouses',
    icon: 'task-outline',
    border: true,
  },
  // {
  //     route: "wholesale_market",
  //     parent: 'warehouses',
  //     icon: 'market-outline'
  // },
  {
    route: "manager_location",
    parent: 'warehouses',
    icon: 'iventorylocation-outline'
  },
  // {
  //     route: "guarantee",
  //     parent: 'warehouses',
  //     icon: 'order-outline'
  // },
  {
    route: "manage_vendor",
    parent: 'warehouses',
    icon: 'order-outline'
  },
  {
    route: "production_company",
    parent: 'warehouses',
    icon: 'order-outline'
  },
  {
    route: "manager_packaging",
    parent: 'warehouses',
    icon: 'order-outline',
  },
  {
    route: "approve_packing_request",
    parent: 'warehouses',
    icon: 'approved-outline',
  },
  {
    route: "approve_request_transfer",
    parent: 'warehouses',
    icon: 'approved-outline'
  },
  {
    route: "tag_rfid",
    parent: 'warehouses',
    icon: 'rfidcard-outline',
  },

  //vận chuyển
  {
    route: "shipping_overview",
    parent: 'shipping',
    icon: 'more-outline',
  },
  {
    route: "shipping_process_status",
    parent: 'shipping',
    icon: 'contract-outline',
  },
  {
    route: "shipping_quotes",
    parent: 'shipping',
    icon: 'transportcost-outline',
  },
  {
    route: "shipping_assign",
    parent: 'shipping',
    icon: 'customer-outline'
  },
  {
    route: "shipping_rollback",
    parent: 'shipping',
    icon: 'share-outline'
  },
  {
    route: "setup_shipping_fee",
    parent: 'shipping',
    icon: 'pricing-outline',
  },
  {
    route: "shipping_control",
    parent: 'shipping',
    icon: 'order-outline'
  },
  {
    route: "shipping_list",
    parent: 'shipping',
    icon: 'settings-outline',
  },
  {
    route: "shipping_partner",
    parent: 'shipping',
    icon: 'delivery-outline',
  },
  {
    route: "get_shipping_quote_automation",
    parent: 'shipping',
    icon: 'call-outline',
  },

  //report
  // {
  //     route: "revenue_report",
  //     parent: 'report',
  //     icon: 'contract-outline'
  // },
  {
    route: "sale_report",
    parent: 'report',
    icon: 'bill-outline'
  },
  {
    route: "import_report",
    parent: 'report',
    icon: 'import-outline'
  },
  {
    route: "inventory_report",
    parent: 'report',
    icon: 'storehouse-outline'
  },
  {
    route: "chat_report",
    parent: 'report',
    icon: 'sms-outline'
  },
  {
    route: "contact_care_report",
    parent: 'report',
    icon: 'takecare-outline'
  },
  {
    route: "contact_import_report",
    parent: 'report',
    icon: 'barchart-outline'
  },
  {
    route: "calling_report",
    parent: 'report',
    icon: 'call-outline'
  },
  {
    route: "report_kpi_sale",
    parent: 'report',
    icon: 'KPI-outline',
  },
  {
    route: "conversition_rate",
    parent: 'report',
    icon: 'percentage-outline'
  },
  {
    route: "table_exchange_status",
    parent: 'report',
    icon: 'percentage-outline'
  },


  //employee
  {
    route: "staffs",
    parent: 'employee',
    icon: 'contactstore-outline'
  },
  {
    route: "role_management",
    parent: 'employee',
    icon: 'role-outline'
  },
  {
    route: "management_sale_people",
    parent: 'employee',
    icon: 'takecare-outline'
  },
  //product
  {
    route: "product_list",
    parent: 'product',
    icon: 'product-outline'
  },
  {
    route: "setting_price",
    parent: 'product',
    icon: 'order-outline'
  },
  {
    route: "print_barcode_product",
    parent: 'product',
    icon: 'order-outline'
  },

  {
    route: "product_category",
    parent: 'product',
    icon: 'tag-outline'
  },
  {
    route: "manage_units",
    parent: 'product',
    icon: 'market-outline'
  },
  {
    route: "manage_gaurantee",
    parent: 'product',
    icon: 'order-outline'
  },
  {
    route: "manage_tax",
    parent: 'product',
    icon: 'order-outline'
  },
  {
    route: "manage_vendor",
    parent: 'product',
    icon: 'order-outline'
  },

  //order
  {
    route: "order_processing",
    parent: 'order',
    icon: 'order-outline'

  },
  {
    route: "automatic_process_order",
    parent: 'order',
    icon: 'order-outline'

  },

  //advance
  {
    route: "general_setting",
    parent: 'advance',
    icon: 'settings-outline',
  },
  // {
  //     route: "notification_template",
  //     parent: 'advance',
  //     icon: 'settings-outline',
  // },
  // {
  //     route: "notification_setting",
  //     parent: 'advance',
  //     icon: 'settings-outline',
  // },
  // {
  //     route: "address_pos",
  //     parent: 'advance',
  //     icon: 'location-outline'
  // },
  {
    route: "shipping_status_exchange",
    parent: 'advance',
    icon: 'delivery-outline',
  },
  {
    route: "geography",
    parent: 'advance',
    icon: 'location-outline',
  },
  {
    route: "geography_code_convertsion",
    parent: 'advance',
    icon: 'location-outline',
  },
  {
    route: "switchboard",
    parent: 'advance',
    icon: 'call-outline'
  },
  {
    route: "promotion",
    parent: 'advance',
    icon: 'sale-outline'
  },
  {
    route: "setting_contact_level_status",
    parent: 'advance',
    icon: 'settings-outline'
  },
  {
    route: "contract_template",
    parent: 'advance',
    icon: 'contract-outline',
  },

  //chat
  {
    route: "chat_all",
    parent: 'chat',
    icon: 'contactstore-outline'
  },
  {
    route: "posts",
    parent: 'chat',
    icon: 'order-outline'
  },
  {
    route: "chat_private",
    parent: 'chat',
    icon: 'mesage'
  },

  // {
  //     route: "facebook",
  //     parent: 'chat',
  //     icon: 'facebook-outline'
  // },
  // {
  //     route: "facebook_page",
  //     parent: 'chat',
  //     icon: 'facebook-outline'
  // },
  // {
  //     route: "zalo",
  //     parent: 'chat',
  //     icon: 'zalo-outline'
  // },
  // {
  //     route: "zalo_oa",
  //     parent: 'chat',
  //     icon: 'zalo-outline'
  // },
  {
    route: "manager_tag",
    parent: 'chat',
    icon: 'tag-outline'
  },
  {
    route: "setting",
    parent: 'chat',
    icon: 'settings-outline'
  },
  {
    route: "profile_oa",
    parent: 'chat',
    icon: 'profile-outline'
  },
  {
    route: "message_template_oa",
    parent: 'chat',
    icon: 'rep-outline'
  },
  {
    route: "friend_queue",
    parent: 'chat',
    icon: 'clock-outline'
  },
  {
    route: "management_friend",
    parent: 'chat',
    icon: 'task-outline'
  },
  {
    route: "message_template",
    parent: 'chat',
    icon: 'billexport-outline'
  },
  //profile
  {
    route: "information",
    parent: 'profile',
    icon: 'profile-outline'
  },
  // {
  //     route: "my_role",
  //     parent: 'profile',
  //     icon: 'order-outline'
  // },

  //multi-cart
  {
    route: "multicart",
    parent: 'cart',
    icon: 'multicart-outline'
  },

  //kế toán
  {
    route: "accountant_bills",
    parent: 'accountant',
    icon: 'order-outline'
  },
  {
    route: "expenditure_bills",
    parent: 'accountant',
    icon: 'order-outline'
  },
  {
    route: "transfer_withdrawal_money",
    parent: 'accountant',
    icon: 'cashflow-outline'
  },
  {
    route: "advance_refund",
    parent: 'accountant',
    icon: 'advancemoney-outline'
  },
  {
    route: "category_bill",
    parent: 'accountant',
    icon: 'import-outline'
  },
  {
    route: "list_account",
    parent: 'accountant',
    icon: 'tag-outline'
  },
  {
    route: "account_type",
    parent: 'accountant',
    icon: 'tag-outline'
  },
  {
    route: "payment_method",
    parent: 'accountant',
    icon: 'order-outline'
  },
  {
    route: "approve_advance_request",
    parent: 'accountant',
    icon: 'paymenapprove-outline'
  },
  {
    route: "approve_payment_request",
    parent: 'accountant',
    icon: 'paymenapprove-outline'
  },
  {
    route: "payment_order",
    parent: 'accountant',
    icon: 'paymenapprove-outline'
  },
  {
    route: "refund_deposit",
    parent: 'accountant',
    icon: 'deposit-outline'
  },
  {
    route: "tracking",
    parent: 'camera',
    icon: 'cameraAI-outline'
  },
  {
    route: "project",
    parent: "project_real_estate",
    icon: "building-outline"
  },
  {
    route: "approval_project",
    parent: "project_real_estate",
    icon: "approved-outline"
  },
  {
    route: "properties",
    parent: "project_real_estate",
    icon: "pricing-outline"
  },
  {
    route: "project_survey",
    parent: "project_real_estate",
    icon: "estateplanning-outline"
  },
  {
    route: "mining_proposal",
    parent: "project_real_estate",
    icon: "survey-outline"
  },
  {
    route: "approve_mining",
    parent: "project_real_estate",
    icon: "approved-outline"
  },
  {
    route: "market",
    parent: "project_real_estate",
    icon: "market-outline"
  },
  {
    route: "dashboard_agent",
    parent: "distribution",
    icon: "diamond-outline"
  },
  {
    route: "agency",
    parent: "distribution",
    icon: "reseller-outline"
  },
  {
    route: "account_agency",
    parent: "distribution",
    icon: "bankaccount-outline"
  },
  {
    route: "policy",
    parent: "distribution",
    icon: "task-outline"
  }, 
]
