import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from 'chart.js';
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE, useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { Bar } from 'react-chartjs-2';
import { useTranslation } from "react-i18next";
import { DropdownSelectWarehouse } from "web-container";
import { DropdownImportExportTimes } from "./dropdown-import-export-times";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const ChartWarehouseDashboard = observer(() => {
    const [t,] = useTranslation("dashboard");
    const { data } = useDashboardContext()

    const importSeriName = data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT ? t("import_time") : t("import_value")
    const exportSeriName = data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT ? t("export_time") : t("export_value")

    const chartData = {
        labels: data.dataImportExportQuantity.map(x => moment(x.date).format("DD/MM")),
        datasets: [
            {
                label: importSeriName,
                data: data.dataImportExportQuantity.map(x => x.import_qty),
                backgroundColor: "#C2DBFF",
                yAxisID: 'y',
                barPercentage: 0.6,
            },
            {
                label: exportSeriName,
                data: data.dataImportExportQuantity.map(x => x.export_qty),
                backgroundColor: "#FABDA5",
                yAxisID: 'y1',
                barPercentage: 0.6,
            }
        ]
    };

    const options: any = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        const valText = context.parsed.y;
                        const unit = data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT ? t("time") : CURRENCY_MONEY.VND;
                        return `${label} ${currencyFormat(Math.round(valText))} ${unit}`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: { display: false }
            },
            y: {
                type: 'linear' as const,
                display: true,
                position: 'left' as const,
            },
            y1: {
                type: 'linear' as const,
                display: true,
                position: 'right' as const,
                grid: {
                    drawOnChartArea: false,
                },
            },
        },
    };

    return (
        <div className="p-3 w-[39%] min-h-[410px] border rounded-md ">
            <div className='flex flex-col text space-y-4'>
                <span className="font-medium text-llg"> {t("warehouse")}</span>
                <div className="flex flex-row w-full justify-between">
                    <DropdownSelectWarehouse
                        warehouseId={data.filter?.warehouse_id}
                        onSelect={warehouse => data.filter!.warehouse_id = warehouse.id}
                        clear={() => data.filter!.warehouse_id = undefined}
                    />
                    <DropdownImportExportTimes />
                </div>
            </div>
            <div className='w-full flex justify-between pt-5 pb-2.5'>
                <span>{importSeriName}</span>
                <span>{exportSeriName}</span>
            </div>
            <div className="h-[279px]">
                <Bar data={chartData} options={options} />
            </div>
        </div>
    )
})



