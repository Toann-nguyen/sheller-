import { observer } from "mobx-react";
import React, { useContext, useMemo } from "react";
import { useCoreStores } from "../../../stores";
interface IProps {
    children: React.ReactNode;
}

export const RFIDScanProvider = observer(({ children }: IProps) => {
    const { sessionStore } = useCoreStores();
    useMemo(async () => {
        // if (isCallCreate.current) return;
        if (!sessionStore.session) {
            return;
        }
        

    }, [sessionStore.session])


    return <RFIDScanContext.Provider value={{}}>
        {children}
    </RFIDScanContext.Provider>
})


export const RFIDScanContext = React.createContext<RFIDScanContextType>({
})

export type RFIDScanContextType = {
}

export function useRFIDScanContext(): RFIDScanContextType {
    return useContext(RFIDScanContext)
}