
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

















// "use client";

// import { useState } from "react";

// export default function PasswordGenerator() {
//   const [length, setLength] = useState<number>(8);
//   const [capital, setCapital] = useState(false);
//   const [small, setSmall] = useState(false);
//   const [number, setNumber] = useState(false);
//   const [symbol, setSymbol] = useState(false);
//   const [password, setPassword] = useState("");

//   const generatePassword = () => {
//     let chars = "";

//     if (capital) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     if (small) chars += "abcdefghijklmnopqrstuvwxyz";
//     if (number) chars += "0123456789";
//     if (symbol) chars += "-+=?/><.,|\\{}[]()*@!#$%^&`~";

//     if (!chars) {
//       setPassword("Please select at least one option!");
//       return;
//     }

//     let result = "";

//     for (let i = 0; i < length; i++) {
//       const randomIndex = Math.floor(Math.random() * chars.length);
//       result += chars[randomIndex];
//     }

//     setPassword(result);
//   };

//   const copyPassword = async () => {
//     try {
//       await navigator.clipboard.writeText(password);

//       const btn = document.getElementById("copyBtn");

//       if (btn) {
//         btn.textContent = "Copied";

//         setTimeout(() => {
//           btn.textContent = "Copy";
//         }, 1500);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <>
//       <div className="container">
//         <h1>Random Password Generator App</h1>

//         <div className="options">

//           <div className="box">
//             <label>Choose Length</label>
//             <input
//               type="number"
//               min={4}
//               max={32}
//               value={length}
//               onChange={(e) => setLength(Number(e.target.value))}
//             />
//           </div>

//           <div className="box">
//             <label>Capital Letters</label>
//             <input
//               type="checkbox"
//               checked={capital}
//               onChange={() => setCapital(!capital)}
//             />
//           </div>

//           <div className="box">
//             <label>Small Letters</label>
//             <input
//               type="checkbox"
//               checked={small}
//               onChange={() => setSmall(!small)}
//             />
//           </div>

//           <div className="box">
//             <label>Numbers</label>
//             <input
//               type="checkbox"
//               checked={number}
//               onChange={() => setNumber(!number)}
//             />
//           </div>

//           <div className="box">
//             <label>Symbols</label>
//             <input
//               type="checkbox"
//               checked={symbol}
//               onChange={() => setSymbol(!symbol)}
//             />
//           </div>

//         </div>

//         <textarea
//           value={password}
//           readOnly
//           className="textarea"
//         />

//         <div className="buttons">
//           <button onClick={generatePassword}>
//             Generate Password
//           </button>

//           <button id="copyBtn" onClick={copyPassword}>
//             Copy
//           </button>
          
//         </div>
//       </div>

//       <style jsx>{`
//         .container {
//           min-height: 100vh;
//           width:100vw;
        
//           background: linear-gradient(135deg, #1e1e2f, #2b5876);  
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           padding: 20px;
//            box-sizing: border-box;
//           font-family: Arial, sans-serif;
//         }

//         h1 {
//           text-align: center;
//           margin-bottom: 30px;
//         }

//         .options {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 15px;
//           justify-content: center;
//           margin-bottom: 30px;
//            width: 100%;
//   max-width: 100%;
//         }

//         .box {
//           background: #6ac0c0;
//           color: black;
//           padding: 15px;
//           border-radius: 10px;
//           width: 140px;
//           text-align: center;
//           border: 2px solid black;
//         }

//         .textarea {
//           width: 80%;
//           max-width: 600px;
//           height: 70px;
//           resize: none;
//           border-radius: 10px;
//           padding: 10px;
//           font-size: 18px;
//           margin-bottom: 20px;
//         }

//         .buttons {
//           display: flex;
//           gap: 15px;
//           flex-wrap: wrap;
//           justify-content: center;
//         }

//         button {
//           width: 220px;
//           height: 50px;
//           border: none;
//           border-radius: 8px;
//           cursor: pointer;
//           background: #92ffff8b;
//           transition: 0.3s;
//         }

//         button:hover {
//           background: #00b3ff;
//         }


//         @media (max-width: 768px) {
//           .box {
//             width: 90%;
//           }

//           .textarea {
//             width: 95%;
//           }

//           button {
//             width: 90%;
//           }
//         }
//       `}</style>
//     </>
//   );
// }






















