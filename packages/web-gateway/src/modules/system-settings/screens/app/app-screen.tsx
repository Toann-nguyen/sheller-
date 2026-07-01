import { observer } from "mobx-react"
import { HeaderAppContainer } from "../../containers/apps/list/header-app"
import { ListAppsContainer } from "../../containers/apps/list/list-app"

export const AppScreen = observer(() => {
     

    return <ListAppContainer />
})


export const ListAppContainer = observer(() => {
    return <div className=" w-full max-w-[1200px]">
        <HeaderAppContainer/>
        <ListAppsContainer/>
    </div>
})