import { TypeAddressMeetup } from "core-model";
import { useCreateAddressMeetup } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TypeAddress = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data } = useCreateAddressMeetup();
    const dataAddress = [
        {
            type: TypeAddressMeetup.HOME,
            title: t("home")
        },
        {
            type: TypeAddressMeetup.OFFICE,
            title: t("office")
        },
        {
            type: TypeAddressMeetup.COFFEE_RESTAURANT,
            title: t("coffee_restaurant")
        },
        {
            type: TypeAddressMeetup.OTHER,
            title: t("other")
        }
    ]

    return <div className=" space-y-3">
        <span className="text-black">{t("type_address")}</span>
        <div className="flex flex-row gap-2">
            {dataAddress.map((item, index) => {
                return <button key={index}
                    onClick={() => data.type = item.type}
                    className={`border rounded px-2 py-1 ${data.type === item.type ? "text-blue-400 border-blue-400" : "text-gray-700"}`}>
                    <span>{item.title}</span>
                </button>
            })}
        </div>
    </div>
})