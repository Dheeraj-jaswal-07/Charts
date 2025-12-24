import Chart from "./Components/Chart";
import Hero from "./Page/Hero";
import SideBar from "./Page/SideBar";

function App() {
  return (
    <>
      <div className="flex w-full">
        <SideBar />
        <Hero />
      </div>
      {/* <Chart /> */}
    </>
  );
}

export default App;
