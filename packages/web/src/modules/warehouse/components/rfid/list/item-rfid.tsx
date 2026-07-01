import { RFIDModel, RFIDStatus } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
    item: RFIDModel;
}
export const ItemRFID = observer(({ item }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
    return <div className="flex flex-row h-9 w-full flex-none text-gray-700">
        <div className="w-[40%] h-full px-3 flex flex-row items-center">
            <span>{item.tag_id}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>{item.rssi}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span></span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>{item.hex_data}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center ">
            {item.status === RFIDStatus.STATUS_NEW && <span className="text-blue-400">{t('unused')}</span>}
            {item.status === RFIDStatus.STATUS_USING && <span className="text-orange-400">{t('using')}</span>}
            {item.status === RFIDStatus.STATUS_EXPORT_WAREHOUSES && <span className="text-purple-400">{t('exported')}</span>}
        </div>
    </div>
})