import { ContactModel, CustomerModel } from "core-model";
import { observer } from "mobx-react";
import React from "react";
import { uiService } from "../../services/UIService";
import { EmailDetailContainer } from "../detail-contact/call-contact-detail/email-detail-container";
export class SelectSendEmailUC {
    constructor(private detail?: ContactModel | CustomerModel, private isCustomer?: boolean) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListTemplateEmail
                resolve={resolve}
                detail={this.detail}
                isCustomer={this.isCustomer}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
    detail?: ContactModel | CustomerModel;
    isCustomer?: boolean;
}
export const ListTemplateEmail = observer(({ resolve, detail, isCustomer }: IProps) => {
    return <EmailDetailContainer detail={detail}
        isCustomer={isCustomer}
        close={() => {
            resolve(undefined)
        }}
    />
})