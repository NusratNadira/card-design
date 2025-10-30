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

const CardComponents = () => {
  const [counter, setCounter] = useState(0);

  const cardinfo = [
    {
      name: "Myrtie May",
      img: "https://images.pexels.com/photos/4010464/pexels-photo-4010464.jpeg",
      prof: "Head Of Global product",
    },
    {
      name: "Blanche Pearson",
      img: "https://images.pexels.com/photos/31452874/pexels-photo-31452874.jpeg",
      prof: "Sales Manager",
    },
    {
      name: "Laura French",
      img: "https://images.pexels.com/photos/17717992/pexels-photo-17717992.jpeg",
      prof: "External Consultant",
    },
  ];

  const cardDes = [
    {
      title: "App Development",
      team: "Marketing Team",
      timeLeft: "1 WEEKS LEFT",
      percent: 34,
      avatars: [
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
      ],
      color: "bg-pink-500",
    },
    {
      title: "Web Design",
      team: "Core UI Team",
      timeLeft: "3 WEEKS LEFT",
      percent: 76,
      avatars: [
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      ],
      color: "bg-emerald-500",
    },
    {
      title: "Leading Page",
      team: "Marketing Team",
      timeLeft: "2 Days LEFT",
      percent: 4,
      avatars: [
        "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg",
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      ],
      color: "bg-blue-500",
    },
    {
      title: "Business Compare",
      team: "Marketing Team",
      timeLeft: "1 MONTH LEFT",
      percent: 90,
      avatars: [
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      ],
      color: "bg-orange-400",
      icon: " ",
    },
  ];

  return (
    <div className="bg-gray-300 py-10 px-10">
      <div className="my-10">
        <div className="md:flex items-center justify-center px-6 py-20 sm:inline ">
          {cardinfo.map((item, idx) => (
            <div
              key={idx}
              className={`bg-white w-[350px] ${
                idx === 1 ? "min-h-[480px]" : "min-h-[405px]"
              }  flex items-center justify-center card-shadow m-3 rounded text-center p-4 hover:scale-150 hover:bg-gray-50 duration-300`}
            >
              <div>
                <img
                  src={item.img}
                  alt={item.name}
                  className="mx-auto mb-2 h-30 w-30 object-cover rounded-full p-4 "
                ></img>
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-gray-700 p-2">{item.prof}</p>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 mt-2 rounded-lg shadow-lg shadow-blue-300">
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-6 justify-center items-center">
        <div className="bg-white px-6 py-10 card-shadow shadow-lg max-w-[320px] max-h-[300px] rounded-3xl relative ">
          <div className="absolute bg-pink-600 w-14 h-14 flex items-center justify-center rounded-full shadow-md -top-6 left-3">
            <FaBookmark className="text-white text-xl" />
          </div>
          <h1 className="font-bold text-[25px] mb-2">App Development</h1>
          <p className="flex items-center gap-3">
            <FaTeamspeak /> <span>Marketing Team </span>
          </p>
          <p className="flex items-center gap-3">
            {" "}
            <FaCalendarDay /> <span>1 week left </span>
          </p>

          <hr className="text-gray-400 mb-2 mt-2" />

          <h1 className="font-bold text-[18px]">Team Members Progress</h1>

          <div className="flex flex-row gap-2 items-center justify-between mt-2">
            <div className="basis-2/3 ">
              <div className="flex gap-2">
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
              </div>
            </div>
            <span className="basis-1/3">34%</span>
          </div>
        </div>
        <div className="bg-white px-6 py-10 card-shadow shadow-lg max-w-[320px] max-h-[300px] rounded-3xl relative">
          <div className="absolute bg-green-600 w-14 h-14 flex items-center justify-center rounded-full shadow-md -top-6 left-3">
            <FaLaptopCode className="text-white text-xl" />
          </div>
          <h1 className="font-bold text-[25px] mb-2">Web Design</h1>
          <p className="flex items-center gap-3">
            <FaTeamspeak /> <span>Core UI Design</span>
          </p>
          <p className="flex items-center gap-3">
            {" "}
            <FaCalendarDay /> <span>3 weeks left </span>
          </p>

          <hr className="text-gray-400 mb-2 mt-2" />

          <h1 className="font-bold text-[18px]">Team Members Progress</h1>

          <div className="flex flex-row gap-2 items-center justify-between mt-2">
            <div className="basis-2/3 ">
              <div className="flex gap-2">
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
              </div>
            </div>
            <span className="basis-1/3">76%</span>
          </div>
        </div>

        <div className="bg-white px-6 py-10 card-shadow shadow-lg max-w-[320px] max-h-[300px] rounded-3xl relative">
          <div className="absolute bg-blue-600 w-14 h-14 flex items-center justify-center rounded-full shadow-md -top-6 left-3">
            <FaInbox className="text-white text-xl" />
          </div>
          <h1 className="font-bold text-[25px] mb-2">Leading Page</h1>
          <p className="flex items-center gap-3">
            <FaTeamspeak /> <span>Marketing Team </span>
          </p>
          <p className="flex items-center gap-3">
            {" "}
            <FaCalendarDay /> <span>2 weeks left </span>
          </p>

          <hr className="text-gray-400 mb-2 mt-2" />

          <h1 className="font-bold text-[18px]">Team Members Progress</h1>

          <div className="flex flex-row gap-2 items-center justify-between mt-2">
            <div className="basis-2/3 ">
              <div className="flex gap-2">
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
              </div>
            </div>
            <span className="basis-1/3">4%</span>
          </div>
        </div>

        <div className="bg-white px-6 py-10 card-shadow shadow-lg max-w-[320px] max-h-[300px] rounded-3xl relative">
          <div className="absolute bg-amber-600 w-14 h-14 flex items-center justify-center rounded-full shadow-md -top-6 left-3">
            <FaClock className="text-white text-xl" />
          </div>
          <h1 className="font-bold text-[25px] mb-2">Business Compare</h1>
          <p className="flex items-center gap-3">
            <FaTeamspeak /> <span>Marketing Team </span>
          </p>
          <p className="flex items-center gap-3">
            {" "}
            <FaCalendarDay /> <span>5 weeks left </span>
          </p>

          <hr className="text-gray-400 mb-2 mt-2" />

          <h1 className="font-bold text-[18px]">Team Members Progress</h1>

          <div className="flex flex-row gap-2 items-center justify-between mt-2">
            <div className="basis-2/3 ">
              <div className="flex gap-2">
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
                <img
                  className="w-[30px] h-[30px] rounded-full"
                  src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
                />
              </div>
            </div>
            <span className="basis-1/3">90%</span>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-16 gap-4">
        <div className=" w-80 bg-white items-center justify-center  rounded-lg shadow-lg card-shadow overflow-hidden mt-5 mb-5 ">
          <p className="px-3 pt-3 font-bold text-sky-400">Beginner Friendliy</p>
          <div className="relative">
            <img
              className="h-44 w-full px-3 py-3 rounded-3xl object-cover"
              src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
              alt=""
            />

            <div className="absolute top-3 left-3 bg-amber-400 text-white px-2  rounded-[5px]">
              Free
            </div>
          </div>
          <p className="pl-3 font-bold text-1xl mb-2">
            Javascript Bootcamp for Absolute Beginner
          </p>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaRegClock />
            <p>1:34:23 Minutes</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaAddressCard />
            <p className="">3 Lessons</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700 ">
            <FaCodeBranch /> <p>Vanilla JS</p>
          </div>
          <div className="m-2 ">
            <button className="bg-blue-600 text-white  rounded-lg py-3 mb-2 w-full mt-1 ">
              Buy Lesson
            </button>
          </div>
        </div>

        <div className=" w-80 bg-white items-center justify-center  rounded-lg shadow-lg card-shadow overflow-hidden mt-5 mb-5 ">
          <p className="px-3 pt-3 font-bold text-sky-400">Intermediate</p>
          <div className="relative">
            <img
              className="h-44 w-full px-3 py-3 rounded-3xl object-cover"
              src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
              alt=""
            />

            <div className="absolute top-3 left-3 bg-amber-400 text-white px-2  rounded-[5px]">
              $12
            </div>

            <div className="absolute top-3 right-3 bg-amber-400 text-white px-2  rounded-[5px]">
              20% Discount
            </div>
          </div>
          <p className="pl-3 font-bold text-1xl mb-2">
            Javascript Bootcamp for Absolute Beginner
          </p>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaRegClock />
            <p>1:34:23 Minutes</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaAddressCard />
            <p className="">3 Lessons</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700 ">
            <FaCodeBranch /> <p>Vanilla JS</p>
          </div>
          <div className="m-2 ">
            <button className="bg-blue-600 text-white  rounded-lg py-3 mb-2 w-full mt-1 ">
              Buy Lesson
            </button>
          </div>
        </div>

        <div className=" w-80 bg-white items-center justify-center  rounded-lg shadow-lg card-shadow overflow-hidden mt-5 mb-5 ">
          <p className="px-3 pt-3 font-bold text-sky-400">Beginner Friendliy</p>
          <div className="relative">
            <img
              className="h-44 w-full px-3 py-3 rounded-3xl object-cover"
              src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
              alt=""
            />

            <div className="absolute top-3 left-3 bg-amber-400 text-white px-2  rounded-[5px]">
              Free
            </div>
          </div>
          <p className="pl-3 font-bold text-1xl mb-2">
            Javascript Bootcamp for Absolute Beginner
          </p>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaRegClock />
            <p>1:34:23 Minutes</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700">
            <FaAddressCard />
            <p className="">3 Lessons</p>
          </div>
          <div className="flex pl-3 items-center gap-1 text-gray-700 ">
            <FaCodeBranch /> <p>Vanilla JS</p>
          </div>
          <div className="m-2 ">
            <button className="bg-blue-600 text-white  rounded-lg py-3 mb-2 w-full mt-1 ">
              Buy Lesson
            </button>
          </div>
        </div>
      </div>
      {/* 4th card design */}
      <div className=" bg-[url(/images/galaxy.jpeg)] bg-cover bg-center h-screen justify-center items-center flex gap-4">
        <div className=" w-[280px] h-auto p-5  bg-white/0 backdrop-blur-sm  justify-between  rounded-lg    border-2 border-gray-500 mt-8">
          <p className=" pt-3 font-medium text-white">Intro</p>
          <h1 className="font-bold text-white text-2xl">
            $19 <span className="text-gray-500 text-sm">/Month</span>
          </h1>
          <p className="text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, vel!
          </p>

          <ul className="text-justify leading-3 ">
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3 pb-3 ">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
          </ul>

          <button className="bg-blue-600 text-white  rounded-lg py-3  w-full mt-1  ">
            Choose Plan
          </button>
        </div>

        <div className=" w-[280px] h-auto p-5  bg-white/0 backdrop-blur-sm  justify-between  rounded-lg    border-2 border-gray-500 ">
          <p className=" pt-3 font-medium text-white">Intro</p>
          <h1 className="font-bold text-white text-2xl">
            $19 <span className="text-gray-500 text-sm">/Month</span>
          </h1>
          <p className="text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, vel!
          </p>

          <ul className="text-justify leading-3 ">
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3 pb-3 ">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
          </ul>

          <button className="bg-blue-600 text-white  rounded-lg py-3  w-full mt-1  ">
            Choose Plan
          </button>
        </div>

        <div className=" w-[280px] h-auto p-5  bg-white/0 backdrop-blur-sm  justify-between  rounded-lg    border-2 border-gray-500 mt-8">
          <p className=" pt-3 font-medium text-white">Intro</p>
          <h1 className="font-bold text-white text-2xl">
            $19 <span className="text-gray-500 text-sm">/Month</span>
          </h1>
          <p className="text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, vel!
          </p>

          <ul className="text-justify leading-3 ">
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>

            <li className="flex items-justify gap-2 pt-3 pb-3 ">
              <FaCheckCircle className="text-blue-700" />{" "}
              <span className="text-gray-300 text-sm font-semibold">
                All limited links
              </span>
            </li>
          </ul>

          <button className="bg-blue-600 text-white  rounded-lg py-3  w-full mt-1  ">
            Choose Plan
          </button>
        </div>
      </div>
      {/* 5th card design */}
      <div className="flex gap-4 bg-linear-to-tl bg-linear-to-tr from-blue-400  to-slate-700 justify-center items-center py-10 mt-10">
        <div className="w-[350px] h-auto justify-around text-gray-200 rounded-lg text-justify bg-linear-to-b from-gray-500 to-slate-800">
          <div className=" m-1 p-8 bg-gradient-to-tl from-gray-600">
            <p className="leading-10">
              It was the best os times, it was the worst of times.it was the age
              of wisdom, It was the age of foolishness.It was the best os times,
              it was the worst of times.It was the age of foolishness.
            </p>
            <p className="text-white text-sm pt-5">Charles Dickens</p>
            <p className="text-white text-sm pt-2">A Tale of two Cities</p>
          </div>
        </div>
        <div className="w-[350px] h-auto justify-around text-gray-200 rounded-lg text-justify bg-linear-to-b from-gray-500 to-slate-800">
          <div className=" m-1 p-8 bg-gradient-to-tl from-gray-600">
            <p className="leading-10">
              It was the best os times, it was the worst of times.it was the age
              of wisdom, It was the age of foolishness.It was the best os times,
              it was the worst of times.It was the age of foolishness.
            </p>
            <p className="text-white text-sm pt-5">Charles Dickens</p>
            <p className="text-white text-sm pt-2">A Tale of two Cities</p>
          </div>
        </div>

        <div className="w-[350px] h-auto justify-around text-gray-200 rounded-lg text-justify bg-linear-to-b from-gray-500 to-slate-800">
          <div className=" m-1 p-8 bg-gradient-to-tl from-gray-600">
            <p className="leading-10">
              It was the best os times, it was the worst of times.it was the age
              of wisdom, It was the age of foolishness.It was the best os times,
              it was the worst of times.It was the age of foolishness.
            </p>
            <p className="text-white text-sm pt-5">Charles Dickens</p>
            <p className="text-white text-sm pt-2">A Tale of two Cities</p>
          </div>
        </div>
      </div>

      

     
    </div>
  );
};

export default CardComponents;
