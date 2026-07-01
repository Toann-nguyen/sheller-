import { useContext } from "react";
import { CallContext } from "../context";

export const useActionCall = () => {
    const { makeCall, hangup, onToggleMicrophone, setListenerActiveTab, listenerActiveTab } = useContext(CallContext)
    return { makeCall, hangup, onToggleMicrophone, setListenerActiveTab, listenerActiveTab };
}