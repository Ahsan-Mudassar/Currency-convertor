#  Currency Converter App

A simple and modern **Currency Converter Web App** built using **React.js**. This application allows users to convert currencies in real-time using live exchange rates fetched from an external API.

---

## 🚀 Features

*  Convert between multiple currencies
*  Real-time exchange rates using API
*  Swap currencies instantly
*  Fast and responsive UI
*  Reusable components
*  Custom React Hook for API handling

---

## 🛠️ Tech Stack

* **React.js**
* **JavaScript (ES6+)**
* **Tailwind CSS**
* **Custom Hooks**
* **REST API (Currency API)**

---

## 📡 API Integration

This project uses a free currency API:

```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
```

### How it works:

* The app sends a request based on the selected **base currency**
* API returns exchange rates of all currencies relative to it
* Data is stored and used for conversion

---

## 🧠 Custom Hook (useCurrencyHook)

A custom React hook is used to fetch and manage API data.

### Purpose:

* Separate API logic from UI
* Make code reusable and clean

### Example:

```javascript
const data = useCurrencyHook("usd");
```

### What it does:

* Fetches currency data when currency changes
* Stores response in state
* Returns exchange rates object

---

## 🔁 Conversion Logic

```javascript
convertedAmount = amount * currencyData[to]
```

* `amount` → user input
* `currencyData[to]` → exchange rate
* Result is displayed instantly

---

## 🧩 Components

### 1. InputBox

* Handles user input
* Dropdown for currency selection

### 2. App

* Main logic
* State management
* API integration
* Conversion handling

---

## 🔄 Swap Feature

Easily switch between currencies:

```javascript
setFrom(to);
setTo(from);
```

---

## 📂 Folder Structure

```
src/
│
├── components/
│   └── Inputbox.jsx
│
├── hooks/
│   └── useCurrencyHook.js
│
├── App.jsx
└── main.jsx
```

---

## ⚠️ Error Handling

* Try/catch used for API calls
* Prevents app crash on network failure

---

## 🧪 Future Improvements

*  Auto conversion (without button click)
*  Historical data charts
*  Multiple language support
*  Better UI/UX

---

## 🙌 Author

**Ahsan Mudassar**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
