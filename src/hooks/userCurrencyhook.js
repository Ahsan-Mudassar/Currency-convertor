import { useState, useEffect } from "react";

function useCurrencyhook(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;

                let response = await fetch(url);
                let result = await response.json();

                setData(result[currency]);
            } catch (error) {
                console.log("Error:", error);
            }
        };

        fetchData();
    }, [currency]);

    useEffect(() => {
        console.log(data);
    }, [data]);

    return data;
}

export default useCurrencyhook;