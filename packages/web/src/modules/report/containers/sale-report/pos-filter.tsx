import { useSaleReportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectPos } from "web-container";

export const FilterPostSaleReport = observer(() => {
    const { t, } = useTranslation("sale-report");
    const { data, onRefresh } = useSaleReportContext()


    return (
        <div className="flex w-full flex-none h-[52px] justify-between items-center p-3 border-b border-gray-100">
            <div className="space-x-1 flex font-medium">
                <DropdownSelectPos
                    onSelect={pos => {
                        data.pos_id = pos.id;
                        onRefresh();
                    }}
                    posId={data.pos_id}
                    clear={() => {
                        data.pos_id = undefined;
                        onRefresh();
                    }}
                />
            </div>
        </div>
    )
})