
"use client";

import { useState,useEffect } from "react";
export default function PasswordGenerator() {

const [length, setLength] = useState<number>(8);
const [capital, setCapital] = useState(false);
const [small, setSmall] = useState(false);
  const [number, setNumber] = useState(false);
  const [symbol, setSymbol] = useState(false);
  const [password, setPassword] = useState("Please select at least one option!");
  
  useEffect(() => {
    setPassword("Please select at least one option!")
  }, []);
  
  
  
  const generatePassword = () => {
    let chars = "";
    
    if (capital) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (small) chars += "abcdefghijklmnopqrstuvwxyz";
    if (number) chars += "0123456789";
    if (symbol) chars += "-+=?/><.,|\\{}[]()*@!#$%^&`~";
    
    if (!chars) {
      setPassword("Please select at least one option!");
      return;
    }
    
    let result = "";
    
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }

    setPassword(result);
  };

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);

      const btn = document.getElementById("copyBtn");

      if (btn) {
        btn.textContent = "Copied";

        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1500);
      }
    } catch (error) {
      console.log(error);
    }
  };
console.log({capital,small,number,symbol,password})
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center gap-10 text-white p-5 font-sans bg-gradient-to-br from-[#3a1e2f] to-[#2b5876]">
      <h1 className="text-center text-2xl font-semibold ">
        Random Password Generator App
      </h1>
      

      <div className="flex flex-wrap gap-4 justify-center mb-6 w-full max-w-full ">
        <div className="bg-teal-400 text-black p-6 rounded-lg w-36 text-center border-2 border-black">
          <label className="block mb-5">Choose Length</label>
          <input
            type="number"
            min={4}
            max={32}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            // className=" rounded "
          />
        </div>

        <div className="bg-teal-400 text-black p-4 rounded-lg w-36 text-center border-2 border-black">
          <label className="block mb-2">Capital Letters</label>
          <input
            type="checkbox"
            autoComplete="off"
            checked={capital}
            onChange={() => setCapital(!capital)}
          />
        </div>

        <div className="bg-teal-400 text-black p-4 rounded-lg w-36 text-center border-2 border-black">
          <label className="block mb-2">Small Letters</label>
          <input
            type="checkbox"
            autoComplete="off"
            checked={small}
            onChange={() => setSmall(!small)}
          />
        </div>

        <div className="bg-teal-400 text-black p-4 rounded-lg w-36 text-center border-2 border-black">
          <label className="block mb-2">Numbers</label>
          <input
            type="checkbox"
            autoComplete="off"
            checked={number}
            onChange={() => setNumber(!number)}
          />
        </div>

        <div className="bg-teal-400 text-black p-4 rounded-lg w-36 text-center border-2 border-black">
          <label className="block mb-2">Symbols</label>
          <input
            type="checkbox"
            autoComplete="off"
            checked={symbol}
            onChange={() => setSymbol(!symbol)}
          />
        </div>
      </div>

      <input
      type="text"
      autoComplete="off"
        value={password}
        readOnly
        className="w-4/5 text-center max-w-xl min-h-[50px] resize-none rounded-lg p-3 text-lg mb-5 text-black bg-[white]"
      />



      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={generatePassword}
          className="w-45 h-12 bg-teal-400 text-black rounded-lg hover:bg-sky-500 transition"
        >
          Generate Password
        </button>

        <button
          id="copyBtn"
          onClick={copyPassword}
          className="w-45 h-12 bg-teal-400 text-black rounded-lg hover:bg-sky-500 transition"
        >
          Copy
        </button>
      </div>
    </div>
  );
}








