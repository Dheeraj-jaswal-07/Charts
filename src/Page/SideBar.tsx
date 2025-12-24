import {
  Cart,
  DashboardLogo,
  Foot,
  Group,
  Logo,
  Message,
  Products,
  Sales,
  Settings,
  SignOut,
} from "../assets/Icons/Icons";

const SideBar = () => {
  const sidebarItems = [
    { icon: Group, label: "Leaderboard" },
    { icon: Cart, label: "order" },
    { icon: Products, label: "Products" },
    { icon: Sales, label: "Sales Report" },
    { icon: Message, label: "Messages" },
    { icon: Settings, label: "Settings" },
    { icon: SignOut, label: "Sign Out" },
  ];

  return (
    <div className="sidebar  ">
      <div className="w-container mx-auto my-9 ">
        <div className="flex flex-col h-screen justify-between">
          <div className="flex items-center gap-6">
            {Logo} <p className="logo-name text-blue-grey-900">Dabang</p>
          </div>
          <div className="sidebar-2-component my-8 cursor-pointer">
            <div className="sidebar-dashboard flex items-center text-white">
              {DashboardLogo}
              <p className="sidebar-dashboard-text">Dashboard</p>
            </div>
            <div className="flex flex-col my-7">
              {sidebarItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-6.5 px-5 py-3 text-blue-grey-700 text-lg"
                >
                  {item.icon}
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="sidebar-3-component ">
            <div className="flex flex-col items-center gap-3 py-7 ">
              {Foot}
              <p className="text-white font-semibold text-xl">Dabang Pro</p>
              <p className="font-medium text-xs text-white w-36 text-center">
                Get access to all features on tetumbas
              </p>
              <div className="sidebar-3-getPro cursor-pointer font-semibold text-primary-900 text-center text-base bg-white">
                <p>Get Pro</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
