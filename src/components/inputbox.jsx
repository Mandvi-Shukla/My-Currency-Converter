/// Learning to build a reusable React component

import React, { useId } from 'react'
 
function InputBox({
  // Props received from the parent component
  // These allow the component to be reusable and configurable
  label,                 // Label text for the amount input
  amount,                // Current amount value (controlled by parent)
  onAmountChange,        // Callback to notify parent when amount changes
  onCurrencyChange,      // Callback to notify parent when currency changes
  currencyOptions = [],  // List of available currencies (default empty array)
  selectCurrency = "usd",// Currently selected currency (default: usd)
  amountDisable = false, // Disable amount input if true
  currencyDisable = false, // Disable currency dropdown if true
  className = "",        // Extra CSS classes passed from parent
}) {

  // useId hook generates a unique ID
  // Useful for connecting label and input (accessibility)
  const amountInputId = useId()

  return (
    <div className={`bg-white p-3 rounded-lg flex flex-wrap ${className} `}>
      {/* 
        Backticks (template literals) are used here
        so that default styles can be combined with
        additional styles passed from the parent component
      */}
      
      <div className="w-1/2">
        {/* Normal Tailwind CSS class for layout */}
        <label  
          htmlFor={amountInputId} 
          className="text-black/40"
        >
          {label}
        </label>

        <input
          id={amountInputId}
          className="outline-none w-full"
          type="number"
          placeholder="0"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            // Safety check: call onAmountChange only if it exists
            // e.target.value is always a string in HTML inputs
            // Even for type="number", so we explicitly convert it to Number
            onAmountChange && onAmountChange(e.target.value)
          }
        />
      </div>

      <div className="w-1/2 flex flex-wrap justify-end text-right ">
        <p className="text-black/40 mb-2 w-full">
          Currency Type
        </p>

        <select 
          className="w-full rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
          value={selectCurrency}
          onChange={(e) =>
            // Currency values are strings, so no conversion is required
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}

          {/* 
            Always use unique keys when rendering lists in React.
            Prefer stable values (like IDs or actual values)
            instead of array index to avoid performance issues.
          */}
        </select>
      </div>

    </div>
  );
}

export default InputBox;

// Exporting the component directly is perfectly fine.
// If the project grows and many components exist,
// they can all be exported from a single index.js file
// to keep imports clean and organized.
