import { useAllocationRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AllocationListProductRFIDStep3 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()
    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <div className="w-[40%] px-3">
                <span>Tag ID</span>
                {String(data.product?.quantity) && data.product?.quantity !== undefined && data.product?.quantity > 0 &&
                    <span>{data.product.quantity}</span>
                }

            </div>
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
                        <span>OK</span>
                    </div>
                </div>
            )}
        </div>
    </div>
});