import { ConversitionRateProvider } from "core-modules"
import { observer } from "mobx-react"
import { FilterCycleSelectContainer } from "../containers/conversition-rate/filter-cycle-select"
import { HeaderConversitionRate } from "../containers/conversition-rate/header"
import { TableConversitionRate } from "../containers/conversition-rate/info-conversition-rate"

export const ConversitionRateScreen = observer(() => {

    return <ConversitionRateProvider>
        <ListData />
    </ConversitionRateProvider>
})

export const ListData = observer(() => {

    return <div className="w-full flex flex-col min-h-0">
        <HeaderConversitionRate />
        <FilterCycleSelectContainer />
        <TableConversitionRate />
    </div>
})