import { FiMenu } from "react-icons/fi";
import { MdSearch } from "react-icons/md";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { IoAddOutline } from "react-icons/io5";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { FaRegCommentDots } from "react-icons/fa";
import { IoIosPeople } from "react-icons/io";

export default function TrelloUI() {
  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">

      {/* Navbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-black border-b border-gray-700">
        <div className="flex items-center gap-4 cursor-pointer">
          <FiMenu />
          <h1 className="font-semibold">Trello</h1>
        </div>

        <div className="flex items-center bg-gray-800 px-3 py-1 rounded w-1/3">
          <MdSearch />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none px-2 w-full text-sm text-white"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded cursor-pointer">
            <IoAddOutline /> Create
          </button>
          <BsGrid3X3GapFill className="cursor-pointer" />
          <FaUserCircle className="cursor-pointer" />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 p-3 gap-3">

        {/* Sidebar (UPDATED Inbox Style) */}
        <div className="w-64 bg-blue-900 rounded-2xl p-4 flex flex-col justify-between">

          <div>
            {/* Top */}
            <div className="flex justify-between mb-4 cursor-pointer">
              <h2 className="font-semibold">Inbox</h2>
              <HiOutlineDotsHorizontal />
            </div>

            {/* Add Card */}
            <div className="bg-blue-800 px-3 py-2 rounded-lg mb-4 text-sm cursor-pointer hover:bg-blue-700">
              Add a card
            </div>

            {/* Description */}
            <p className="text-sm opacity-80 mb-6">
              Consolidate your to-dos
              <br />
              <span className="text-xs opacity-60">
                Email it, say it, forward it — however it comes.
              </span>
            </p>

            {/* Icons */}
            <div className="flex gap-4 mt-4">
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600">📩</div>
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600">🌐</div>
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600">📱</div>
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600">💬</div>
            </div>
          </div>

          {/* Bottom Note */}
          <p className="text-xs opacity-60">
            🔒 Inbox is only visible to you
          </p>
        </div>

        {/* Board Area */}
        <div className="flex-1 rounded-2xl overflow-hidden flex flex-col">

          {/* Header */}
          <div className="bg-purple-500 px-4 py-3 flex justify-between items-center">
            <h2 className="font-semibold">My Trello Board</h2>
            <HiOutlineDotsHorizontal />
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex gap-4 overflow-x-auto bg-gray-800">

            {["To Do", "Today", "This week"].map((title, idx) => (
              <div
                key={idx}
                className="w-64 bg-gray-900 rounded-xl p-3 flex flex-col gap-3 h-full max-h-[420px] overflow-y-auto"
              >
                <div className="flex justify-between text-sm font-semibold">
                  {title}
                  <HiOutlineDotsHorizontal />
                </div>

                {/* CARD */}
                <div className="bg-gray-700 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-600 transition">
                  <p className="text-xs truncate">Design Trello homepage UI</p>
                  <div className="flex justify-between items-center">
                    <span className="bg-green-500 text-[10px] px-1.5 py-0.5 rounded">Done</span>
                    <div className="flex gap-2 text-[10px] opacity-80">
                      <span className="flex items-center gap-1"><FaRegCommentDots />2</span>
                      <span className="flex items-center gap-1"><IoIosPeople />1</span>
                    </div>
                  </div>
                </div>

                {/* CARD */}
                <div className="bg-gray-700 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-600 transition">
                  <p className="text-xs truncate">Create sidebar layout</p>
                  <div className="flex justify-between items-center">
                    <span className="bg-yellow-400 text-black text-[10px] px-1.5 py-0.5 rounded">Medium</span>
                    <span className="text-[10px] flex items-center gap-1">
                      <FaRegCommentDots />4
                    </span>
                  </div>
                </div>

                {/* CARD */}
                <div className="bg-gray-700 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-600 transition">
                  <p className="text-xs truncate">Make responsive cards</p>
                  <div className="flex justify-between items-center">
                    <span className="bg-red-500 text-[10px] px-1.5 py-0.5 rounded">High</span>
                    <span className="text-[10px] flex items-center gap-1">
                      <FaRegCommentDots />3
                    </span>
                  </div>
                </div>

                <button className="text-sm text-gray-400 hover:text-white">
                  + Add a card
                </button>
              </div>
            ))}

          </div>

          {/* Footer INSIDE */}
          <div className="bg-gray-800 px-4 py-2 flex justify-center gap-4 text-sm border-t border-gray-700">
            <button className="bg-blue-500 px-3 py-1 rounded">Inbox</button>
            <button className="hover:bg-gray-700 px-3 py-1 rounded">Planner</button>
            <button className="bg-blue-600 px-3 py-1 rounded">Board</button>
            <button className="hover:bg-gray-700 px-3 py-1 rounded">Switch boards</button>
          </div>

        </div>
      </div>
    </div>
  );
}