import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export type ChartProps = {
  data: any[];
  xField: string;
  yField: string | string[];
  color?: string | string[];
  height?: number;
};

export const SimpleBarChart = ({ data, xField, yField, color = '#C2DBFF', height = 230 }: ChartProps) => {
  const yFields = Array.isArray(yField) ? yField : [yField];
  const colors = Array.isArray(color) ? color : [color];

  const chartData = {
    labels: data.map((item) => item[xField]),
    datasets: yFields.map((field, index) => ({
      label: field,
      data: data.map((item) => item[field]),
      backgroundColor: colors[index % colors.length],
      borderRadius: 4,
    })),
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: yFields.length > 1 },
      tooltip: { enabled: true },
    },
    scales: {
      x: { grid: { display: false } },
      y: { 
        grid: { 
          drawTicks: false,
        },
        border: { display: false },
        ticks: {
          display: false
        }
      },
    },
  };

  return (
    <div style={{ height }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export const SimplePieChart = ({ data, xField, yField, color, height = 300 }: ChartProps) => {
  const chartData = {
    labels: data.map((item) => item[xField]),
    datasets: [
      {
        data: data.map((item) => item[yField as string]),
        backgroundColor: color || ['#03703C', '#574191', '#ED6E33', '#5B91F4'],
        borderWidth: 1,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
    },
  };

  return (
    <div style={{ height }}>
      <Pie data={chartData} options={options} />
    </div>
  );
};
