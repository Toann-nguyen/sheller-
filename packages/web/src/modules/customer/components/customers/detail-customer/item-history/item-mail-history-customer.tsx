import HTMLReactParser from "html-react-parser";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    item?: any;
}

export const ItemMailHistoryCustomer = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });

    return (
        <div className="w-full px-3 py-2 border-b border-gray-100">
            <div className="flex flex-row space-x-2">
                <div className="w-36 flex flex-col items-center justify-center text-center">
                    <div className="pt-2 mb-1">
                        <span className="font-medium border rounded-full px-2 py-1.5">ST</span>
                    </div>
                    <span className="font-medium">{item.created_by_name}</span>
                </div>
                <div className="w-full">
                    <div className="w-full">
                        <IconBase icon="mail-outline" size={16} />
                        <span className="font-normal text-gray-500"> {t('email_sent')}: </span>
                        <span className="font-medium">{item.purpose} </span>
                        <span className="font-normal text-gray-500">{t('at_time')} </span>
                        <span className="font-medium">{item.created_at} </span>
                        <span className="font-normal text-gray-500">, {t('to_mail')} </span>
                        <span className="font-medium">{item.care_data.receiver_emails} </span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal">{t('email_template')}: {item.care_data.email_template.name}</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal">{t('email_subject')}: {item.care_data.email_subject}</span>
                    </div>
                    <div className="w-full flex flex-row space-x-1">
                        <span className="font-normal">{t('email_content')}: </span>  
                        {HTMLReactParser(item.care_data.email_content)}
                    </div>
                </div>
            </div>
        </div>
    );
})