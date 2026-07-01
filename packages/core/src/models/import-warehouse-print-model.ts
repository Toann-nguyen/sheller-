import { makeObservable, observable } from "mobx";

export class ImportWarehousePrintModel {
    @observable logo: boolean = true;
    @observable barcode: boolean = true;

    @observable receiving_address: boolean = true;
    @observable receiving_phone: boolean = true;
    @observable receiving_fax: boolean = true;
    @observable receiving_representative: boolean = true;

    @observable delivering_address: boolean = true;
    @observable delivering_phone: boolean = true;
    @observable delivering_fax: boolean = true;
    @observable delivering_representative: boolean = true;

    @observable director_signature: boolean = true;
    @observable accountant_signature: boolean = true;

    @observable quantity_sufficient: boolean = true;
    @observable quantity_insufficient: boolean = true;

    @observable quality_good: boolean = true;
    @observable quality_bad: boolean = true;

    constructor() {
        makeObservable(this)
    }
}

