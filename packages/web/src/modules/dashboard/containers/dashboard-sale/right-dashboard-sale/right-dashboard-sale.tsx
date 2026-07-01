import { observer } from "mobx-react";
import { ListMeetupSale } from "./list-meetup-sale";
import { SaleRanking } from "./sale-ranking";
export const RightDashboardSale = observer(() => {
    return <div className="w-[377px] h-full flex flex-col flex-none gap-y-3">
        <SaleRanking />
        <ListMeetupSale />
    </div>
})