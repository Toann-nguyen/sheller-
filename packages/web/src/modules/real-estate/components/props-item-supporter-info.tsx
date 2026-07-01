import classNames from "classnames";
import { getColorFromId } from "core-common";
import { PropsProjectSurveySupportInforModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { IconBase } from "web-components";

interface IProps {
    item: PropsProjectSurveySupportInforModel;
    index: number;
    onRemove: (id?: number) => void;
}

export const PropsItemSupporterInformation = observer(({ item, index, onRemove }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

    return (
        <div key={index} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
            <div className="flex items-center gap-2">
                <div style={{ background: getColorFromId(item?.customer_id || item?.lead_id || Number(v4())) }}
                    className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                >
                    {item?.fullname?.charAt(0)?.toUpperCase()}
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                        <span className="font-medium">{item?.fullname}</span>
                        <span className="border-r border-gray-200"></span>
                        <span className="text-gray-500">{item?.phone_number || t('no_information_phone_number')}</span>
                    </div>
                    <div className="text-start text-gray-500 uppercase">
                        {t('no_information_company')}
                    </div>
                </div>
            </div>
            <button
                onClick={() => onRemove(item?.customer_id || item?.lead_id)}
                className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                <IconBase icon="delete-outline" size={16} color={"currentColor"} />
            </button>
        </div>
    )
})
