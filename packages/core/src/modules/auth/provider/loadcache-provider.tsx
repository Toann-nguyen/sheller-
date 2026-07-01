import { observer } from "mobx-react";
import { createContext, useContext, useEffect } from "react";
import { setRoleHeader, setToken, setWarehouseIdHeader } from "../../../based/servers";
import { cacheService } from "../../../based/services";
import { useCoreStores } from "../../../stores";



export type LoadCacheContextType = {

}

export const LoadCacheContext = createContext<LoadCacheContextType>(
    {
    }
)

export function useLoadCacheContext(): LoadCacheContextType {
    return useContext(LoadCacheContext)
}

interface Iprop {
    children?: React.ReactNode;

}

export const LoadCacheContextProvider = observer(({ children }: Iprop) => {
    const { sessionStore, cacheStore } = useCoreStores();
    useEffect(() => {
        if (sessionStore.session?.token) {
            setToken(sessionStore.session.token)
            cacheStore.init(sessionStore.session.token);
            sessionStore.loadProfile()
            cacheService.init(sessionStore.session?.token);
        }
    }, [sessionStore.session?.token])

    useEffect(() => {
        if (sessionStore.role_working?.id) {
            sessionStore.loadRoleInfo()
        }
    }, [sessionStore.role_working?.id])

    useEffect(() => {
        if (sessionStore.profile?.roles && sessionStore.profile?.roles.length > 0) {
            if (!sessionStore.role_working) {
                sessionStore.role_working = sessionStore.profile?.roles[0];
                setRoleHeader(sessionStore.role_working);
            }
            if (!sessionStore.warehouse_working && sessionStore.role_working.warehouse && sessionStore.role_working.warehouse?.length > 0) {
                sessionStore.warehouse_working = sessionStore.role_working.warehouse[0];
                setWarehouseIdHeader(sessionStore.warehouse_working.id)
            }
        }
    }, [JSON.stringify(sessionStore.profile?.roles)])

    return <LoadCacheContext.Provider value={{}}>
        {children}
    </LoadCacheContext.Provider>
})
