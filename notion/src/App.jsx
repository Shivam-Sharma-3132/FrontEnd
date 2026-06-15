import React from "react";
import {
  FiSearch,
  FiCalendar,
  FiInbox,
  FiTrash2,
  FiHelpCircle,
  FiChevronDown,
  FiPlus,
} from "react-icons/fi";

import {
  HiOutlineSparkles,
  HiOutlineBookOpen,
  HiOutlineDocumentText,
} from "react-icons/hi";

import { BsFolderFill } from "react-icons/bs";
import { AiOutlineExport } from "react-icons/ai";
import { MdOutlineGroups2 } from "react-icons/md";

import { FiLock, FiLink, FiStar } from "react-icons/fi";

import { HiOutlineDotsHorizontal } from "react-icons/hi";

const App = () => {
  return (
    <div className="flex bg-[#111111] min-h-screen">
      {/* sidebar */}
      <div className="w-[300px] min-h-183 bg-[#191919] text-[#d4d4d4] border-r border-[#2a2a2a] flex flex-col justify-between px-2 py-1">
        {/* TOP */}
        <div>
          {/* Workspace Header */}
          <div className="flex items-center justify-between px-2 py-2 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-5 h-5 bg-orange-600 rounded-sm flex items-center justify-center text-white text-[10px]">
                <BsFolderFill />
              </div>

              <h1 className="text-[15px] font-semibold truncate">
                Shivam Sharma's Space
              </h1>
            </div>

            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <AiOutlineExport />
              <FiChevronDown />
            </div>
          </div>

          {/* Setup Card */}
          <div className="mt-1 bg-[#1f1f1f] border border-[#333] rounded-xl px-3 py-2 hover:bg-[#242424] cursor-pointer">
            <h2 className="text-[15px] font-semibold mb-3">
              Set up your workspace
            </h2>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#e8e8e8] text-black flex items-center justify-center text-sm">
                ⌚
              </div>

              <div className="flex-1 h-2 bg-[#2d2d2d] rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-[#355f9d] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* MENU */}
          <div className="mt-2 space-y-0.5 text-[15px]">
            <div className="flex items-center gap-3 px-3 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <FiSearch />
              <span>Search</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <FiCalendar />
              <span>Meetings</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <HiOutlineSparkles />
              <span>Notion AI</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <FiInbox />
              <span>Inbox</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <HiOutlineBookOpen />
              <span>Library</span>
            </div>
          </div>

          {/* AGENTS */}
          <div className="mt-3 px-3">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <span>Agents</span>

              <span className="text-[11px] bg-[#2d2d2d] px-1 rounded">
                Beta
              </span>
            </div>

            <div className="flex items-center gap-3 px-2 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <FiPlus />
              <span>New agent</span>
            </div>
          </div>

          {/* PRIVATE */}
          <div className="mt-3 px-3">
            <div className="text-sm text-gray-400 mb-2">Private</div>

            <div className="space-y-1">
              <div className="flex items-center gap-3 px-2 py-1 rounded-md bg-[#2a2a2a] cursor-pointer">
                <HiOutlineDocumentText />
                <span>New page</span>
              </div>

              <div className="flex items-center gap-3 px-2 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
                <HiOutlineBookOpen />
                <span>The Notion Basics</span>
              </div>

              <div className="flex items-center gap-3 px-2 py-1 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
                <FiPlus />
                <span>Add new</span>
              </div>
            </div>
          </div>

          {/* Trash */}
          <div className="mt-4 px-3">
            <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#2a2a2a] cursor-pointer">
              <FiTrash2 />
              <span>Trash</span>
            </div>
          </div>
        </div>

        {/* Bottom Help */}
        <div className="px-3 pb-2">
          <div className="w-8 h-8 rounded-full border border-[#3a3a3a] flex items-center justify-center cursor-pointer hover:bg-[#2a2a2a]">
            <FiHelpCircle />
          </div>
        </div>
      </div>

      <div className="main-content flex flex-col">
        {/* main content */}
        <div className="ml-7 fixed top-0 left-[270px] right-0 h-[44px] bg-[#111111] flex items-center justify-between px-6 z-50">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-3 text-[14px]">
            {/* Page Name */}
            <span className="text-white font-medium cursor-pointer">
              New page
            </span>

            {/* Private */}
            <div className="flex items-center gap-1 text-gray-400 cursor-pointer hover:text-white">
              <FiLock className="text-[13px]" />
              <span>Private</span>
              <FiChevronDown className="text-[12px]" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4 text-gray-400 text-[14px]">
            {/* Edited Time */}
            <span className="hover:text-white cursor-pointer">
              Edited 21h ago
            </span>

            {/* Share Button */}
            <button className="h-8 px-3 rounded-md border border-[#2a2a2a] text-white hover:bg-[#1d1d1d] flex items-center gap-2 cursor-pointer">
              <FiLock className="text-[13px]" />
              <span>Share</span>
              <FiChevronDown className="text-[12px]" />
            </button>

            {/* Link */}
            <button className="hover:text-white cursor-pointer">
              <FiLink className="text-[17px]" />
            </button>

            {/* Star */}
            <button className="hover:text-white cursor-pointer">
              <FiStar className="text-[17px]" />
            </button>

            {/* Dots */}
            <button className="hover:text-white cursor-pointer">
              <HiOutlineDotsHorizontal className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="ml-[270px] pt-[44px] min-h-screen bg-[#111111] text-white">
          {/* CENTER CONTENT */}
          <div className="max-w-[700px] mx-auto pt-40">
            {/* Big Title */}
            <h1 className="text-[56px] font-bold text-[#2f2f2f]">New page</h1>

            {/* Placeholder line */}
            <div className="mt-6 text-[30px] text-[#6b6b6b]">
              Press 'space' for AI or '/' for commands
            </div>
          </div>
        </div>
       
        {/* bottom box buttons */}
        <div className="fixed bottom-8 left-[58%] -translate-x-1/2">
          <p className="text-[#8a8a8a] text-[13px] mb-3 ml-2">
            Get started with
          </p>
          <div className="flex items-center gap-2 flex-wrap max-w-[760px]">
            {/* Ask AI */}
            <button className="flex items-center gap-2 px-4 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#333] text-white text-[14px] font-medium whitespace-nowrap">
              <HiOutlineSparkles className="text-[15px]" />
              Ask AI
            </button>

            {/* Meeting Notes */}
            <button className="flex items-center gap-2 px-4 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#333] text-white text-[14px] font-medium whitespace-nowrap">
              <FiCalendar className="text-[14px]" />
              AI Meeting Notes
            </button>

            {/* Database */}
            <button className="flex items-center gap-2 px-4 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#333] text-white text-[14px] font-medium whitespace-nowrap">
              <HiOutlineBookOpen className="text-[14px]" />
              Database
            </button>

            {/* Form */}
            <button className="flex items-center gap-2 px-4 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#333] text-white text-[14px] font-medium whitespace-nowrap">
              <HiOutlineDocumentText className="text-[14px]" />
              Form
            </button>

            {/* Templates */}
            <button className="flex items-center gap-2 px-4 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#333] text-white text-[14px] font-medium whitespace-nowrap">
              <BsFolderFill className="text-[13px]" />
              Templates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;