import { CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
interface IProps {
    customer?: CustomerModel;
}
export const InterestCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const updateContact = async () => {
        const res = await CustomerAPI.updateCustomer(customer!.id!, customer);
        if (res.Status) {
        }
    }

    return <div className="flex flex-col space-y-2 p-3">
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] text-right text-gray-900">{t("interest_label")}:</span>
            <input
                value={customer?.hobbies}
                placeholder={t("enter_interest")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.hobbies = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] text-right text-gray-900">{t("areas_of_concern")}:</span>
            <input
                value={customer?.interested_subjects}
                placeholder={t("enter_areas_of_concern")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.interested_subjects = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
        <div className="flex flex-row space-x-2 items-center w-full">
            <span className="w-[150px] text-right text-gray-900">{t("info_family")}:</span>
            <input
                value={customer?.family_notes}
                placeholder={t("enter_info_family")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.family_notes = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
    </div>
})