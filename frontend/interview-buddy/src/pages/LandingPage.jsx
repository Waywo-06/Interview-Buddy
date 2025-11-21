import React, { useState } from 'react';
import Modal from "../components/Modal";


import HERO from '../assets/HERO.png';
import { APP_FEATURES } from "../utils/data.js";  
import { useNavigate } from "react-router-dom";
import { LuSparkles } from 'react-icons/lu';

const LandingPage = () => {
  const navigate = useNavigate();

  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');

  const handleCTA = () => {};

  return (
    <>
    <div className="container mx-auto px-4 pt-6 pb-[200px] relative z-10">
    {/*Header */}
    <header className="flex justify-between items-center mb-16">
      <div className="text-xl text-black font-bold">
        Interview Buddy AI
      </div>
      <button
        className="bg-linear-to-r from-[#003087] to-[#7AB8FF] text-sm font-semibold text-white px-7 py-2.5 rounded-full hover:bg:-black hover:text-white border border-white transition-colors cursor-pointer"
        onClick={() => setOpenAuthModal(true)}
        >
          login / Sign Up
        </button>
    </header>

    {/* Hero Content */}
    <div className="flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2 mb-8 md:mb-0">
        <div className="flex items-center justify-left mb-2">
          <div className="flex items-center gap-2 text-[13px] text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full border border-blue-300">
            <LuSparkles /> AI Powered
            </div>
          </div>

          <h1 className="text-5xl text-black font-medium mb-6 leading-tight">
            Ace Interviews with <br />
            <span className="text-transparent bg-clip-text bg-[radial-gradient(circle,_#003087_0%,_#7AB8FF_100%)] bg-[length:200%_200%] animate-text-shine font-semibold">
              Interview Buddy AI
              </span>{""}
                Prep
              </h1>
            </div>

                  <div className="w-full md:w-1/2">
        <p className="text-[17px] text-gray-900 mr-0 md:mr-20 mb-6">
          Transform your interview preparation with Interview Buddy AI, your personal AI-powered interview coach. 
          Practice, get feedback, and improve your skills anytime, anywhere.
          </p>

        <button
          className="bg-black text-sm font-semibold text-white px-7 py-2.5 rounded-full hover:bg-yellow-100 hover:text-black border border-yellow-50 hover:border-yellow-300 transition-colors cursor-pointer"
          onClick={handleCTA}
          >
          Get Started
          </button>

        </div>
      </div>
    </div>

  <div className="w-full min-h-full relative z-10 mb-56">
    <div>
        <section className="flex items-center justify-center -mt-36">
        <img
          src={HERO}
          alt="Hero Image"
          className="w-[80vw] rounded-lg" 
        />
      </section>
    </div>
  </div>
);

    <div className="w-full min-h-full bg-[#FFFCEF] mb-10">
      <div className="container mx-auto px-4 pt-10 pb-20">
        <section className="mt-5">
          <h2 className="text-2xl font-medium text-center mb-12">
            Features That Make You Shine
          </h2>

          <div className="flex flex-col items-center gap-8">
            {/*First 3 cards*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              {APP_FEATURES.slice(0, 3).map((feature) => (
                <div key={feature.id} 
                className="bg-[#FFFEF8] p-6 rounded-xl shadow-xs hover:shadow-lg shadow-blue 100 transition border border-blue-100">

                  <h3 className="text-base font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>

            {/*Remaining 2 cards*/}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {APP_FEATURES.slice(3).map((feature) => (
                <div key={feature.id} 
                className="bg-[#FFFEF8] p-6 rounded-xl shadow-xs hover:shadow-lg shadow-lg shadow-blue-100 transition border border-blue-100">

                  <h3 className="text-base font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>

  <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage('login');
        }}
        hideHeader
      >
        <div>
          {currentPage === "login" && (
            <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === "signup" && (
            <Signup setCurrentPage={setCurrentPage} />
          )}
        </div>
      </Modal>
    </>
  );
};

export default LandingPage; 