import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Title, Tooltip } from 'chart.js'
import { currencyFormat } from "core-common"
import { useDashboardSaleContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { Chart } from 'react-chartjs-2'
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export const OrderRevenueTargetChart = observer(() => {
    const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_sale" })
    const { data } = useDashboardSaleContext();

    const chartData = {
        labels: data.revenues.map(x => moment(x.date).format("DD/MM")),
        datasets: [
            {
                type: 'bar' as const,
                label: t("total_quantities_order"),
                data: data.revenues.map(x => Number(x.order_count)),
                backgroundColor: Colors.blue[200],
                yAxisID: 'y',
                barPercentage: 0.6,
            },
            {
                type: 'line' as const,
                label: t("total_revenue"),
                data: data.revenues.map(x => Number(x.revenue)),
                borderColor: Colors.orange[400],
                backgroundColor: Colors.orange[400],
                yAxisID: 'y1',
                pointRadius: 4,
            },
            {
                type: 'line' as const,
                label: t("total_target"),
                data: data.revenues.map(x => Number(x.goal)),
                borderColor: Colors.purple[500],
                backgroundColor: Colors.purple[500],
                yAxisID: 'y1',
                pointRadius: 4,
            }
        ]
    };

    const options: any = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const val = context.parsed.y;
                        return `${context.dataset.label}: ${currencyFormat(Math.round(val))}`;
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
                title: {
                    display: true,
                    text: t("total_quantities_order")
                }
            },
            y1: {
                type: 'linear' as const,
                display: true,
                position: 'right' as const,
                grid: {
                    drawOnChartArea: false,
                },
                title: {
                    display: true,
                    text: t("total_revenue")
                }
            },
        },
    };

    return <div className="w-full border p-3 rounded">
        <div className="flex w-full h-[52px] justify-between items-center p-3">
            <div className="flex flex-row items-center space-x-2 font-medium ">
                <span className="text-llg">{t("chart_title")}</span>
            </div>
        </div>
        <div className="h-[300px] w-full">
            <Chart type='bar' data={chartData} options={options} />
        </div>
    </div>
})