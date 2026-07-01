import { getColorFromId, priceFormatter, secondsToHms } from "core-common";
import { RankingSaleModel } from "core-modules";
import { useCoreStores } from "core-store";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    item?: RankingSaleModel
    index: number;
}

export const ItemRankSale = ({ item, index }: IProps) => {
    const { sessionStore } = useCoreStores();
    return <div className="px-3 w-full flex justify-between py-3 items-center hover:bg-gray-50"
        style={sessionStore.profile?.id === item?.user_id ? { backgroundColor: Colors.blue[50] } : {}}
    >
        <div className="flex w-full items-center  space-x-3" >
            {index === 0 && <img src="/images/quality1.png" className="w-6 h-6" />}
            {index === 1 && <img src="/images/quality2.png" className="w-6 h-6" />}
            {index === 2 && <img src="/images/quality3.png" className="w-6 h-6" />}
            {index > 2 &&
                <div className="font-medium px-2">{index! + 1}</div>
            }
            {item?.avatar_image_id ?
                <ImageView id={item?.avatar_image_id} className="w-10 h-10 rounded-full flex-none" />
                :
                <div style={{ backgroundColor: getColorFromId(item?.user_id!) }}
                    className="w-10 h-10 rounded-full flex-none text-white flex justify-center items-center">
                    <span className="text-[28px]">{String(item?.fullname).charAt(0).toLocaleUpperCase()}</span>
                </div>
            }
            <div className="flex flex-col">
                <span className="font-medium">{item?.fullname}</span>
                <div className=" flex  text-gray-500  items-center text-lxs space-x-5">
                    <div className="flex space-x-2 items-center ">
                        <IconBase icon="call-outline" size={12} color={"currentColor"} />
                        <span>{secondsToHms(Math.round(item?.total_call || 0))}</span>
                    </div>
                    <div className="flex space-x-2 items-center ">
                        <IconBase icon="sms-outline" size={12} color={"currentColor"} />
                        <span>{secondsToHms(Math.round(item?.total_chat || 0))}</span>
                    </div>
                </div>
            </div>
        </div>
        <span className="font-medium text-llg">{priceFormatter(Number(item?.revenue))}</span>
    </div >
}