import { useTranslation } from "react-i18next";

interface IProps {
}
export const RFIDListTitle = ({ }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
    return <div className="flex flex-row h-9 flex-none text-gray-700 font-medium bg-gray-50">
        <div className="w-[40%] h-full px-3 flex flex-row items-center">
            <span>Tag ID</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>RSSI</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>FACTORY</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>CHIP</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>{t("status")}</span>
        </div>
    </div>
}