import { observer } from "mobx-react"
import { BasicInforInSheet } from "./basic-infor-in-sheet"
import { TabMenuquoteContent } from "./tabs-menu-quote-content"

export const QuotaionSheeteContentStep1 = observer(() => {
    return (
        <div>
            <BasicInforInSheet />
            <TabMenuquoteContent />
        </div>
    )
})
