import { useEffect, useState } from "react";

export const InputCodeTax = () => {
    const [code, setCode] = useState<string>();
    const [isCheck, setIsCheck] = useState<boolean>(false);
    const onHandle = () => {
        if (code === "1234") {
            setIsCheck(true)
        }
    }
    useEffect(() => {
        if (code === "1234") {
            setIsCheck(true);
        } else {
            setIsCheck(false);
        }
    }, [code]);
    return <div className=" h-10 border">
        <input className="border"  value={code} onChange={(e) => setCode(e.target.value)} />
        {isCheck && <div className=" w-20 h-20 bg-red-400 rounded-full"></div>}
        <button onClick={() => { onHandle() }}>Next</button>
    </div>
}