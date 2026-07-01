import { formatMoney } from "core-common"
import { DataVendorProportion } from "core-modules"
import { observer } from "mobx-react"
import { ImageView } from "web-components"

interface IProps {
    item: DataVendorProportion
}

export const ItemVendorDashboard = observer(({ item }: IProps) => {
    return <div className=" px-5 w-full flex justify-between p-3 items-center hover:bg-gray-50">
        <div className="flex w-full items-center  space-x-3" >
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[64px] h-9" />
                :
                <img className="w-[64px] h-9 border object-cover"
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-col">
                <span className="font-medium">{item.vendor_name}</span>
                {item.vendor_tax_name && <span>MST : {item.vendor_tax_name}</span>}
            </div>
        </div>
        <span className="font-medium text-llg">{formatMoney(item.import_amount)}</span>
    </div>
})