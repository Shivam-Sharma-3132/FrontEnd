import { FiMenu } from "react-icons/fi";
import { MdSearch } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { LuPencil } from "react-icons/lu";
import { CgInbox } from "react-icons/cg";
import { FaRegStar } from "react-icons/fa6";
import { FiClock } from "react-icons/fi";
import { GoPaperAirplane } from "react-icons/go";
import { GoFile } from "react-icons/go";
import { MdOutlineShoppingBag } from "react-icons/md";
import { GoChevronDown } from "react-icons/go";
import { IoAddOutline } from "react-icons/io5";
import { LuSquare } from "react-icons/lu";
import { IoMdArrowDropdown } from "react-icons/io";
import { GrRefresh } from "react-icons/gr";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { BsTag } from "react-icons/bs";
import { FaUserGroup } from "react-icons/fa6";
import { IoSquareOutline } from "react-icons/io5";
import { IoIosStarOutline } from "react-icons/io";
import { LuSquareArrowDown } from "react-icons/lu";
import { RiDeleteBin4Line } from "react-icons/ri";
import { RiInboxArchiveLine } from "react-icons/ri";
import { FaCalendarAlt } from "react-icons/fa";
import { MdNotes } from "react-icons/md";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";

export default function Navbar() {
  return (
  <div>
    <div className="flex items-center justify-between px-4 py-2 shadow-md bg-white">

      {/* Left Section */}
      <div className="flex items-center gap-4">
        <FiMenu className="text-2xl cursor-pointer" />
        <img
          src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_1x_r2.png"
          alt="gmail"
          className="h-8"
        />
      </div>

      {/* Center Section (Search Bar) */}
      <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-1/2">
        <MdSearch className="text-xl text-gray-500" />
        <input
          type="text"
          placeholder="Search mail"
          className="bg-transparent outline-none px-2 w-full"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <IoSettingsOutline className="text-xl cursor-pointer" />
        <BsGrid3X3GapFill className="text-xl cursor-pointer" />
        <FaUserCircle className="text-2xl cursor-pointer" />
      </div>

    </div>

    <div className="flex">

    {/* Side Bar */}

    <div className="w-72 h-screen bg-white px-4 py-4 shadow-lg">

    
    <div className="flex h-15 w-35 justify-center items-center rounded-2xl bg-blue-200 gap-5 cursor-pointer ">
      <LuPencil />
      Compose
    </div>


  {/* Menu Items */}
  <ul className="flex flex-col gap-4 py-4">
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><CgInbox />Inbox</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><FaRegStar />Starred</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><FiClock />Snoozed</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><GoPaperAirplane />Sent</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><GoFile />Drafts</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><MdOutlineShoppingBag />Purchases</li>
    <li className="cursor-pointer hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-4"><GoChevronDown />More</li>
  </ul>

  <div className="cursor-pointer pt-4 pl-4 hover:bg-gray-200 px-2 py-1 rounded-r-3xl flex items-center gap-40">Labels <IoAddOutline /></div>
  </div>

  {/* Main content */}

  <div className="flex-1 flex flex-col overflow-hidden h-full bg-whitw-100 w-268">

    {/* nav-bar2 Main content k andar */}
    <div className="flex h-10 bg-white-100 w-268 shadow-sm">

    {/* Starting icons ke liye */}
    <div className="flex justify-start cursor-pointer">
      <ul className="flex pl-3 pt-3">
        <li><LuSquare /></li>
        <li><IoMdArrowDropdown /></li>
      </ul>

      <ul className="flex pl-4 pt-3 gap-3">
        <li><GrRefresh /></li>
        <li><HiOutlineDotsVertical /></li>
      </ul>
    </div>

    {/* Ending icons k liye */}
    <div className="flex ">
      <ul className="flex pl-195 items-center gap-3 ">
        <li>1-50 of 980</li>
        <li><IoIosArrowBack /></li>
        <li><IoIosArrowForward /></li>
      </ul>
    </div>
    </div>

    {/* nav-bar 3 main body */}

    <div className="flex h-10 bg-white-100 w-268 shadow-sm">

    <div className="flex justify-between w-259 cursor-pointer ">

    
    <ul className="flex justify-start items-center hover:bg-gray-200 px-10 py-1  border-b-2 border-blue-200 gap-4">
      <li><CgInbox /></li>
      <li>Primary</li>
      
    </ul>

    <ul className="flex items-center hover:bg-gray-200 px-10 py-1 gap-4">
      <li><BsTag /></li>
      <li>Promotins</li>
    </ul>

    <ul className="flex items-center hover:bg-gray-200 px-10 py-1 gap-4">
      <li><FaUserGroup /></li>
      <li>Social</li>
    </ul>

    </div>
      
    </div>

    {/* Main Body Content K Liye */}
    <div className="flex flex-col h-135 bg-gray-100 p-4 gap-3 cursor-pointer overflow-y-auto ">

  <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150 ">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New Material: "21/4/26" - Notification Settings Frontend Batch - New Material 21/4/26. 
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> GitHub : GitHub A first-party GitHub OAuth application has been added to your account.
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New Material: "20/4/26" - Notification Settings BEGINNER CPP - New Material 20/4/26
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> GitHub : GitHub Sudo email verification code.
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New announcement: "trello dashboard notion dashboard gmail..." - Notification Settings 
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline />  Regex Software Class New Material: "20/4/26" - Notification Settings BEGINNER CPP - New Material 20/4/26
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New Material: "19/4/26" - Notification Settings Frontend Batch - New Material 19/4/26
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New Material: "18/4/26" - Notification Settings Frontend Batch - New Material 18/4/26
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

   <div className=" flex group bg-white gap-3 items-center p-4 rounded shadow-sm hover:bg-gray-200 cursor-pointer transition-all duration-150">
    <IoSquareOutline /> <IoIosStarOutline /> Regex Software Class New Material: "17/4/26" - Notification Settings Frontend Batch - New Material 17/4/26
    <div className=" flex gap-3 opacity-0 group-hover:opacity-100 transition duration-200 text-gray-600 ml-auto"><RiInboxArchiveLine /><RiDeleteBin4Line /><FiClock /></div>
  </div>

</div>

  </div>


  <div className="w-10 bg-white shadow-lg flex flex-col items-center py-5 gap-6">
    <FaCalendarAlt className="text-xl hover:text-blue-500 cursor-pointer" />
        <MdNotes className="text-xl hover:text-yellow-500 cursor-pointer" />
        <IoCheckmarkCircleOutline className="text-xl hover:text-green-500 cursor-pointer" />
        <FaUser className="text-xl hover:text-orange-500 cursor-pointer" />
        <IoAdd className="text-xl hover:text-green-500 cursor-pointer" />
  </div>
  

  </div>

  </div>
  );
}