// "use client";

// import { useState } from "react";

// export default function Home() {
//   const [length, setLength] = useState(8);
//   const [cLetters, setCLetters] = useState(false);
//   const [sLetters, setSLetters] = useState(false);
//   const [nLetters, setNLetters] = useState(false);
//   const [oLetters, setOLetters] = useState(false);
//   const [password, setPassword] = useState("");
//   const [copied, setCopied] = useState(false);

//   const generatePassword = () => {
//     let chars = "";

//     if (cLetters) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     if (sLetters) chars += "abcdefghijklmnopqrstuvwxyz";
//     if (nLetters) chars += "0123456789";
//     if (oLetters) chars += "-+=?/><.,|\\{}[]()*@!#$%^&`~";

//     if (!chars) {
//       setPassword("Please select at least one option!");
//       return;
//     }

//     let result = "";

//     for (let i = 0; i < length; i++) {
//       const rand = Math.floor(Math.random() * chars.length);
//       result += chars[rand];
//     }

//     setPassword(result);
//   };

//   const copyPassword = async () => {
//     try {
//       await navigator.clipboard.writeText(password);
//       setCopied(true);

//       setTimeout(() => {
//         setCopied(false);
//       }, 1500);
//     } catch (err) {
//       console.log(err);
//     }
//   };



// return (
//   <main className="h-full bg-[linear-gradient(135deg,#1e1e2f,#2b5876)] text-white flex flex-col items-center justify-center p-4">

//     <div className="w-full max-w-4xl mx-auto">

//       <h1 className="text-2xl md:text-3xl font-bold text-center mb-10">
//         Random Password Generator APP
//       </h1>

//       {/* OPTIONS */}
//       <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-4 mb-6 w-full">

//         <div className="bg-[#6ac0c0] text-black p-1 rounded text-center sm:w-40 md:w-40">
//           <p>Choose Length</p>
//           <input
//             type="number"
//             min={4}
//             max={32}
//             value={length}
//             onChange={(e) => setLength(Number(e.target.value))}
//             className="w-full p-2 rounded text-black"
//           />
//         </div>
                       
//         <div className="bg-[#6ac0c0] text-black p-1 rounded text-center w-full sm:w-40 md:w-40">
//           <p>Capital Letters</p>
//           <input
//             type="checkbox"
//             onChange={(e) => setCLetters(e.target.checked)}
//           />
//         </div>

//         <div className="bg-[#6ac0c0] text-black p-1 rounded text-center w-full sm:w-40 md:w-40">
//           <p>Small Letters</p>
//           <input
//             type="checkbox"
//             onChange={(e) => setSLetters(e.target.checked)}
//           />
//         </div>

//         <div className=" bg-[#6ac0c0] text-black p-1 rounded text-center w-full sm:w-40 md:w-40">
//           <p>Numbers</p>
//           <input
//             type="checkbox"
//             onChange={(e) => setNLetters(e.target.checked)}
//           />
//         </div>

//               <div className="bg-[#6ac0c0] text-black p-1 rounded text-center w-full sm:w-40 md:w-40">
//           <p>Symbols</p>
//           <input
//             type="checkbox"
//             onChange={(e) => setOLetters(e.target.checked)}
//           />
//         </div>

//       </div>
//       {/* OUTPUT */}

//       {/* BUTTONS */}
//       <div className="flex flex-col gap-3 items-center ">

//       <textarea
//         readOnly
//         spellCheck="false"
//         value={password}
//         placeholder="Generated password will appear here..."
//         className="h-18 p-3 rounded bg-white text-black resize-none text-center mb-4 text-sm sm:text-base"
//       />
//         <button
//           onClick={generatePassword}
//           className="h-13 w-40 bg-[#6ac0c0] hover:bg-[#00b3ff] text-black  sm:w-[40%] md:w-[20%] py-3 rounded transition duration-300"
//         >
//           Generate Code
//         </button>

//         <button
//           onClick={copyPassword}
//           className="h-13 w-40 bg-[#6ac0c0] hover:bg-[#00b3ff] text-black  sm:w-[40%]  md:w-[20%] py-3 rounded transition duration-300"
//         >
//           {copied ? "Copied!" : "Copy "}
//         </button>

//       </div>
//     </div>

//   </main>
// );

// }










// #00b3ff
