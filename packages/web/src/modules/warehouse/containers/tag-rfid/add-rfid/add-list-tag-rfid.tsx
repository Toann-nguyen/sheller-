import { useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AddListTagRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <span className="w-[40%] px-3">Tag ID ({data.dataTags.length})</span>
            <span className="w-[10%] px-3 text-right">Count</span>
            <span className="w-[15%] px-3">RSSI</span>
            <span className="w-[15%] px-3">Factory</span>
            <span className="w-[15%] px-3">Chip</span>
            <span className="w-[15%] px-3">{t("status")}</span>
        </div>
        <div className="h-[300px] overflow-y-auto">
            {data?.dataTags?.map((item, index) =>
                <div key={index} className="w-full h-9 items-center flex flex-row">
                    <span className="w-[40%] px-3">{item.tag_id}</span>
                    <span className="w-[10%] px-3 text-right">{item.count}</span>
                    <span className="w-[15%] px-3">{item.rssi}</span>
                    <span className="w-[15%] px-3"></span>
                    <span className="w-[15%] px-3"></span>
                    <span className="w-[15%] px-3"></span>
                </div>
            )}
            {data.dataTags.length === 0 && <div className="w-full h-full items-center justify-center flex flex-row">
                <span className="w-full px-3 text-center">{t("no_data_tags")}</span>
            </div>
            }
        </div>
    </div>
});