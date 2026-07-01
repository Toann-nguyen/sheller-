import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import { DefaultLayout } from "./default"
import { PublicLayout } from "./public"

export const Layout = observer(() => {
    const { sessionStore } = useCoreStores();
    return sessionStore?.session ? <DefaultLayout /> : <PublicLayout />
})