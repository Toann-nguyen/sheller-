import { makeObservable, observable } from "mobx";
import { ADD_GEOGRAPHY_OPTION, AdministrativeUnit, ConvertAdministrativeForEachShipingVendor, CoreAdministrativeUnitModel, ShippingPartnerModel } from "../../../models";

export class ShippingPartnerWithAdministativeUnit extends ShippingPartnerModel {
    @observable gso_id?: string = ""
    @observable name_extension?: string[] = []
    constructor() {
        super()
        makeObservable(this)
    }
}

export class GeographyConvertObject extends AdministrativeUnit {
    @observable ship_vendors?: ConvertAdministrativeForEachShipingVendor[] = undefined
    @observable itemVendorUpdate?: ConvertAdministrativeForEachShipingVendor = new ConvertAdministrativeForEachShipingVendor()
    constructor() {
        super()
        makeObservable(this)
    }
}
export class AdministrativeUnitExtension extends CoreAdministrativeUnitModel {
    @observable shipping_vendor_gso_id?: number | string = ""
    @observable ship_vendor_administrative_name?: string = ""
    @observable name_extension?: string = ""
    @observable action?: "add" | "skip" = "add"
    constructor() {
        super()
        makeObservable(this)
    }
}

export class GeographyCodeOcnvertionData {
    @observable nationSelect?: GeographyConvertObject = new GeographyConvertObject()
    @observable dataActiveView?: GeographyConvertObject[] = undefined
    @observable dataAdminstrativeUnitSelect?: AdministrativeUnitExtension[] = []
    @observable dataCoreAdministrative: Map<string | number | undefined, AdministrativeUnitExtension> = new Map()
    @observable dataImportFromExcell: AdministrativeUnitExtension[] = []
    @observable dataImportError: AdministrativeUnitExtension[] = []
    @observable dataImportErrorOriginal: Map<string | number | undefined, AdministrativeUnitExtension> = new Map()
    @observable file?: File
    @observable addOption?: ADD_GEOGRAPHY_OPTION = ADD_GEOGRAPHY_OPTION.PROVINCE
    @observable shipping_partner: ShippingPartnerModel[] = []
    @observable shipping_partner_selected: ShippingPartnerWithAdministativeUnit[] = []
    @observable viewActveType?: "nation" | "province" | "district" | "ward" | "emty" = undefined

    constructor() {
        makeObservable(this)
    }

    get dataImportExcellPerpage(): (AdministrativeUnitExtension | undefined)[] {
        let dataTempt: (AdministrativeUnitExtension | undefined)[] = [];
        if (this.dataAdminstrativeUnitSelect && this.dataAdminstrativeUnitSelect.length > 0) {
            dataTempt = this.dataAdminstrativeUnitSelect.map(item => this.dataImportFromExcell.find(el => el.gso_id == item.gso_id))
        }
        return dataTempt
    }
}