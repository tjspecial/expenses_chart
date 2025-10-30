import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend } from 'chart.js';
import yearlyData from './data.json'

ChartJS.register(Title, Tooltip, Legend, CategoryScale, LinearScale, BarElement, BarController);

export default function Spending() {

    const data = {
        labels: yearlyData.map((data) => data.day),
        datasets: [
            {
                label: 'Amounts',
                data: yearlyData.map((data) => data.amount),
                backgroundColor: 'hsl(10, 79%, 65%)',
                borderRadius: 5,
                hoverBackgroundColor: 'hsl(186, 34%, 65%)',
                
            },
        ],
    };

    const options = {
        scales: {
            y: {
                beginAtZero: true,
                display: false,
            },

            x: {
                grid: {
                    display: false,
                }
            }
        },

        plugins: {
            legend: {
                display: false,
            },
        },
    };

    return (
        <section>
            <h2>Spending - Last 7 days</h2>
            <div class="chart-container">
                <Bar data={data} options={options} />
            </div>
            <hr />
        </section>
    )
}