import { makeObservable, observable } from "mobx";

export class ImagesCompanyModel {
    // @observable image?: File = undefined;
    @observable image_link?: string = undefined;
    @observable id?: number = undefined;
    @observable id_mapping?: string = undefined;
    
    constructor() {
        makeObservable(this)
    }
}