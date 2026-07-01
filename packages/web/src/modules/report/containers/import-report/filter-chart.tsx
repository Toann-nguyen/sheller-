import { useImportReportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectWarehouse } from "web-container";

export const FilterImportChart = observer(() => {
    const { t, } = useTranslation("import-report");
    const { data, onRefresh } = useImportReportContext()

    const reFresher = () => {
        onRefresh()
    }

    return (
        <div className="flex w-full h-[52px] justify-between items-center p-3 border-b border-gray-100">
            <div className="space-x-2 flex-row items-center flex font-medium">
                <span className="text-md">{t("warehouse")}</span>
                <DropdownSelectWarehouse
                    onSelect={warehouse => {
                        data!.warehouseId = warehouse.id
                        reFresher()
                    }}
                    warehouseId={data.warehouseId}
                    clear={() => {
                        data.warehouseId = undefined
                        reFresher()
                    }}
                />
            </div>
        </div>
    )
})