import { useContext } from "react";
import { CallContext } from "../context";

export const useCallDataHook = () => {
    const { phoneActive, setPhoneActive, toPhone, toContact, callId, actionState } = useContext(CallContext)
    return { phoneActive, setPhoneActive, toPhone, toContact, callId, actionState };
}