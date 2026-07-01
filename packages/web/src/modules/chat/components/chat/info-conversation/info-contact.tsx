import { TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { DetailContactModal } from "src/modules/sale/containers/modal-detail-contact/modal-detail-contact";
import { IconBase } from "web-components";
import { InforEmailContactCustomer } from "./infor-email-contact-customer";
import { InforPhoneContactCustomer } from "./infor-phone-contact-customer";
interface IProps {
}
export const InfoContact = observer(({ }: IProps) => {
    const [t] = useTranslation("chat");
    const [t2, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });

    const [isMore, setMore] = useState<boolean>(false);
    const { data } = useManagerChatContext();
    const { detail, activeIndex, onUpdateContact } = useContactDetailContext();
    const [typeUpdateContact, setTypeUpdateContact] = useState<TYPE_CONTACT_SELECT>();
    const modalRef = useRef<any>(null);

    return (
        <div className="flex flex-col overflow-y-auto w-full h-full">
            <div className="w-full flex flex-row px-1 py-2 text-gray-700">
                <div className="w-full">
                    <InforPhoneContactCustomer />
                    <InforEmailContactCustomer />

                    <div className='flex flex-row items-center space-x-2 px-2 py-1.5 hover:bg-gray-50 rounded-sm'>
                        <div className="flex flex-none items-center gap-1">
                            <IconBase icon='location-outline' size={16} />
                            <span className='text-lmd'>{t('address')}:</span>
                        </div>
                        {detail?.default_address ?
                            <span className='font-normal text-black'>{detail?.default_address.address}, {detail?.default_address.ward}, {detail?.default_address.district}, {detail?.default_address.province}</span>
                            :
                            <span className="text-red-300">{t2('no_address')}</span>
                        }
                    </div>
                </div>
            </div>
            <div className="px-3">
                <button className="text-blue-400"
                    onClick={() => {
                        modalRef.current.open()
                    }}>
                    {t2('full_infor')}
                </button>
            </div>
            <DetailContactModal
                type={typeUpdateContact ? [typeUpdateContact] : undefined}
                ref={modalRef}
            />
        </div>
    );
})
