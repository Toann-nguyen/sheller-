import { getColorFromId } from "core-common"
import { DataCareConvertionWithStaff } from "core-modules"
import { observer } from "mobx-react"
import { IconBase, ImageView } from "web-components"
interface IProps {
    item: DataCareConvertionWithStaff
}
export const ItemEmployeeDashboard = observer(({ item }: IProps) => {
    return <div className="w-full flex flex-row px-3 py-4  items-center hover:bg-gray-50">
        <div className="w-1/2 flex space-x-2">
            {item?.avatar_image_id ?
                <ImageView id={item.avatar_image_id} className=" rounded-full w-10 h-10 object-cover flex-none" />
                :
                <div style={{ backgroundColor: getColorFromId(item.user_id!) }}
                    className="rounded-full w-10 h-10 flex justify-center items-center flex-none">
                    <span className="text-white text-[28px]">{item.fullname.charAt(0).toLocaleUpperCase()}</span>
                </div>
            }
            <div className="flex flex-col ">
                <span className="font-medium line-clamp-1">{item.fullname}</span>
                <div className="flex space-x-2 text-gray-500 items-center">
                    <IconBase icon="call-outline" color={"currentColor"} size={"12px"} />
                    <span className="text-lxs">{item.phone_number}</span>
                </div>
            </div>
        </div>
        <div className="w-1/4  flex justify-center items-center"><span>{item.leads_count}</span>  </div>
        <div className="w-1/4  flex justify-center items-center">{Math.round(Number(item.conversion_rate))}%</div>
    </div>
})