// Learning how to create a custom React hook

import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {

  // useState is used instead of a normal variable
  // because React re-renders the UI only when state changes.
  // An empty object {} is used as the initial value to prevent
  // runtime errors before the API data is fetched.
  const [data, setData] = useState({});

  useEffect(() => {

    // Fetch currency conversion data dynamically
    // based on the selected currency
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)

      /*
        `currency` is a string value like "inr", "usd".
        It is used to dynamically construct the API URL.
        Example:
        currency = "inr"
        → URL becomes .../currencies/inr.json
      */

      .then(res => res.json())

      /*
        The API response arrives as a JSON string.
        res.json() converts it into a JavaScript object
        (similar to a dictionary / map in DSA).
      */

      .then(res => setData(res[currency]))

      /*
        The response object looks like:
        {
          date: "2026-01-12",
          inr: { usd: 0.012, eur: 0.011, ... }
        }

        res[currency] dynamically accesses the object key.
        This is similar to map[key] or dict[key] in DSA.

        Example:
        currency = "inr"
        → res[currency] === res["inr"]

        Only the conversion rates object is stored in state,
        not the entire response.
      */

  }, [currency]);

  // Logging data for debugging purposes
  // Helps verify that API data is being fetched correctly
  console.log(data);

  /*
    useState normally returns both [data, setData].

    In this custom hook:
    - Data fetching and state updates are handled internally.
    - The component using this hook does not need to update the data.
    - It only needs access to the final processed value.

    Therefore, only `data` is returned.
  */
  return data;

  /*
    This function is called a custom hook because:
    - It uses built-in React hooks (useState, useEffect)
    - It encapsulates reusable logic
    - It returns a value that can be consumed by components

    This is similar to how built-in hooks like useState
    internally manage logic and expose only what is needed.
  */
}

export default useCurrencyInfo;
