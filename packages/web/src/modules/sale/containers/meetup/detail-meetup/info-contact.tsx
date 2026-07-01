import { useMeetupDetail } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
}

export const InfoContact = observer(({ }: IProps) => {
    const [t] = useTranslation("meet-up", { keyPrefix: "detail" });
    const { data } = useMeetupDetail()

    return <div className="flex flex-col">
        <span className="font-medium text-llg text-gray-900">{t("info")} {t("contact")}</span>
        <div className="flex flex-col items-start w-1/3 text-gray-700">
            {data.object_phone &&
                <div className="flex flex-row items-center text-gray-700 space-x-1">
                    <IconBase icon="call-outline" size={12} color={"currentColor"} />
                    <span className="">{data.object_phone && data.object_phone}</span>
                </div>}
            {data.object_mail && <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                <span className="">{data.object_mail && data.object_mail}</span> </div>}

            {moment(data.object_created_at).isValid()
                && <div className="flex flex-row items-center text-gray-700 space-x-1">
                    <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                    <span className="">{t("device")}: {moment(data.object_created_at).format("DD/MM/YYYY")}</span>
                </div>}

            {data.object_company && <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="company-outline" size={12} color={"currentColor"} />
                <span className="">{data.object_company && data.object_company}</span>
            </div>}

            {data.object_address && <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="location-outline" size={12} color={"currentColor"} />
                <span className="">{data.object_address && data.object_address}</span>
            </div>}

        </div>
    </div>
})