import React,{useId} from 'react'

function Inputbox( {
  label,
  amount,
  onAmountChange ,
  onCurrencyChange ,
  currencyOptions = [] ,
  selectCurrency = "",
  className = "",
})
{
const amountInputId =useId();
  return (
    <>
     <div className={` px-10 py-7 rounded-lg text-sm bg-white flex justify-between ${className}`}>
      <div className='flex flex-col'>
      <label htmlFor={amountInputId}>{label}</label>
        <input 
        id={amountInputId}
        type="number" 
        placeholder='Amount' 
        value={amount} 
        onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>
      <div>
        <p>Currency Type</p>
        <select 
        value={selectCurrency} 
        onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)} >
          {currencyOptions.map((currency) => (
            <option className='cursor-pointer' key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
     </div>  
    </>
  )
}

export default Inputbox;