"use client";

import {useState} from "react";
import axios from "axios";

export default function Home () {
  const [item,setItem] = useState("");
  const [response,setResponse] = useState(null);

  const createOrder = async () => {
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
    <div style={{padding:"40px",fontFamily:"Arial"}}>
        <h1>Order service ui</h1>
        <input
          type="text"
          placeholder="Enter item name"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          style={{padding:"10px",marginLeft:"10px"}}
        />

        <button onClick={createOrder}>
          Create order
        </button>

        {
          response && (
            <div>
              <h3>Response:</h3>
              <pre>{JSON.stringify(response,null,2)}</pre>
            </div>
          )
        }
    </div>
  )
}