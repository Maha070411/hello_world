import React, { useState, useEffect } from "react";
import api from "../service/axios";

function HelloButton() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchHello = async () => {
      const response = await api.get("/hello");
     setMessage(response.data);


    };

    fetchHello();
  }, []);

  return <h2>{message}</h2>;
}

export default HelloButton;
