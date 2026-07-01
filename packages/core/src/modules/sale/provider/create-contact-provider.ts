import { makeAutoObservable, observable } from "mobx";
import moment from "moment";
import { ValidateEmail } from "../../../based/common";
import { IProduct } from "../../../based/servers";
import { ContactModel, GENDER_TYPE, LANGAUGE_TYPE, WarehouseModel } from "../../../models";
import { ListProductProvider } from "../../product";
import { CreateContactUseCase, UpdateContactUseCase } from "../usecase";

interface PhoneObject {
    phone: string | undefined;
    err: string;
}
interface EmailObject {
    email: string | undefined;
    err: string;
}
export class CreateContactProvider {
    @observable id?: number = undefined;
    @observable fullname?: string = "";
    @observable errName?: string = "";
    @observable phones: PhoneObject[] = [{ phone: '', err: '' }];
    @observable emails: EmailObject[] = [{ email: '', err: '' }];
    @observable errPhoneOrEmail?: string = "";
    @observable company?: string = "";
    @observable position?: string = "";
    @observable address?: string = "";
    @observable gender?: GENDER_TYPE = undefined;
    @observable dob?: moment.Moment = undefined;
    @observable age_group?: string = "";
    @observable province?: string = "";
    @observable source: string[] | undefined = undefined;
    @observable ads_template?: string = "";
    @observable interested_products: string[] = [];
    @observable assignee_id?: string = "";
    @observable language?: LANGAUGE_TYPE = undefined;
    @observable owarehouse_id?: number = undefined;
    @observable owarehouse?: WarehouseModel;
    @observable errOwarehouse?: string = "";
    @observable note?: string = "";
    @observable products: IProduct[] = [];
    @observable errProduct?: string = "";
    @observable phone_number: string | undefined = undefined;
    @observable phone_number2: string | undefined = undefined;
    @observable phone_number3: string | undefined = undefined;
    @observable email: string | undefined = undefined;
    @observable email2: string | undefined = undefined;
    @observable email3: string | undefined = undefined;
    @observable acc_facebook_link: string | undefined = undefined;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    validate() {
        this.errName = undefined;
        this.errPhoneOrEmail = undefined;
        this.errProduct = undefined;

        let isCheck = true;
        if (!this.fullname) {
            this.errName = 'error_name_empty';
            isCheck = false;
        }


        let checkPhone = this.phones.filter(x => x.phone !== "" && x.phone !== null);
        let checkEmail = this.emails.filter(x => x.email !== "" && x.email !== null);
        if (checkPhone.length === 0 && checkEmail.length === 0) {
            this.errPhoneOrEmail = "error_require_phone_or_email";
            isCheck = false
        }


        this.phones.map(item => {
            item.err = '';
            if (item.phone && checkEmail.length === 0) {
                if (!item.phone) {
                    item.err = 'error_phone_empty';
                    isCheck = false;
                }
                if (item.phone && isNaN(Number(item.phone))) {
                    item.err = 'error_phone_not_correct';
                    isCheck = false;
                }
            }
        })

        this.emails.map(item => {
            item.err = '';
            if (item.email && checkPhone.length === 0) {
                if (!item.email) {
                    item.err = 'error_email_empty';
                    isCheck = false;
                }
                if (item.email && !ValidateEmail(item.email)) {
                    item.err = 'error_email_not_correct';
                    isCheck = false;
                }
            }
        })
        // if (!this.owarehouse) {
        //     this.errOwarehouse = "error_owarehouse";
        //     isCheck = false;
        // }
        return isCheck;
    }

