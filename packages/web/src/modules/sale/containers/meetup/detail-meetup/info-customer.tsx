import { useMeetupDetail } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
}

export const InfoCustomer = observer(({ }: IProps) => {
    const [t] = useTranslation("meet-up", { keyPrefix: "detail" });
    const { data } = useMeetupDetail()

    return <div className="flex flex-col">
        <span>{t("info")} {t("contact")}</span>
        <div className="flex flex-col items-start w-1/3">
            <span className="font-medium text-gray-700">{data.name}</span>
            {data.phone && <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="call-outline" size={12} color={"currentColor"} />
                <span className="">{data.phone}</span>
            </div>}
            {data.mail && <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                <span className="">{data.mail}</span>
            </div>}

        </div>
    </div>
})