import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";
import { FaCopy } from "react-icons/fa";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const allPaste = useSelector((state) => state.paste.pastes);
  const paste = allPaste.filter((p) => p.id === id)[0];
  return (
    <div className="flex flex-col bg-[url('/img1.jpg')]  h-screen bg-cover ">
      <div className=" bg-white/6  w-[90%] mx-auto mt-[2rem] h-[39rem] overflow-hidden rounded-2xl  ">
        
        <div className="flex flex-row  bg-gradient-to-bl from-black to-[#542a5e]">
          <div className="  w-full h-[4rem] text-center font-bold ">
            <input
              type="text"
              placeholder="Enter title here"
              value={paste.title}
              className="text-[2rem] bg-[url('/img2.webp')] font-bold bg-clip-text text-transparent text-center font-serif p-2 max-[550px]:text-2xl max-[550px]:mt-2  "
              disabled
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <button
            className=" text-[gray] p-2 rounded text-[2rem] min-w-[40px] "
            onClick={() => {
              navigator.clipboard.writeText(paste.content.value);
              toast.success("copied to clipboard");
            }}
          >
            <FaCopy className=" max-[550px]:text-2xl max-[416px]:text-xl  max-[416px]:relative max-[416px]:right-[16rem] " />
          </button>
        </div>
        {/* textcontent */}
        <div>
          <textarea
            className=" w-full sm:p-[4rem] font-[Geometric] text-base p-5 "
            value={paste.content.value}
            placeholder="Enter content here"
            disabled
            onChange={(e) => setValue(e.target.value)}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