    async initDataUpdate(contactUpdate: ContactModel) {
        this.fullname = contactUpdate.fullname;
        this.phones = [];
        if (contactUpdate.phone_number) {
            this.phones = [...this.phones, { phone: contactUpdate.phone_number, err: '' }]
        }
        if (contactUpdate.phone_number2) {
            this.phones = [...this.phones, { phone: contactUpdate.phone_number2, err: '' }]
        }
        if (contactUpdate.phone_number3) {
            this.phones = [...this.phones, { phone: contactUpdate.phone_number3, err: '' }]
        }
        this.emails = [];
        if (contactUpdate.email) {
            this.emails = [...this.emails, { email: contactUpdate.email, err: '' }]
        }
        if (contactUpdate.email2) {
            this.emails = [...this.emails, { email: contactUpdate.email2, err: '' }]
        }
        if (contactUpdate.email3) {
            this.emails = [...this.emails, { email: contactUpdate.email3, err: '' }]
        }
        this.id = contactUpdate.id;
        this.company = contactUpdate.company;
        this.position = contactUpdate.position;
        this.gender = contactUpdate.gender as any;
        console.log('contactUpdate.dob', contactUpdate.dob)
        if (contactUpdate.dob)
            this.dob = moment(contactUpdate.dob, "YYYY-MM-DD");
        this.address = contactUpdate.address;
        this.language = contactUpdate.language as any;
        this.source = contactUpdate.source;
        this.owarehouse = {
            id: null,
            name: "Tất cả các kho",
            parent_id: null,
            target_object: "lead",
            description: null
        } as any;
        this.owarehouse_id = undefined;
        this.acc_facebook_link = contactUpdate.acc_facebook_link;
        if (contactUpdate.interested_products) {
            let providerProduct = new ListProductProvider();
            providerProduct.setFilter({ sku: contactUpdate?.interested_products.join(',') })
            await providerProduct.refreshData();
            this.products = providerProduct.data;
        }
    }

    onUpdate = async () => {
        if (!this.validate()) return false;
        this.interested_products = this.products.map(x => x.sku!);
        this.phone_number = undefined;
        this.phone_number2 = undefined;
        this.phone_number3 = undefined;
        this.email = undefined;
        this.email2 = undefined;
        this.email3 = undefined;
        if (this.source && this.source.length === 0) this.source = undefined;

        this.phones.forEach((item, index) => {
            if (index === 0 && item.phone) {
                this.phone_number = item.phone!;
            }
            if (index === 1 && item.phone) {
                this.phone_number2 = item.phone!;
            }
            if (index === 2 && item.phone) {
                this.phone_number3 = item.phone!;
            }
        })
        this.emails.forEach((item, index) => {
            if (index === 0 && item.email) {
                this.email = item.email;
            }
            if (index === 1 && item.email) {
                this.email2 = item.email!;
            }
            if (index === 2 && item.email) {
                this.email3 = item.email!;
            }
        })
        if (this.dob)
            this.dob = moment(this.dob).format("YYYY-MM-DD") as any;
        const uc = new UpdateContactUseCase(this);
        return await uc.process()
    }


    onSubmit = async () => {
        if (!this.validate()) return false;
        this.interested_products = this.products.map(x => x.sku!);
        this.phone_number = undefined;
        this.phone_number2 = undefined;
        this.phone_number3 = undefined;
        this.email = undefined;
        this.email2 = undefined;
        this.email3 = undefined;
        if (this.source && this.source.length === 0) this.source = undefined;

        this.phones.forEach((item, index) => {
            if (index === 0 && item.phone) {
                this.phone_number = item.phone!;
            }
            if (index === 1 && item.phone) {
                this.phone_number2 = item.phone!;
            }
            if (index === 2 && item.phone) {
                this.phone_number3 = item.phone!;
            }
        })
        this.emails.forEach((item, index) => {
            if (index === 0 && item.email) {
                this.email = item.email;
            }
            if (index === 1 && item.email) {
                this.email2 = item.email!;
            }
            if (index === 2 && item.email) {
                this.email3 = item.email!;
            }
        })
        if (this.dob)
            this.dob = moment(this.dob).format("YYYY-MM-DD") as any;
        const uc = new CreateContactUseCase(this);
        return await uc.process()
    }

    onAddPhone = () => {
        let item = { phone: '', err: '' };
        this.phones = [...this.phones, item];
    };
    onAddEmail = () => {
        let item = { email: '', err: '' };
        this.emails = [...this.emails, item];
    };

    onRemoveItemPhone = (item) => {
        this.phones = this.phones.filter(x => x != item);
    }

    onRemoveItemEmail = (item) => {
        this.emails = this.emails.filter(x => x != item);
    }
    onAddProduct = (item) => {
        this.products = [...this.products, item];
    }
}
