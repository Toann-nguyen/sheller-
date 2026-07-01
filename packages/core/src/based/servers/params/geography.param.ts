import { makeObservable, observable } from "mobx";
import { ADD_GEOGRAPHY_OPTION, AdministrativeUnit } from "../../../models";

export class GeographyData {
    @observable addOption?: ADD_GEOGRAPHY_OPTION = ADD_GEOGRAPHY_OPTION.NATION
    @observable nation: AdministrativeUnit = new AdministrativeUnit()
    @observable province_selected: AdministrativeUnit = new AdministrativeUnit()
    @observable district_selected: AdministrativeUnit = new AdministrativeUnit()
    @observable provinces_added_lists?: AdministrativeUnit[] = []
    @observable current_system_provinces: AdministrativeUnit[] = []
    @observable districts_added_lists?: AdministrativeUnit[] = []
    @observable current_system_district?: AdministrativeUnit[] = []
    @observable ward_added_lists?: AdministrativeUnit[] = []
    @observable current_system_ward?: AdministrativeUnit[] = []

    constructor() {
        makeObservable(this)
    }

    resetToDefault() {
        this.addOption = ADD_GEOGRAPHY_OPTION.NATION;
        this.nation = new AdministrativeUnit();
        this.province_selected = new AdministrativeUnit();
        this.district_selected = new AdministrativeUnit();
        this.provinces_added_lists = [];
        this.current_system_provinces = [];
        this.districts_added_lists = [];
        this.current_system_district = [];
        this.ward_added_lists = [];
        this.current_system_ward = [];
    }
}