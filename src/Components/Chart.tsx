import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const Chart = () => {
  const options = {
    chart: {
      type: "spline",
    },
    xAxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },

    yAxis: {
      min: 0,
      max: 400,
      tickInterval: 100,
    },

    series: [
      {
        name: "Loyal Customers",
        color: "#7C3AED", // purple
        marker: {
          enabled: false,
          symbol: "circle",
        },
        data: [280, 320, 305, 340, 360, 380, 380, 390, 360, 310, 260, 280],
      },
      {
        name: "New Customers",
        color: "#EF4444", // red
        marker: {
          enabled: false,
          symbol: "circle",
        },
        data: [210, 200, 180, 170, 190, 220, 300, 340, 360, 300, 250, 210],
      },
      {
        name: "Unique Customers",
        color: "#22C55E", // green
        marker: {
          enabled: false,
          symbol: "circle",
        },
        data: [210, 250, 120, 140, 190, 200, 300, 250, 280, 300, 200, 150],
      },
    ],
  };

  return (
    <div>
      <div style={{  margin: "auto" }}>
        <HighchartsReact highcharts={Highcharts} options={options} />
      </div>
    </div>
  );
};

export default Chart;
