import { IsNotEmpty, IsString } from 'class-validator';
import { makeObservable, observable } from 'mobx';
import { SETTING_MESSAGE_TEMPLATE_PURPOSE, SETTING_TEMPLATE_TYPE } from '../../../models';

export class ValidateNewMessageTemplateOaObject {
    @IsString()
    @IsNotEmpty({ message: 'err_message_content_name' })
    messageContentName?: string

    @IsString()
    @IsNotEmpty({ message: 'err_message_content_title' })
    messageContentTile?: string

    @IsString()
    @IsNotEmpty({ message: "err_message_content" })
    messageContent?: string

    @IsString()
    @IsNotEmpty({ message: 'err_id_oa' })
    oa_app_id?: string

}


export class DataMessageTemplateOaModel {
    @observable id?: number = undefined
    @observable oa_id?: string = ""
    @observable oa_app_id?: string = ""
    @observable messageContentName?: string = ""
    @observable messageContentTile?: string = ""
    @observable messageContent?: string = ""
    @observable templateType?: SETTING_TEMPLATE_TYPE = SETTING_TEMPLATE_TYPE.TABLE_TYPE
    @observable templatePurpose?: SETTING_MESSAGE_TEMPLATE_PURPOSE = SETTING_MESSAGE_TEMPLATE_PURPOSE.CONFIRM

    constructor() {
        makeObservable(this)
    }
}