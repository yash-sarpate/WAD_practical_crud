import { Pie } from "react-chartjs-2";

export default function Chart({ expenses }) {

  const data = {
    labels: expenses.map(e => e.category),
    datasets: [{
      data: expenses.map(e => e.amount)
    }]
  };

  return <Pie data={data} />;
}