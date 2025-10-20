import { useEffect, useState, useCallback } from "react";
import useFetch from "./useFetch";
export function Body()
{
   
    const {generateProfile, Profile, setProfile, numberChanged, setnumberChanged} = useFetch();
    // use fetch is   a custom hook
    return(
        <>
       
            <div className="search">
            <div className="s">
                <h1>Enter number of profiles to search below!</h1>
            </div>
                <input type="number" className="inp " value={numberChanged} onChange={(event)=>{
                  
                setnumberChanged(event.target.value)}}></input>
                <button className="search-but" onClick={() => generateProfile(numberChanged)}>Search Profiles</button>
            </div>
        <div id="prof">
            {
                
                Profile.map((value) =>
             {
                        return    (<div className="cards" key={value.id}>
                    <img src={value.avatar_url}/>
                   
                        <h2>{value.login}</h2>
                    <a href={value.html_url}>Profile</a>
                    
                </div>)
                        })
            }
        </div>
        </>
    );
} 