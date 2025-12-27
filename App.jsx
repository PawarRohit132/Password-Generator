import { useState,useCallback, useEffect, useRef } from 'react'


function App() {
  const [length, setLenght] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [CharacterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let pass = ""

    if(numberAllowed){
      str += '0123456789'
    }
    if(CharacterAllowed){
      str += '!@#$%^&*()_+}{[]?><'
    }
    for(let i=1; i<length; i++){
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);

    }
    setPassword(pass)
  },[length,numberAllowed,CharacterAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
      passwordRef.current?.select();
      window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordGenerator();
  },[length,numberAllowed,CharacterAllowed,passwordGenerator])
  
  

  

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-gray-800 p-4">
  <div className="w-full max-w-screen-md mx-auto shadow-2xl rounded-2xl px-6 py-8 my-8 
                  bg-gray-900/80 backdrop-blur border border-gray-700">

    <h1 className="flex justify-center text-3xl font-bold text-white mb-6">
      🔐 Password Generator
    </h1>

    {/* Password input + copy */}
    <div className="flex items-center gap-2 bg-gray-800 rounded-xl p-2 mb-6">
      <input
        type="text"
        className="outline-none rounded-lg w-full py-3 px-4 bg-transparent 
                   text-orange-400 text-lg"
        placeholder="Password"
        readOnly
        value={password}
        ref={passwordRef}
      />

      <button
        className="outline-none rounded-lg bg-blue-600 hover:bg-blue-700 
                   transition text-white px-4 py-3 shrink-0 font-medium"
        onClick={copyPasswordToClipboard}
      >
        Copy
      </button>
    </div>

    {/* Controls */}
    <div className="flex flex-col gap-4 text-sm text-gray-300">

      {/* Length */}
      <div className="flex items-center justify-between gap-4">
        <label className="font-medium">
          Length : <span className="text-orange-400">{length}</span>
        </label>

        <input
          type="range"
          min={8}
          max={50}
          value={length}
          className="cursor-pointer w-2/3 accent-orange-500"
          onChange={(e) => setLenght(e.target.value)}
        />
      </div>

      {/* Number checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          defaultChecked={numberAllowed}
          onChange={() => setNumberAllowed((prev) => !prev)}
          className="accent-orange-500"
        />
        <label>Include Numbers</label>
      </div>

      {/* Character checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          defaultChecked={CharacterAllowed}
          onChange={() => setCharacterAllowed((prev) => !prev)}
          className="accent-orange-500"
        />
        <label>Include Characters</label>
      </div>

    </div>
  <p className=' flex items-center justify-center text-white'>© 2025 All Rights Reserved | Rohit Kumar</p>
  </div>
</div>

    
    </>
  )
}

export default App
