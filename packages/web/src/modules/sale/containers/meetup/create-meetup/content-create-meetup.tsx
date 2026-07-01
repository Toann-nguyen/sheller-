import classNames from "classnames";
import { useCreateMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { InformationCreateMeetup } from "./information-create-meetup";
import { MeetupSelectAddress } from "./meet-up-select-address";
import { SelectContactCustomer } from "./select-contact-customer";
import { SelectedAddressContactOrCustomer } from "./selected-address";

export const ContentCreateMeetup = observer(() => {
    const { t } = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext();
    const [isVisible, setVisible] = useState(false);
    const refSelect = useRef<any>()
    return <div className='p-3 flex flex-col w-full h-full space-y-6'>
        <div className="flex flex-row w-full space-x-4">
            <SelectContactCustomer />
            <InformationCreateMeetup />
        </div>
        <div className="space-y-1">
            <span className="text-llg font-medium">{t("purpose")}:</span>
            <textarea className="w-full h-[80px] p-3 border focus:outline-none border-gray-200 rounded"
                placeholder={t("enter_purpose")!}
                onChange={(e) => { data!.purpose = e.target.value }}
                value={data!.purpose}
            />
        </div>
        <div className="mt-3 space-y-2">
            <div className=" flex flex-row justify-between items-center">
                <span className="font-medium text-llg text-gray-900">{t("address")}</span>
                {data?.address_meetup ?
                    <button
                        onClick={() => {
                            data!.address_meetup = undefined;
                            refSelect.current?.openList();
                        }}
                        className={classNames(" text-blue-400")} >{t("select_more")}</button>
                    :
                    <ButtonBase label={t("add_address")!} template='ActionBlueOutline' size='xs'
                        onClick={() => setVisible(true)}
                    />
                }
            </div>
            {data?.address_meetup && <SelectedAddressContactOrCustomer />}
            {!data?.address_meetup &&
                <div className={classNames("h-[120px] w-full border-dashed border border-red-300 rounded flex flex-col items-center justify-center")}>
                    <span className=" text-red-300">{t("address_not_set")}</span>
                </div>}
        </div>
        {!data?.address_meetup &&
            <MeetupSelectAddress
                ref={refSelect}
                customer_id={data?.customer?.id!}
                lead_id={data?.contact?.id!}
                isVisible={isVisible}
                setVisible={setVisible}
            />
        }
    </div>
})