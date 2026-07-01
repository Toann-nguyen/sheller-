import { IsNotEmpty, IsNumberString, IsString, IsUrl, MaxLength, MinLength } from 'class-validator';
import { makeObservable, observable } from 'mobx';
import { IS_SHIPPING_PARTNER } from '../../../models';

export class ValidateNewProfileObject {
    @IsNumberString({ no_symbols: false }, { message: "error_is_number" })
    @IsNotEmpty({ message: 'err_id_card' })
    OA_id_card?: string

    @IsString()
    @IsUrl({ protocols: ['http', 'https', 'ftp'], require_host: true }, { message: "error_domain_name" })
    @IsNotEmpty({ message: 'err_link' })
    link_OA?: string

    @IsString()
    @IsNotEmpty({ message: "err_catalog" })
    catalog?: string

    @IsString()
    @IsNotEmpty({ message: 'err_name' })
    fullName?: string

    @IsNumberString()
    @MinLength(8, { message: "error_is_validate_phone_number" })
    @MaxLength(13, { message: "error_is_validate_phone_number" })
    @IsNotEmpty({ message: 'err_phone_number' })
    phone_number?: string


    @IsString()
    @IsNotEmpty({ message: 'error_date_of_birth' })
    date_of_birth?: string

}

export enum DOCUMENT_FILE_KEY {
    BUSINESS_CERTIFICATE = "business_certificate",
    ID_CART_BACK = "id_cart_back",
    ID_CART_FONT = "id_cart_font",
}

export class FileDetail {
    @observable fileId?: number
    @observable name: string = ""
    @observable filePath?: string
    @observable type?: string
    @observable lastModified?: number

    constructor() {
        makeObservable(this)
    }
}

export class ProfileOaDocument {
    @observable business_certificate?: FileDetail = undefined;
    @observable card_id_font?: FileDetail = undefined;
    @observable card_id_back?: FileDetail = undefined;
    @observable err_business_certificate?: string = undefined;
    @observable err_card_id_font?: string = undefined;
    @observable err_card_id_back?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}


export class DataProfileOaModel {
    @observable id?: number = undefined;
    @observable OA_id_card: string = ""
    @observable link_OA: string = ""
    @observable catalog: string = ""
    @observable fullName: string = ""
    @observable phone_number: string = ""
    @observable date_of_birth: string = ""
    @observable is_shipping_partner?: IS_SHIPPING_PARTNER = IS_SHIPPING_PARTNER.YES

    constructor() {
        makeObservable(this)
    }
}