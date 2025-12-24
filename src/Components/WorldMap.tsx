import Highcharts from "highcharts/highmaps";
import HighchartsReact from "highcharts-react-official";
import mapDataWorld from "@highcharts/map-collection/custom/world.geo.json";

// ✅ Initialize once


const WorldMap = () => {
  const options = {
    chart: {
      map: mapDataWorld,
    },

    title: {
      text: "World Map Example",
    },

    mapNavigation: {
      enabled: true,
      buttonOptions: {
        verticalAlign: "bottom",
      },
    },

    colorAxis: {
      min: 0,
    },

    series: [
      {
        name: "Countries",
        data: [
          ["in", 100],
          ["us", 80],
          ["cn", 90],
          ["ru", 70],
          ["br", 60],
        ],
        mapData: mapDataWorld,
        joinBy: "hc-key",
        states: {
          hover: {
            color: "#a4edba",
          },
        },
        dataLabels: {
          enabled: false,
        },
      },
    ],
  };

  return (
    <HighchartsReact
      highcharts={Highcharts}
      constructorType="mapChart"
      options={options}
    />
  );
};

export default WorldMap;
