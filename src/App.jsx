import { useState } from 'react'

function App() {
  // INPUTS
  const [bill, setBill] = useState(""); 
  const [tip, setTip] = useState(0);    
  const [people, setPeople] = useState(1); 
  const [currency, setCurrency] = useState("₱"); 

  // LOGIC
  const billNum = parseFloat(bill);
  const peopleNum = parseFloat(people);

  let tipAmount = 0;
  let totalPerPerson = 0;

  if (billNum > 0 && peopleNum > 0) {
    const totalTip = billNum * (tip / 100);
    const totalBill = billNum + totalTip;
    
    tipAmount = totalTip / peopleNum;
    totalPerPerson = totalBill / peopleNum;
  }

  // RESET FUNCTION
  const handleReset = () => {
    setBill("");
    setTip(0);
    setPeople(1);
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md relative">
        
        {/* CURRENCY SELECTOR */}
        <div className="absolute top-6 right-6">
          <select 
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-slate-100 text-slate-700 font-bold p-2 rounded cursor-pointer outline-none focus:ring-2 focus:ring-sky-300 text-sm"
          >
            <option value="₱">PHP (₱)</option>
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="¥">JPY (¥)</option>
          </select>
        </div>

        <h1 className="text-2xl font-bold text-slate-700 mb-6 text-center">
          💸 Bill Splitter
        </h1>

        <div className="space-y-4">
          
          {/* Bill Input */}
          <div>
            <label className="block text-slate-500 mb-1 text-sm">Bill Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-400 font-bold">{currency}</span>
              <input 
                type="number" 
                placeholder="0.00"
                value={bill}
                className="w-full bg-slate-100 p-2 pl-8 rounded text-right text-slate-800 font-bold outline-none focus:ring-2 focus:ring-sky-300"
                onChange={(e) => setBill(e.target.value)}
              />
            </div>
          </div>

          {/* Tip Buttons */}
          <div>
            <label className="block text-slate-500 mb-1 text-sm">Select Tip %</label>
            <div className="grid grid-cols-3 gap-2">
               {[5, 10, 15, 25, 50].map((percentage) => (
                 <button 
                   key={percentage}
                   onClick={() => setTip(percentage)}
                   className={`py-2 rounded transition font-bold text-slate-900 
                   ${tip === percentage 
                     ? 'bg-gradient-to-r from-sky-300 to-indigo-300 shadow-lg scale-105'
                     : 'bg-slate-800 text-white hover:bg-sky-500'
                   }`}
                 >
                   {percentage}%
                 </button>
               ))}
            </div>
          </div>

          {/* Number of People Input */}
          <div>
            <label className="block text-slate-500 mb-1 text-sm">Number of People</label>
            <input 
              type="number" 
              value={people}
              className="w-full bg-slate-100 p-2 rounded text-right text-slate-800 font-bold outline-none focus:ring-2 focus:ring-sky-300"
              onChange={(e) => setPeople(e.target.value)}
            />
          </div>
        </div>

        {/* Results */}
        <div className="mt-8 bg-slate-800 rounded-xl p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="font-bold">Tip Amount</p>
              <p className="text-xs text-slate-400">/ person</p>
            </div>
            <h2 className="text-3xl text-sky-300 font-bold">
              {currency}{tipAmount.toFixed(2)}
            </h2>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold">Total</p>
              <p className="text-xs text-slate-400">/ person</p>
            </div>
            <h2 className="text-3xl text-sky-300 font-bold">
              {currency}{totalPerPerson.toFixed(2)}
            </h2>
          </div>
          
          {/* RESET BUTTON */}
          <button 
            onClick={handleReset}
            className="w-full mt-6 bg-gradient-to-r from-sky-500 to-indigo-500 text-slate-900 font-bold py-2 rounded hover:from-sky-400 hover:to-indigo-400 uppercase transition"
          >
            Reset
          </button>
        </div>

      </div>
    </div>
  )
}

export default App