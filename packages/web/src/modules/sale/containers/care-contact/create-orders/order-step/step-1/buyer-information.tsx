import { TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext, useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { DetailContactModal } from "src/modules/sale/containers/modal-detail-contact/modal-detail-contact";
import { IconBase } from "web-components";

export const BuyerInformation = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const { detail } = useContactDetailContext();

    useEffect(() => {
        if (detail) {
            data!.buyer = {
                id: detail.id,
                name: detail.fullname,
                phone: detail?.phone_default || detail?.phone_number,
                address: detail?.default_address,
            }
        }

    }, [detail])

    return <div className="w-5/12 flex flex-col p-3 space-y-2.5 border-r">
        <span className="text-gray-900 text-llg font-medium">{t("buyer")}</span>
        <div className="flex flex-col space-y-1">
            <span className="text-gray-900 font-medium">{data?.buyer?.name}</span>
            <InforPhoneContact />
            <InforAddress />
        </div>
    </div>
})

const InforPhoneContact = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const modalRef = useRef<any>(null);
    return <div className="flex flex-row space-x-1 items-center">
        <IconBase icon="call-outline" size={16} />
        {!data?.buyer?.phone &&
            <span className="text-red-300">{t("no_phone")}</span>
        }
        {data?.buyer?.phone &&
            <span className="text-gray-700">{data?.buyer?.phone}</span>
        }
        <button onClick={() => {
            modalRef.current.open()
        }}>
            <span className="text-blue-600">{t("update")}</span>
        </button>
        <DetailContactModal
            ref={modalRef}
            type={[TYPE_CONTACT_SELECT.PHONE]}
            onSelected={(value) => {
                data!.buyer!.phone = value;
                modalRef.current.close()
            }}
        />
    </div>
})

const InforAddress = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const modalRef = useRef<any>(null);
    return <div className="flex flex-row space-x-1 items-start">
        <IconBase icon="location-outline" size={16} />
        <div className="flex flex-col -mt-1">
            <div className="flex flex-row items-center space-x-1">
                {!data?.buyer?.address &&
                    <span className="text-red-300">{t("no_address")}</span>
                }
                {data?.buyer?.address &&
                    <span className="text-gray-700 line-clamp-1">{data?.buyer?.address?.address}</span>
                }
                <button onClick={() => {
                    modalRef.current.open()
                }}>
                    <span className="text-blue-600">{t("update")}</span>
                </button>
            </div>

            {data?.buyer?.address &&
                <span className="text-gray-700 line-clamp-1">{data?.buyer?.address?.ward}, {data?.buyer?.address?.district}, {data?.buyer?.address?.province}</span>
            }
        </div>
        <DetailContactModal
            ref={modalRef}
            type={[TYPE_CONTACT_SELECT.ADDRESS]}
            onSelected={(value) => {
                data!.buyer!.address = value;
                modalRef.current.close()
            }}
        />
    </div>
})

