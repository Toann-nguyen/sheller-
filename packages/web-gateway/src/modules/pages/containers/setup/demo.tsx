import { useState } from "react";

export const Demo = () => {
    const [checking, setChecking] = useState<boolean>(false)
    const handleClick = () => {
        setChecking(true);
        setTimeout(() => {
            setChecking(false);
        }, 5000); // 5000 milliseconds = 5 seconds
    };
    return <div>
        <button
           onClick={handleClick}
            className=" p-3 bg-green-500">{checking ? "CLick" : "Close"}</button>
    </div>
}