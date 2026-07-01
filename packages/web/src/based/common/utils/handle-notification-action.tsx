import { NOTIFICATION_KEY, NotificationModel } from "core-model";

export const handleNotification = (key: NOTIFICATION_KEY, item: NotificationModel) => {
    switch (key) {
        case NOTIFICATION_KEY.CONTACT_DETAIL:
            window.open("/sale/contacts/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.CUSTOMER_DETAIL:
            window.open("/sale/customers/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.ORDER_DETAIL:
            window.open("/sale/orders/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.CONTACT_CHECK_DUPLICATE:
        case NOTIFICATION_KEY.CUSTOMER_CHECK_DUPLICATE:
            window.open("/sale/duplication_contacts", "_blank");
            break;
        case NOTIFICATION_KEY.CONTACT_LIST:
            window.open("/sale/contacts", "_blank");
            break;
        case NOTIFICATION_KEY.CUSTOMER_LIST:
            window.open("/sale/customers", "_blank");
            break;
        case NOTIFICATION_KEY.MEETUP_DETAIL:
            window.open("/sale/meetups/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.EXPORT_WAREHOUSE_DETAIL:
            window.open("/warehouses/export/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.IMPORT_WAREHOUSE_DETAIL:
            window.open("/warehouses/import/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.IMPORT_WAREHOUSE_DETAIL:
            window.open("/warehouses/import/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.INVENTORY_CHECK_DETAIL:
            window.open("/warehouses/check/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.PACKING_DETAIL:
            window.open("/warehouses/packing/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_BOOKING_ORDER_DETAIL:
            window.open("/warehouses/create_order/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_TRANSFER_DETAIL:
            window.open("/warehouses/transfer/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_REQUEST_PACKING_DETAIL:
            window.open("/warehouses/packing_repuirements/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_DETAIL:
            window.open("/advance/general_setting/warehouses_location", "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_APPROVE_PACKING_DETAIL:
            window.open("/warehouses/approve_packing_request/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.WAREHOUSE_APPROVE_TRANSFER_DETAIL:
            window.open("/warehouses/approve_request_transfer/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.PRODUCT_DETAIL:
            window.open("//product/product_list/" + item?.data_object?.id, "_blank");
            break;
        case NOTIFICATION_KEY.PRODUCT_LIST:
            window.open("/product/product_list/", "_blank");
            break;
        case NOTIFICATION_KEY.ORDER_DETAIL_IN_WAREHOUSE:
            window.open("/warehouses/order_processing/" + item?.data_object?.id, "_blank");
            break;

        default:
            console.log("Unknown notification key");
    }
}