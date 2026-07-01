import { makeObservable, observable } from "mobx";
import { PackageSelectToHandOver, PackageTransportModelExtend } from "./shipping-quotes.param";

export class DataListBillOfLadingImPortFromExcell {
    orderCode?: string
    packageCode?: string
    transportCode?: string
}

export class ShippingProcessData {
    @observable partnerIdArray: number[] = []
    @observable packageToHandOver: PackageSelectToHandOver[] = []
    @observable dataPackage: PackageTransportModelExtend[] = []
    @observable file?: File
    @observable dataHeader?: string[] = [];
    @observable dataFirstRow?: any[] = [];
    @observable dataImportFromExcel?: DataListBillOfLadingImPortFromExcell[] = []
    constructor() {
        makeObservable(this)
    }
}