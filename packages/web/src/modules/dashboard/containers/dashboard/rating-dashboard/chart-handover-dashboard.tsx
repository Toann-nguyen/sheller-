

import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Title, Tooltip } from 'chart.js';
import { useDashboardContext } from 'core-modules';
import { ASIGN_CHART_PERIOD_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { Chart } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export const ChartHandOverDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    const datasets: any[] = [
        {
            type: 'bar' as const,
            label: t("so_contact"),
            data: data.dataAssignContact.map(x => x.lead_assigning_count),
            backgroundColor: "#C2DBFF",
            yAxisID: 'y',
            barPercentage: 0.6,
        }
    ];

    if (data.periodConvertion.includes(ASIGN_CHART_PERIOD_TYPE.three_day)) {
        datasets.push({
            type: 'line' as const,
            label: t("three_day_period"),
            data: data.dataAssignContact.map(x => x.conversion_rate_3_days),
            borderColor: "#174291",
            backgroundColor: "#174291",
            yAxisID: 'y1',
            pointRadius: 4,
        });
    }

    if (data.periodConvertion.includes(ASIGN_CHART_PERIOD_TYPE.fourteen_day)) {
        datasets.push({
            type: 'line' as const,
            label: t("fourteen_day_period"),
            data: data.dataAssignContact.map(x => x.conversion_rate_14_days),
            borderColor: "#A0BFF9",
            backgroundColor: "#A0BFF9",
            yAxisID: 'y1',
            pointRadius: 4,
        });
    }

    if (data.periodConvertion.includes(ASIGN_CHART_PERIOD_TYPE.sevent_day)) {
        datasets.push({
            type: 'line' as const,
            label: t("seven_day_period"),
            data: data.dataAssignContact.map(x => x.conversion_rate_7_days),
            borderColor: "#276EF1",
            backgroundColor: "#276EF1",
            yAxisID: 'y1',
            pointRadius: 4,
        });
    }

    const chartData = {
        labels: data.dataAssignContact.map(x => moment(x.date).format("DD/MM")),
        datasets: datasets,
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
                        return `${t("date")} ${moment(data.dataAssignContact[context.dataIndex].date).format("DD/MM/YYYY")} ${context.dataset.label}: ${context.parsed.y}`;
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

    return <div className="w-full h-[280px]">
        <Chart type='bar' data={chartData} options={options} />
    </div>
})
