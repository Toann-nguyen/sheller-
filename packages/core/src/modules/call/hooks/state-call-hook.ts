import { useContext } from "react";
import { CallContext } from "../context";

export const useStateCall = () => {
    const { statusCall, isMute, timer, toPhone } = useContext(CallContext)
    return { status: statusCall, isMute, timer, toPhone };
}