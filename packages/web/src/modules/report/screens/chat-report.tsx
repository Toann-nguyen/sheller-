import { ChatReportContextProvider } from "core-modules"
import { observer } from "mobx-react"
import { ChartChatReport } from "../containers/chat-report/chart-chat"
import { HeaderChat } from "../containers/chat-report/header-chat"
import { InfoTableChat } from "../containers/chat-report/info-table"

export const ChatReportScreen = observer(() => {
    return <ChatReportContextProvider>
        <ListData />
    </ChatReportContextProvider>
})

export const ListData = observer(() => {

    return <div className="w-full h-full p-0 overflow-y-auto">
        <HeaderChat />
        {/* <FilterChatContainer /> */}
        <ChartChatReport />
        <InfoTableChat />
    </div>
})