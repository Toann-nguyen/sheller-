import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { ItemRankLeadboard } from "./item-sale-leadeboard/item-rank"

export const ListRankLeadboardDashboard = observer(() => {
    const { data } = useDashboardContext()

    return (
        <div className="w-full h-full overflow-y-auto">
            {data.dataTopSaleRanking.length > 0 && data.dataTopSaleRanking?.map((item, index) =>
                <ItemRankLeadboard index={index} key={item.id} item={item} />
            )}
            {data.dataTopSaleRanking && data.dataTopSaleRanking.length == 0 &&
                <div className="w-full h-full flex flex-col items-center justify-center">
                    <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
                </div>
            }
        </div>
    )
})