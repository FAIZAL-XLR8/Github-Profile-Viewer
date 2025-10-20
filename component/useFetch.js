import React from "react";
import ReactDOM from "react-dom/client"
import {useState, useEffect, useCallback} from "react"
export default function useFetch()
{
  const [Profile, setProfile] = useState ([]);
    const [numberChanged,setnumberChanged] = useState("");
  const generateProfile = useCallback( async (count) => {  
    
        let ran = Math.floor(Math.random() * 10000 + 1);
        const response = await fetch (`https://api.github.com/users?since=${ran}&per_page=${count}`);
        const data = await response.json();
        setProfile(data);
    
}, [numberChanged])


    useEffect(() => {
        generateProfile(10);
    }, [])
 return {generateProfile, Profile, setProfile, numberChanged, setnumberChanged};
}