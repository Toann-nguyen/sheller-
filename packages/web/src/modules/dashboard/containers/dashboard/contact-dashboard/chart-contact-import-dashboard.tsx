

import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js';
import { useDashboardContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { Chart } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const ChartContactImportDashBoard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()
    
    const chartData = {
        labels: data.dataLeadImport.map(x => moment(x.import_date).format("DD/MM")),
        datasets: [
            {
                type: 'bar' as const,
                label: t("qty_contact_import"),
                data: data.dataLeadImport.map(x => x.lead_import_count),
                backgroundColor: "#C2DBFF",
                stack: 'Stack 0',
                yAxisID: 'y',
                barPercentage: 0.6,
            },
            {
                type: 'bar' as const,
                label: t("qty_contact_duplicate"),
                data: data.dataLeadImport.map(x => x.lead_duplication_count),
                backgroundColor: "#FABDA5",
                stack: 'Stack 0',
                yAxisID: 'y',
                barPercentage: 0.6,
            },
            {
                type: 'line' as const,
                label: t("import_time"),
                data: data.dataLeadImport.map(x => x.lead_import_time),
                borderColor: "#03582F",
                backgroundColor: "#03582F",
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
                position: 'bottom' as const,
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `${t("date")} ${moment(data.dataLeadImport[context.dataIndex].import_date).format("DD/MM/YYYY")} ${context.dataset.label}: ${context.parsed.y}`;
                    }
                }
            }
        },
        scales: {
            x: {
                stacked: true,
                grid: { display: false }
            },
            y: {
                stacked: true,
                type: 'linear' as const,
                display: true,
                position: 'left' as const,
                grid: {
                    drawOnChartArea: true,
                },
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

    return <div className="w-full min-w-0 h-full border-r px-3">
        <div className='font-medium text-llg py-3'>{t("contact_import")}</div>
        <div className='w-full  flex justify-between py-3'>
            <span>{t('number_contact')}</span>
            <span>{t('import_time')}</span>
        </div>
        <div className="h-[240px]">
             <Chart type='bar' data={chartData} options={options} />
        </div>
    </div>
})

