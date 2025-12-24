import { Down, DropDown, RedDot, Ring, Search, United } from "../assets/Icons/Icons";
import NavMan from "../assets/Images/NavMan.svg";

const Navbar = () => {
  return (
    <div>
      <div className="w-full mt-5">
        <div className="flex mx- items-center justify-between gap-2">
          <p className="text-blue-grey-900 font-semibold text-4xl">Dashboard</p>
          <div className="flex items-center bg-blue-grey-300 navbar-search ">
            {Search}
            <input type="search" placeholder="Search here..." />
          </div>
          <div className="navbar-lang flex gap-3">
            {United}
            <p>Eng (Us)</p>
            {DropDown}
          </div>
          <div className="navbar-last flex items-center gap-5">
            <div className="navbar-ring flex items-center justify-center ">
              <div className="relative ">
                {Ring}
                <div className="absolute -top-1.5 -right-1">{RedDot}</div>
              </div>
            </div>
            <img className="w-14 h-14" src={NavMan} alt="" />
            <div className="flex flex-col">
                <div className="flex items-center gap-3">

              <p className="text-blue-grey-900 text-base">Musfiq</p>
              {Down}
                </div>
              <p className="text-blue-grey-700 text-sm">Admin</p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
