import { useSendEmailContext } from "core-modules"
import { observer } from "mobx-react"
import { HtmlTextTemplateEmail } from "./html-text-template-email"
import { ListTemplateEmailContainer } from "./list-template-email"
import { ReceiverEmailContainer } from "./receiver-email"

export const TabSendEmailContainer = observer(() => {
    const { dataEmail } = useSendEmailContext();
    return (
        <div className=" w-full flex flex-row h-full">
            <ListTemplateEmailContainer />
            <HtmlTextTemplateEmail />
            <ReceiverEmailContainer />
        </div>
    )
})
