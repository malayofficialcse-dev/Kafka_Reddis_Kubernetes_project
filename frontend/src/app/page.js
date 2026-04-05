"use client";

import {useState} from "react";
import axios from "axios";

export default function Home () {
  const [item,setItem] = useState("");
  const [response,setResponse] = useState(null);
  const [loading,setLoading] = useState(false);

  const createOrder = async () => {

    if(!item){
      return alert("Enter item name");
    }

    setLoading(true);

    try{
      const res = await axios.post("http://localhost:3000/order",{
        item,
      });
      setResponse(res.data);
    } catch (err) {
      console.error(error);
      alert("error creating order");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md" >
        <h1 className="text-2xl font-bold mb-6 text-center">Order service ui</h1>
        <input
          type="text"
          placeholder="Enter item name"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          style={{padding:"10px",marginLeft:"10px"}}
        />

        <button onClick={createOrder}
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-600 transition"
        >
          {loading ? "Processing...":"Create Order"}
        </button>

        {
          response && (
            <div className="mt-6 p-4 bg-gray-100 rounded-lg">
              <h3 className="font-semibold mb-2">Response:</h3>
              <pre className="text-sm text-gray-700">{JSON.stringify(response,null,2)}</pre>
            </div>
          )
        }
        </div>
    </div>
  )
}