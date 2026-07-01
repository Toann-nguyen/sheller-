import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { ItemBestsellerLeadboard } from "./item-sale-leadeboard/item-bestseller"

export const ListbestsellerLeadboardDashboard = observer(() => {
    const { data } = useDashboardContext()

    return <div className="w-full h-full overflow-y-auto">
        {data.dataBestSaleProduct.length > 0 && data.dataBestSaleProduct?.map((item, index) =>
            <ItemBestsellerLeadboard key={index} item={item} />
        )}
        {data.dataBestSaleProduct && data.dataBestSaleProduct.length == 0 &&
            <div className="w-full h-full flex flex-col items-center justify-center">
                <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
            </div>
        }
    </div>
})