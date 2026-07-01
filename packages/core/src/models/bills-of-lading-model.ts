export enum BILL_OF_LADING_TYPE {
    READY = 1,
    WAITING_PICK = 2,
    SHIPPING = 3,
    COMPLETE = 4,
    CANCEL = 5,
    ALL = 6,
}

export enum BILL_OF_LADING_STATUS {
    ANY = 1,
    NEW_BILL = 2,
    DRAFT_BILL = 3,
    CHECKING = 4,
    FINISH = 5,
    CANCEL = 6
}
