"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FaBookmark,
  FaCalendarDay,
  FaClock,
  FaInbox,
  FaLaptopCode,
  FaTeamspeak,
  FaRegClock,
  FaAddressCard,
  FaCodeBranch,
  FaCheckCircle,
  FaPhoneAlt,
  FaVideo,
  FaBars,
  FaGreaterThan,
  FaPlusCircle,
  FaFireAlt,
  FaPenSquare,
  FaSearch,
  FaFileUpload,
} from "react-icons/fa";

import { TiPin } from "react-icons/ti";

const ChatsComponent = () => {
  return (
    <>
      {/* 6th card design */}

      <div className="grid grid-cols-12 gap-2 max-w-[1100px] mx-auto bg-gray-400  mt-10">
        {/* First col */}
        <div className="col-span-4">
          <div className=" bg-white rounded-2xl h-auto w-[300px] p-5 card-shadow m-5 ">
            <div className="flex flex-col justify-center items-center mb-3">
              <div className="relative">
                <img
                  src="/images/galaxy.jpeg"
                  alt=""
                  className="w-14 h-14 rounded-full object-cover "
                />
                <div className="absolute w-3 h-3 bg-green-600 rounded-full right-1 bottom-0"></div>
              </div>

              <div className=" ">
                <p className="text-black font-bold text-3xl  ">John Fritsch</p>
                <p className="text-gray-600 font-semibold pl-5  ">
                  @joohn_fritsch4
                </p>
              </div>
            </div>

            <div className="flex gap-4 justify-center items-center mb-3">
              <FaPhoneAlt className="text-amber-600 bg-gray-200 w-10 h-10 rounded-full p-3" />
              <FaVideo className="text-amber-600 bg-gray-200 w-10 h-10 rounded-full p-3" />
              <FaBars className="text-amber-600 bg-gray-200 w-10 h-10 rounded-full p-3" />
            </div>
            <div className="flex bg-gray-200 rounded-xl w-full justify-between items-center px-2 py-2">
              <div>
                <div className="flex gap-3  items-center">
                  <div className=" ">
                    <img
                      src="/images/galaxy.jpeg"
                      alt=""
                      className="w-8 h-8 rounded-full "
                    />
                  </div>
                  <div className="text-sm">
                    <h3>BL Company</h3>
                    <p>@bl_sales</p>
                  </div>
                </div>
              </div>
              <div>
                <button className="">
                  <FaGreaterThan className="bg-amber-500 text-white w-8 h-8 rounded-full p-3" />
                </button>
              </div>
            </div>

            <div className="flex bg-white border border-gray-200 rounded-2xl w-full mt-2">
              <div className="flex gap-3 p-2 justify-center items-center">
                <div className=" mt-1">
                  <FaPlusCircle className="bg-white text-amber-600 w-8 h-8 rounded-full" />
                </div>
                <div className="text-sm font-bold text-black">
                  <h3>Add Account</h3>
                </div>
              </div>
            </div>
          </div>
          {/* second card */}
          <div className="pt-7 ">
            <div className="relative  w-[300px] m-5 h-auto">
              <div className="absolute left-1/3 right-1/2 -top-10 ">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md ">
                  <div className="w-14 h-14 rounded-full bg-amber-500 shadow-lg "></div>
                </div>
              </div>

              <div class="bg-white rounded-2xl pt-6 pb-6 px-6 shadow-md ">
                <div class="bg-gray-100 rounded-xl p-4 mb-5 flex flex-col justify-center items-center">
                  <div className="flex justify-center items-center gap-1">
                    <h3 class="text-center text-lg font-bold text-gray-800">
                      Upgrade to Pro Plan{" "}
                    </h3>
                    <span>
                      <FaFireAlt className="text-amber-500" />
                    </span>
                  </div>
                  <div>
                    <p class="text-center text-xs text-gray-500 font-semibold mt-2">
                      Increased download speed
                      <br /> & an messages archive
                    </p>
                  </div>
                  <div class=" pt-3 -mb-8 justify-center   items-center ">
                    <button class="px-6 py-2 rounded-full bg-linear-to-t from-orange-400 to-yellow-400 text-white font-medium shadow-sm">
                      Upgrade
                    </button>
                  </div>
                </div>
                {/* <div class=" flex justify-center absolute left-1/2 right-1/2 bottom-1 items-center mb-2">
                    <button class="px-6 py-2 rounded-full bg-linear-to-t from-orange-400 to-yellow-400 text-white font-medium shadow-sm">
                      Upgrade
                    </button>
                  </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* second col */}

        <div className="col-span-4">
          <div className="bg-gray-200 rounded-2xl h-auto w-[320px] m-5">
            <div className="flex gap-15 bg-white rounded-tl-xl rounded-tr-xl">
              <div className="flex  gap-2 p-2 ">
                <div>
                  <img
                    src="/images/galaxy.jpeg"
                    alt=""
                    className="rounded-full w-10 h-10 object-cover "
                  />
                </div>
                <div>
                  <h1 className="font-bold text-black text-[15px]">
                    Marketing Team
                  </h1>
                  <h3 className="text-gray-500 font-medium text-shadow-amber-300">
                    Alice is typing...
                  </h3>
                </div>
              </div>

              <div class="flex  justify-center items-center -space-x-2">
                <img
                  src="https://randomuser.me/api/portraits/women/1.jpg"
                  class="w-6 h-6 rounded-full border border-white"
                />
                <img
                  src="https://randomuser.me/api/portraits/men/2.jpg"
                  class="w-6 h-6 rounded-full border border-white"
                />
                <div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-500 border border-white">
                  +3
                </div>
              </div>
            </div>

            <div class="space-y-3 text-sm p-3 mt-3 ">
              <div class="flex items-end gap-2">
                <img
                  src="https://randomuser.me/api/portraits/men/11.jpg"
                  class="w-7 h-7 rounded-full object-cover"
                />
                <div>
                  <div class="bg-purple-100 text-purple-800 p-2 rounded-tl-xl rounded-tr-xl rounded-br-xl max-w-[180px]">
                    Voice message (0:42)
                  </div>
                  <p class="text-xs text-gray-400 mt-1">5:24 pm</p>
                </div>
              </div>

              <div class="flex items-end gap-2">
                <img
                  src="https://randomuser.me/api/portraits/women/21.jpg"
                  class="w-7 h-7 rounded-full"
                />
                <div>
                  <div class="bg-gray-100 p-2  max-w-[180px] rounded-tl-xl rounded-tr-xl rounded-br-xl">
                    We can showcase our team members and highlight unique
                    things.
                  </div>
                  <p class="text-xs text-gray-400 mt-1">5:25 pm</p>
                </div>
              </div>

              <div>
                <div className="flex justify-end  gap-2 ">
                  <div class="bg-gray-100 p-2  max-w-[180px] rounded-tl-xl rounded-tr-xl rounded-bl-xl">
                    Let’s also brainstorm some new blog post ideas.
                  </div>
                  <div className="bottom-0">
                    <img
                      src="https://randomuser.me/api/portraits/women/24.jpg"
                      class="w-7 h-7 rounded-full  "
                    />
                  </div>
                </div>
                <p class="text-xs text-gray-400 mt-1 text-right pr-9">
                  5:25 pm
                </p>
              </div>

              <div class="flex justify-end">
                <div>
                  <div class="bg-blue-500 text-white p-2 rounded-tl-xl rounded-tr-xl rounded-bl-xl max-w-[180px]">
                    I like that idea, Sarah
                  </div>
                  <p class="text-xs text-gray-400 text-right mt-1">5:26 pm</p>
                </div>
              </div>
            </div>

            <div className="m-5 bg-white flex items-center justify-between rounded-full">
              <div className="flex items-center gap-2">
                <img
                  src="/images/galaxy.jpeg"
                  alt=""
                  className="w-10 h-10 rounded-full p-1"
                />

                <h3 className="text-gray-400 text-sm">Write a message...</h3>
              </div>
              <div className="p-2">
                <button class="px-5 py-2 rounded-full bg-linear-to-t from-orange-400 to-yellow-400 text-white font-medium shadow-lg">
                  Send
                </button>
              </div>
            </div>

            <div className="h-auto flex items-center justify-between mb-5 bg-white  rounded-full">
              <div>
                <div className="flex gap-1 items-center ">
                  <div className=" ">
                    <img
                      src="/images/galaxy.jpeg"
                      alt=""
                      className="w-10 h-10 rounded-full p-1"
                    />
                  </div>
                  <div className="text-sm ">
                    <h3 className="text-gray-400">Write a message...</h3>
                  </div>
                </div>
              </div>
              <div className="p-2">
                <button class="px-5 py-2 rounded-full bg-linear-to-t from-orange-400 to-yellow-400 text-white font-medium shadow-lg">
                  Send
                </button>
              </div>
            </div>
          </div>

          <div class="w-[320px] bg-white rounded-2xl shadow-lg p-5 m-5">
            <div className="flex items-center justify-between mb-4">
              <h3 class="text-sm font-semibold text-black">Shared Files</h3>
              <a href="#" class="text-sm text-indigo-500 font-medium">
                Show All
              </a>
            </div>

            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 flex items-center justify-center rounded-lg bg-green-50">
                  <span class="text-green-600 font-bold">X</span>
                </div>

                <div class="flex-1">
                  <div
                    class="flex items-center justify-between
          "
                  >
                    <p class="text-sm font-semibold text-gray-800">
                      O.P Marketing Research
                    </p>
                    <p class="text-xs text-gray-400">Sep 5, 2023</p>
                  </div>
                  <p class="text-xs text-gray-400 mt-1">183 MB</p>
                </div>
              </div>

              <hr class="border-t border-gray-200" />

              <div class="flex items-center gap-3">
                <div class="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50">
                  <span class="text-blue-700 font-bold">Ps</span>
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <p class="text-sm font-bold text-gray-800">
                      Banners Arci project.ai
                    </p>
                    <p class="text-xs text-gray-400">Aug 3, 2023</p>
                  </div>
                  <p class="text-xs text-gray-400 mt-1">239 MB</p>
                </div>
              </div>

              <hr class="border-t border-gray-100" />

              <div class="flex items-center gap-3">
                <div class="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-50">
                  <span class="text-orange-700 font-bold">Ai</span>
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <p class="text-sm font-bold text-gray-800">Logos Arci.ai</p>
                    <p class="text-xs text-gray-400">Jun 8, 2023</p>
                  </div>
                  <p class="text-xs text-gray-400 mt-1">179 MB</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Third Col */}

        <div className="col-span-4">
          <div class="w-[320px] bg-white rounded-2xl shadow-lg p-5 m-5">
            <div className="flex items-center justify-between mb-4 gap-3">
              {/* <h3 class="text-sm font-semibold text-black">Shared Files</h3> */}

              <button className="rounded-2xl bg-gray-200 w-full p-2 text-start flex gap-2 items-center">
                <FaSearch className="text-gray-400" />
                <span className="text-gray-400">Search Chats </span>
              </button>
              <a href="#" class="text-2xl text-purple-400 font-bold">
                <FaPenSquare />
              </a>
            </div>

            <hr class="border-t border-gray-200 py-1" />

            <div class="space-y-3">
              <div class="flex items-center justify-between gap-3">
                <div class="">
                  <img
                    src="https://randomuser.me/api/portraits/women/21.jpg"
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                <div>
                  <p class="text-sm font-semibold text-gray-800">
                    Melanie Gutmann
                  </p>
                  <p class="text-xs text-gray-400 mt-1 flex gap-1">
                    <span className="text-red-700">
                      <FaPhoneAlt />
                    </span>
                    You missed voice call
                  </p>
                </div>

                <div>
                  <p class="text-xs text-gray-400 ">
                    11:01 AM
                    <span className="text-lg">
                      <TiPin className="text-lg" />
                    </span>
                  </p>
                </div>
              </div>

              <hr class="border-t border-gray-200" />

              <div class="flex items-center justify-between gap-3">
                <div class="">
                  <img
                    src="https://randomuser.me/api/portraits/women/24.jpg"
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                <div className="">
                  <p class="text-sm font-semibold text-gray-800">
                    Olson Project
                  </p>
                  <p class="text-xs text-gray-400 mt-1 flex gap-1 items-center">
                    <span className="w-6 h-6 ">
                      <img
                        src="https://randomuser.me/api/portraits/women/21.jpg"
                        alt=""
                        className="rounded-full"
                      />
                    </span>
                    Just uploaded doc...
                  </p>
                </div>

                <div>
                  <p class="text-xs text-gray-400 ">
                    03:12 PM
                    <span className="text-lg">
                      <TiPin className="text-lg" />
                    </span>
                  </p>
                </div>
              </div>

              <hr className="border-t border-gray-200" />

              <div class="flex items-center justify-between gap-3">
                <div class="">
                  <img
                    src="https://randomuser.me/api/portraits/men/11.jpg"
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                <div>
                  <p class="text-sm font-semibold text-gray-800">
                    Brandon Kutch
                  </p>
                  <p class="text-xs text-gray-400 mt-1 flex gap-1">
                    Brandon Kutch is typing...
                  </p>
                </div>

                <div className="">
                  <p class="text-xs text-purple-400 ">
                    2:34 PM
                    <span className="text-sm bg-purple-400 text-white rounded-full w-5 h-5  items-center justify-center flex gap-1 ">
                      {" "}
                      5
                    </span>
                  </p>
                </div>
              </div>

              <hr className="border-t border-gray-200" />

              <div class="flex items-center justify-between gap-3">
                <div class="">
                  <img
                    src="https://randomuser.me/api/portraits/women/21.jpg"
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                <div>
                  <p class="text-sm font-semibold text-gray-800">
                    Brandon Kutch
                  </p>
                  <p class="text-xs text-gray-400 mt-1 flex gap-1">
                    Please, check last updates...
                  </p>
                </div>

                <div className="">
                  <p class="text-xs text-gray-400 ">Jun 17</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[320px] bg-gray-100 border-[3px] border-dashed border-white h-auto rounded-2xl m-5 p-5">
            <div className="flex flex-col justify-center items-center">
              <h1 className="font-bold text-black text-xl">
                Drop to Upload Files
              </h1>
              <h3 className="text-gray-400 text-sm font-semibold">
                Maximum upload size:{" "}
                <span className="text-black font-bold text-lg">20 MB</span>
              </h3>

              <span className="mt-3 text-gray-400 text-[15px]">
                in JPEG, ZIP, PDF
              </span>
            </div>

            <div class="mt-4 flex justify-center">
              <button class="px-7 py-3 rounded-full bg-linear-to-t from-orange-400 to-yellow-400 text-white font-medium shadow-sm flex gap-1">
                <span className="">
                  <FaFileUpload />
                </span>{" "}
                Upload
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatsComponent;
