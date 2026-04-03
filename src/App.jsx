import { Inputbox } from './components'
import { useState } from 'react'
import userCurrencyhook from './hooks/userCurrencyhook'

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState("");

  const currencyData = userCurrencyhook(from);
  const options = Object.keys(currencyData);

  const convert = () => {
    setConvertedAmount(amount * currencyData[to])
  }

  const swap = () => {
    setFrom(to);
    setTo(from);
  }
  return (
    <>
      <div className='flex justify-center items-center bg-blue-900 h-screen'>
        <div className='bg-zinc-300 p-10 rounded-lg'>
          <div>
            <form onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}>
              <div>
                <Inputbox
                  label="From"
                  amount={amount}
                  currencyOptions={options}
                  selectCurrency = { from }
                  onCurrencyChange={(currency) => {
                    setFrom(currency);
                  }}
                  onAmountChange={(amount)=>{
                    setAmount(amount)
                    
                  }}
                />
              </div>
              <div className='text-center'>
                <button
                  type="button"
                  className='bg-blue-700 px-4 py-2 rounded-lg text-white font-bold cursor-pointer'
                  onClick={swap}
                >
                  swap
                </button>
              </div>
              <Inputbox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                selectCurrency = { to }
                onCurrencyChange={(currency) => {
                  setTo(currency)
                }}
              />
              <button className='w-full bg-blue-800 py-5 mt-4 rounded-lg text-white font-bold cursor-pointer' type='submit'>
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
            </form>
          </div>
        </div >
      </div >
    </>
  )
}

export default App
