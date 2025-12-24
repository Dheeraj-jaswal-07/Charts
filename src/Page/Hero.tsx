import Chart from "../Components/Chart";
import Navbar from "../Components/Navbar";
import { Export, Sale_1, Sale_2, Sale_3, Sale_4 } from "../assets/Icons/Icons";

const Hero = () => {
  const salesData = [
    {
      icon: Sale_1,
      amount: "$1k",
      title: "Total Sales",
      change: "+8% from yesterday",
      bg: "#FFE2E5",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_2,
      amount: "300",
      title: "Total Order",
      change: "+5% from yesterday",
      bg: "#FFF4DE",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_3,
      amount: "5",
      title: "Product Sold",
      change: "+1,2% from yesterday",
      bg: "#DCFCE7",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_4,
      amount: "8",
      title: "New Customers",
      change: "0,5% from yesterday",
      bg: "#F3E8FF",
      changeColor: "#4079ED",
    },
  ];

  return (
    <div>
      <div className="w-full">
        <Navbar />
        <div className="flex flex-col mt-10 gap-0">
          <div className="flex row-1">
            <div className="today-sales p-3">
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <p className="text-xl text-primary font-semibold">
                    Today Sales
                  </p>
                  <p className="text-blue-grey-700 text-base">Sales Summery</p>
                </div>
                <div className="export">
                  <div className="flex items-center border border-[#C3D3E2] py-2 gap-2 px-4 rounded-lg">
                    {Export}
                    <p className="text-[#0F3659]">Export</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-15">
                {salesData.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl px-5 py-5 grid gap-2"
                    style={{ backgroundColor: item.bg }}
                  >
                    {item.icon}
                    <p className="font-semibold text-2xl pt-2">{item.amount}</p>
                    <p className="text-[#425166] text-base font-medium">
                      {item.title}
                    </p>
                    <p
                      className="text-xs font-medium"
                      style={{ color: item.changeColor }}
                    >
                      {item.change}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="visitor-insights p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                Visitor Insights{" "}
              </p>
              <Chart />
            </div>
          </div>
          <div className="grid row-2 grid-cols-3 w-full mt-5">
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                Total Revenue{" "}
              </p>
              <Chart />
            </div>
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                Customer Satisfaction{" "}
              </p>
              <Chart />
            </div>
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                Target vs Reality{" "}
              </p>
              <Chart />
            </div>
          </div>
          <div className="grid row-2 grid-cols-3 w-full mt-5">
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                 Top Products{" "}
              </p>
              <Chart />
            </div>
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
                Sales Mapping by Country{" "}
              </p>
              <Chart />
            </div>
            <div className="p-3">
              <p className="py-3 text-xl text-primary font-semibold">
               Volume vs Service Level{" "}
              </p>
              <Chart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
