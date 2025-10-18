import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Paste from "./Paste";
import { CiSearch } from "react-icons/ci";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();

  const pasteId = searchParams.get("pasteId");
  const allPaste = useSelector((state) => state.paste.pastes);
  useEffect(() => {
    if (pasteId) {
      const paste = allPaste.find((p) => p.id === pasteId);
      setTitle(paste.title);
      setValue(paste.content.value);
    }
  }, [pasteId]);
  function createPaste() {
    const paste = {
      title: title,
      content: { value },
      id: pasteId || Date.now().toString(35),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      // Update existing paste logic here
      dispatch(updateToPastes(paste));
    } else {
      // Create new paste logic here
      dispatch(addToPastes(paste));
    }
    //after creating or updating the paste, clear the form and search params
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <>
      <div className="bg-[url('/img1.jpg')]  h-screen bg-cover">
        <div className="flex flex-row  justify-evenly mx-[clamp(1rem,2vw,3rem)]  ">
          <input
            type="text"
            placeholder="Enter title here....."
            className=" p-[clamp(0.7rem,2vw,1rem)] rounded-lg border-2 mt-[1rem] ml-[0.7rem,5vw,5rem)]  w-full h-[clamp(2.8rem,2vw,3rem)]  bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 text-[clamp(0.8rem,2vw,1rem)] font-normal text-black "
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {/* search bar */}
          <CiSearch className="text-4xl relative right-[3rem] top-[1.4rem]" />
          {/* button */}
          <button
            onClick={createPaste}
            className=" relative h-[clamp(2.8rem,2vw,3rem)]  w-[clamp(80px,100%,190px)] text-[clamp(0.8rem,2vw,1rem)] rounded-lg bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-black
          
          font-semibold overflow-hidden mt-[1rem] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2  "
          >
            <span className="absolute inset-0 hover:shimmer"></span>

            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
        </div>
        {/* content box */}
        <div>
          <div className="flex flex-col items-center  ">
            <textarea
              className="border-2 rounded-2xl mt-[3rem] p-6 w-[clamp(300px,80%,1200px)] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2  bg-white/20 font-normal text-[1.1rem]"
              value={value}
              placeholder="Enter content here"
              onChange={(e) => setValue(e.target.value)}
              rows={20}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
