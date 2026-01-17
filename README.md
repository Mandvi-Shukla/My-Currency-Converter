
---


# 💱 Currency Converter (React + Tailwind)

A simple yet **conceptually strong currency converter** built using **React**, **Tailwind CSS**, and a **custom data-fetching hook**.  
This project focuses on **clean data flow, controlled components, and correct handling of async API data**.

---

## 🚀 Features

- Convert amount from one currency to another
- Swap source and target currencies
- Real-time exchange rates using an external API
- Fully reusable input component
- Clean UI using Tailwind CSS
- Handles edge cases like empty input and async data loading

---

## 🧠 Key Concepts Demonstrated

This project was built to **strengthen React fundamentals**, not just UI.

### 1. Controlled Components
- Both `<input>` and `<select>` elements are **fully controlled**
- Single source of truth is maintained in `App.jsx`

```jsx
value={state}
onChange={setState}
````

---

### 2. Proper Numeric Input Handling

* Amount is stored as a **string**, not a number
* Prevents common issues like forced `0`, inability to clear input, or invalid parsing

```js
const [amount, setAmount] = useState("");
```

* Conversion to number happens **only at calculation time**

---

### 3. Custom Hook for API Logic

Currency data fetching is encapsulated inside a reusable hook:

```js
useCurrencyInfo(currency)
```

Benefits:

* Separation of concerns
* Cleaner `App.jsx`
* Reusable logic
* Easier debugging

---

### 4. Async Data Handling

* Handles empty state before API response
* Prevents rendering issues when data is not yet available
* Ensures `<select>` always matches available options

---

### 5. Reusable `InputBox` Component

The same component is used for:

* **From currency input** (editable)
* **To currency output** (read-only)

Controlled via props:

```jsx
amountDisable={true}
```

---

## 🏗️ Project Structure

```
src/
│
├── components/
│   ├── InputBox.jsx
│   └── index.js
│
├── hooks/
│   └── useCurrencyInfo.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🔄 Data Flow (High Level)

```
User Input
   ↓
App.jsx (state)
   ↓
InputBox (controlled)
   ↓
Custom Hook (API)
   ↓
Conversion Logic
   ↓
UI Update
```

---

## 🔁 Swap Logic

Swaps both:

* currencies
* corresponding values

```js
const swap = () => {
  setFrom(to);
  setTo(from);
  setAmount(convertedAmount);
  setConvertedAmount(amount);
};
```

---


## 🌐 API Used

Exchange rate data is fetched from:

```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api
```

---

## 🛠️ Tech Stack

* **React** (Hooks, Controlled Components)
* **Tailwind CSS**
* **JavaScript (ES6+)**
* **Vite**

---

## 📌 How to Run Locally

```bash
npm install
npm run dev
```

---

## 🎯 Learning Outcome

This project strengthened understanding of:

* React state management
* Controlled vs uncontrolled inputs
* Custom hooks
* Async data flow
* Real-world debugging patterns

---

## 📄 License

This project is for **learning and educational purposes**.



## 👤 Author

@mandvi-shukla
