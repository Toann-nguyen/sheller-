export class ModalProcessOrderModel {
    id?: string | number
    warehouse_action: number[] = [];
    payment_action: number[] = [];
    shipping_action: number[] = [];
}