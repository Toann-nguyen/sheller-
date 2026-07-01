import { Spin } from "antd";
import classNames from "classnames";
import { dataRFIDStatus } from "core-model";
import { useAllocationRFIDContext } from "core-modules";
import { ActionCheckRFIDType } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AllocationListTagRFIDScanCheck = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();
    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <span className="w-[40%] px-3">Tag ID ({data.dataTags.length})</span>
            <span className="w-[10%] px-3 text-right">Count</span>
            <span className="w-[15%] px-3">RSSI</span>
            <span className="w-[15%] px-3"></span>
            <span className="w-[15%] px-3"></span>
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
                    <div className="w-[15%] px-3">
                        {data.checkProcess &&
                            <div className="flex flex-row items-center space-x-2">
                                <Spin size="small" />
                                <span className="text-blue-600">{t("checking")}</span>
                            </div>
                        }
                        {!data.checkProcess && item.status && data.actionCheck === ActionCheckRFIDType.CHECKED &&
                            <span className={classNames({
                                "text-green-500": item.status === 1,
                                "text-orange-400": item.status === 2,
                                "text-purple-500": item.status === 3,
                            })}>
                                {item.status === 1 ?
                                    "OK"
                                    :
                                    t(dataRFIDStatus.find(x => x.id === item.status)?.name || "")
                                }
                            </span>
                        }
                        {data.actionCheck === ActionCheckRFIDType.CHECKED && !data.checkProcess && !item.status &&
                            <span className="text-orange-400">{t("no_import")}</span>
                        }
                    </div>
                </div>
            )}
            {data.dataTags.length === 0 && <div className="w-full h-full items-center justify-center flex flex-row">
                <span className="w-full px-3 text-center">{t("no_data_tags")}</span>
            </div>
            }
        </div>
    </div>
});