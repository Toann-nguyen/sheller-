import { TYPE_CONTACT_SELECT } from "core-model";
import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { DetailContactModal } from "src/modules/sale/containers/modal-detail-contact/modal-detail-contact";
import { IconBase } from "web-components";

export const BuyerSelectRelationShip = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    const modalRef = useRef<any>(null);

    return <div>
        {data?.buyer_for_other ?
            <div className="flex flex-row justify-between">
                <div className="flex flex-col space-y-1">
                    <span className="text-gray-900 font-medium">{data?.buyer_for_other?.name}</span>
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase icon="call-outline" size={16} />
                        <span className="text-gray-700">{data?.buyer_for_other?.phone_number}</span>
                    </div>
                    <div className="flex flex-row space-x-1 items-start">
                        <IconBase icon="location-outline" size={16} />
                        <div className="flex flex-col -mt-1">
                            <span className="text-gray-700">{data?.buyer_for_other?.address}</span>
                            {data?.buyer_for_other?.address &&
                                <span className="text-gray-700">{data?.buyer_for_other?.ward}, {data?.buyer_for_other?.district}, {data?.buyer_for_other?.province}</span>
                            }
                        </div>
                    </div>
                </div>
                <div>
                    <button
                        onClick={() => modalRef.current.open()}
                        className="text-blue-600">
                        <span>{t("update")}</span>
                    </button>
                </div>
            </div>
            :
            <div className="flex flex-col justify-start items-start">
                <div
                    onClick={() => modalRef.current.open()}
                    className="cursor-pointer flex flex-row rounded border-dashed border space-x-2 px-8 py-5 text-gray-500 border-gray-500 hover:text-blue-600 hover:border-blue-600">
                    <IconBase icon="addcontact-outline" size={20} color="currentColor" />
                    <span>{t('select_relationship')}</span>
                </div>
            </div>
        }
        <DetailContactModal
            ref={modalRef}
            type={[TYPE_CONTACT_SELECT.RELATIONSHIP]}
            onSelected={(value) => {
                data!.buyer_for_other = value;
                modalRef.current.close()
            }}
        />
    </div>


})