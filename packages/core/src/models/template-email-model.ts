import { makeAutoObservable, observable } from "mobx"

export class TemplateEmailModel {
    id?: string | number
    name?: string
    used_for_entity!: USING_TYPE
    template_subject?: string
    template_text?: string;
    created_at?: string
    created_by_name?: string
    lastest_update_at?: string
    template_code?: string

}

export enum USING_TYPE {
    CONTACT = 3,
    CUSTOMER = 1,
    AGENCY = 2
}

export class DataTemplateEmailModel {
    @observable name?: string = undefined;
    @observable code?: string = undefined;
    @observable title?: string = undefined;
    @observable content?: string = undefined;
    @observable using?: USING_TYPE = USING_TYPE.CONTACT;
    @observable template_text?: string = undefined
    @observable errTemplateText?: string = ''
    @observable errName?: string = ''
    @observable err_name?: boolean = false;
    @observable err_code?: boolean = false;
    @observable err_title?: boolean = false;
    constructor() {
        makeAutoObservable(this)
    }
}

export interface DataVarieableMappingType {
    key_name: string
    description: string
    sample_value: string
}
