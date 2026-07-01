import { InventoryReportContext, InventoryReportProvider } from "core-modules"
import { observer } from "mobx-react"
import { FilterToolbarInventoryReport } from "../containers/inventory-report/filter-inventory-report"
import { HeaderInventory } from "../containers/inventory-report/header"
import { TableInventory } from "../containers/inventory-report/table-inventory"

export const InventoryReportScreen = observer(() => {
    return (
        <InventoryReportProvider >
            <div className="flex flex-col w-full h-full ">
                <HeaderInventory context={InventoryReportContext} />
                <FilterToolbarInventoryReport context={InventoryReportContext} />
                <div className="h-full flex flex-row relative" style={{ minWidth: 0 }}>
                    <div className="overflow-y-auto absolute top-0 w-full h-full flex flex-row">
                        <TableInventory />
                    </div>
                </div>
            </div>
        </InventoryReportProvider>
    )
})