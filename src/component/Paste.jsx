import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import {
  MdDelete,
  MdEdit,
  MdShare,
  MdFileCopy,
  MdPageview,
} from "react-icons/md";
import {
  EmailShareButton,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import {
  EmailIcon,
  FacebookIcon,
  WhatsappIcon,
  TwitterIcon,
} from "react-share";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setsearchTerm] = useState("");
  const btnClass =
    " group-hover:opacity-90 group-hover:blur-[1px] hover:!opacity-100 hover:!blur-none transition-all ";

  const [showShareOptions, setShowShareOptions] = useState(false);

  const dispatch = useDispatch();
  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm?.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <>
      <div className=" conatiner mx-auto bg-[url('/img1.jpg')] w-full min-h-[60rem] bg-cover ">
        <div className="flex w-full max-w-[90%] sm:max-w-[600px] md:max-w-[1100px] lg:max-w-[1200px] gap-2   mx-auto  ">
          {/* input box */}
          <input
            type="search"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setsearchTerm(e.target.value)}
            className=" p-2 rounded-lg border-black border-2 mt-4 mx-[2rem] flex-grow  bg-white/20"
          ></input>
          {/* searchbar */}
          <div className=" flex  items-center">
            <CiSearch className="text-[32px] font-extrabold text-gray-900 relative right-20 top-2" />
          </div>
        </div>
        {/* paste list */}
        <div className="flex flex-col gap-9 mt-[2rem] sm:mx-[4rem] mx-2 rounded-[1rem] ">
          {filterData.length > 0 &&
            filterData.map((paste) => {
              return (
                <div
                  className="border-black border-2 rounded-[1rem] p-3 sm:p-[2rem] w-full bg-white/20"
                  key={paste?.id}
                >
                  {/* paste title */}
                  <div className="font-bold italic sm:text-[2.0rem] mb-[2rem]  text-[1.5rem] text-center font-[Geometric]">
                    {paste.title}
                  </div>
                  {/* paste content */}
                  <div className="line-clamp-3 font-[Geometric]">
                    {paste.content.value}
                  </div>

                  {/* date and buttons */}
                  <div className="flex flex-row gap-4 justify-between mt-[2rem]  max-[600px]:justify-center max-[600px]:flex-col ">
                    <div className=" p-1 text-sm font-extrabold  font-medium  font-[geometric]">
                      {new Date(paste.createdAt).toLocaleString("en-US", {
                        hour: "numeric",
                        minute: "numeric",
                        hour12: true,
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    {/* button */}
                    <div className="flex flex-row gap-2  max-[400px]:flex-wrap sm:justify-end justify-center group">
                      <div>
                        <Link to={`/?pasteId=${paste?.id}`}>
                          {/* Edit button */}
                          <button
                            className={`hidden md:inline-block  relative h-[32px] w-[85px] rounded-lg bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 text-black
          
          font-semibold overflow-hidden mt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2  `}
                          >
                            <span className="absolute inset-0 hover:shimmer "></span>
                            Edit
                          </button>
                          <button
                            className={`flex md:hidden justify-center items-center p-1 rounded bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 
          mt-2  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${btnClass} `}
                          >
                            <MdEdit className="text-gray-900 text-2xl " />
                          </button>
                        </Link>
                      </div>
                      {/* view button */}
                      <div>
                        <Link to={`/pastes/${paste?.id}`}>
                          <button
                            className=" hidden md:inline-block relative h-[32px] w-[85px] rounded-lg bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 text-black
          
          font-semibold overflow-hidden mt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 "
                          >
                            <span className="absolute inset-0 hover:shimmer "></span>
                            View
                          </button>
                          {/* view icon */}
                          <button
                            className={`flex md:hidden justify-center items-center p-1 rounded bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 
          mt-2  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${btnClass} `}
                          >
                            <MdPageview className="text-gray-900 text-2xl " />
                          </button>
                        </Link>
                      </div>
                      {/* Delete button */}
                      <div>
                        <button
                          className="hidden md:inline-block  relative h-[32px] w-[85px] rounded-lg bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 text-black
          
          font-semibold overflow-hidden mt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 "
                          onClick={() => handleDelete(paste?.id)}
                        >
                          <span className="absolute inset-0 hover:shimmer "></span>
                          Delete
                        </button>

                        {/* delete icon */}
                        <button
                          className={`flex md:hidden justify-center items-center p-1 rounded bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 
          mt-2  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${btnClass} `}
                          onClick={() => handleDelete(paste?.id)}
                        >
                          <MdDelete className="text-gray-900 text-2xl  " />
                        </button>
                      </div>
                      {/* Copy button */}
                      <div>
                        <button
                          className="  hidden md:inline-block relative h-[32px] w-[85px] rounded-lg bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 text-black
          
          font-semibold overflow-hidden mt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 "
                          onClick={() => {
                            let textcopy = JSON.stringify(paste?.content);
                            window.navigator.clipboard.writeText(textcopy);

                            toast.success("copied to clipboard");
                          }}
                        >
                          <span className="absolute inset-0 hover:shimmer "></span>
                          Copy
                        </button>
                        <button
                          className={`flex md:hidden justify-center items-center p-1 rounded bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 
          mt-2  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${btnClass} `}
                        >
                          <MdFileCopy className="text-gray-900 text-2xl hover:0pacity " />
                        </button>
                      </div>
                      {/* Share button */}
                      <div>
                        <button
                          className=" hidden md:inline-block relative  h-[32px] w-[85px] rounded-lg bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 text-black
          
          font-semibold overflow-hidden mt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 "
                          onClick={() => {
                            console.log("Clicked");
                            setShowShareOptions(!showShareOptions);
                          }}
                        >
                          <span className="absolute inset-0 hover:shimmer "></span>
                          Share
                        </button>
                        <button
                          className={`flex md:hidden justify-center items-center p-1 rounded bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 
          mt-2  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${btnClass} `}
                          onClick={() => {
                            console.log("Clicked");
                            setShowShareOptions(!showShareOptions);
                          }}
                        >
                          <MdShare className="text-gray-900 text-2xl text-center" />
                        </button>
                        {showShareOptions && (
                          <div className=" sm:relative fixed  rounded p-3 bg-gradient-to-r from-black via-[#3d1a46]  to-[#4a1e46]  sm:top-8 sm:left-8  left-0">
                            <div className="flex gap-2 mt-2 sm:flex-row flex-col">
                              <FacebookShareButton
                                url={window.location.href}
                                quote={paste?.title}
                              >
                                <FacebookIcon size={32} round />
                              </FacebookShareButton>

                              <WhatsappShareButton
                                url={window.location.href}
                                title={paste?.title}
                              >
                                <WhatsappIcon size={32} round />
                              </WhatsappShareButton>

                              <TwitterShareButton
                                url={window.location.href}
                                title={paste?.title}
                              >
                                <TwitterIcon size={32} round />
                              </TwitterShareButton>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
};

export default Paste;
