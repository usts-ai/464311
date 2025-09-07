import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, children, delay = 0 }) => {
  return (
    <motion.div
      className="bg-[#1A1A2E] rounded-xl shadow-lg p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
    >
      <h3 className="text-white text-lg font-semibold mb-4">{title}</h3>
      <div className="w-full h-64">{children}</div>
    </motion.div>
  );
};

interface ScrapingLineChartProps {
  data: Array<{ date: string; count: number }>;
}

export const ScrapingLineChart: React.FC<ScrapingLineChartProps> = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.date),
    datasets: [
      {
        label: 'Extractions',
        data: data.map(item => item.count),
        borderColor: '#007BFF',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#40E0D0',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: '#FFFFFF'
        }
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: '#FFFFFF',
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#FFFFFF',
        }
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
  };

  return <Line data={chartData} options={options} />;
};

interface CategoryDistributionProps {
  data: { [key: string]: number };
}

export const CategoryDistribution: React.FC<CategoryDistributionProps> = ({ data }) => {
  const categories = Object.keys(data);
  const values = Object.values(data);
  
  const chartData = {
    labels: categories,
    datasets: [
      {
        label: 'Nombre d\'établissements',
        data: values,
        backgroundColor: [
          'rgba(0, 123, 255, 0.7)',
          'rgba(64, 224, 208, 0.7)',
          'rgba(123, 31, 162, 0.7)',
        ],
        borderColor: [
          'rgba(0, 123, 255, 1)',
          'rgba(64, 224, 208, 1)',
          'rgba(123, 31, 162, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#FFFFFF',
          padding: 20,
        },
      },
    },
    cutout: '65%',
    animation: {
      animateScale: true,
      animateRotate: true,
    },
  };

  return <Doughnut data={chartData} options={options} />;
};

interface DataQualityProps {
  withEmail: number;
  withWebsite: number;
  total: number;
}

export const DataQualityChart: React.FC<DataQualityProps> = ({ withEmail, withWebsite, total }) => {
  const chartData = {
    labels: ['Avec email', 'Avec site web', 'Sans email', 'Sans site web'],
    datasets: [
      {
        label: 'Nombre d\'établissements',
        data: [withEmail, withWebsite, total - withEmail, total - withWebsite],
        backgroundColor: [
          'rgba(0, 123, 255, 0.7)',
          'rgba(64, 224, 208, 0.7)',
          'rgba(200, 200, 200, 0.3)',
          'rgba(200, 200, 200, 0.3)',
        ],
        borderColor: [
          'rgba(0, 123, 255, 1)',
          'rgba(64, 224, 208, 1)',
          'rgba(200, 200, 200, 0.5)',
          'rgba(200, 200, 200, 0.5)',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.raw;
            const percentage = ((value / total) * 100).toFixed(1);
            return `${value} établissements (${percentage}%)`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: false,
        },
        ticks: {
          color: '#FFFFFF',
        }
      },
      x: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: '#FFFFFF',
        }
      },
    },
    animation: {
      delay: (context: any) => context.dataIndex * 100,
    },
  };

  return <Bar data={chartData} options={options} />;
};
