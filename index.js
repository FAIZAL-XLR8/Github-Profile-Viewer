import React from "react";
import ReactDOM from "react-dom/client"
import { Header } from "./component/Header";
import { Body } from "./component/Body";
const root = ReactDOM.createRoot(document.getElementById('root'));
function GithubProfile ()
{
    return (
        <>
            <Header/>
            <Body/>
        </>
    );
}
root.render(<GithubProfile/>);