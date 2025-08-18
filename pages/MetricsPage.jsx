import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Info } from 'luxon';
import YearSelector from '../components/Form/YearSelector';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

import { fetchAsyncCurrentSolde, fetchAsyncTreasureSituation } from '../reducers/metricsReducer';

import './MetricsPage.scss';


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

const MONEY_DEVISE = '€';

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Evolution de la balance mensuelle',
    },
  },
};

const MetricsPage = () => {
  const [currentYear, setCurrentYear] = useState((new Date()).getFullYear());
  const dispatch = useDispatch();
  const currentSolde = useSelector((state) => state.metrics.data.currentSolde);
  const data = useSelector((state) => {
    const metrics = state.metrics.data.treasureSituation.reduce((acc, item) => {
      const month = (new Date(item.dateValue)).getMonth();
      const value = item.type === 'C' ? item.value : -item.value;
      if (!acc[month]) {
        acc[month] = 0;
      }
      acc[month] = acc[month] + value;
      return acc;
    }, []);

    return {
      labels: Info.months('long'),
      datasets: [
        {
          fill: true,
          label: 'Balance mensuelle',
          data: metrics,
          borderColor: 'rgb(53, 162, 235)',
          backgroundColor: 'rgba(53, 162, 235, 0.5)',
        },
      ],
    };
  });
  const currentSoldeClassName = currentSolde.solde > 0 ? 'positive' : 'negative';

  useEffect(() => {
    dispatch(fetchAsyncCurrentSolde());
  }, []);

  useEffect(() => {
    dispatch(fetchAsyncTreasureSituation(currentYear));
  }, [currentYear]);

  const onYearChange = (value) => {
    setCurrentYear(value);
  }

  return (
    <main className="page-metrics">
      <div className="control-bar">
        <p className="current-solde">
          Solde au {currentSolde.lastOperationDate} : <span className={currentSoldeClassName}>{currentSolde.solde}{MONEY_DEVISE}</span>
        </p>
        <YearSelector onChange={onYearChange} currentYear={currentYear} />
      </div>
      <Line options={options} data={data} />
    </main>
  );
};

export default MetricsPage;
