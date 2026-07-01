import { STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: any
    index: number
    lock: any
    onActionLock: (index: number) => void
}
export const Itempackage = observer(({ item, index, lock, onActionLock }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const renderOrderStatus = (state: number) => {
        switch (state) {
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
                return { label: t("new"), color: "text-blue-600" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
                return { label: t("assigned"), color: "text-green-500" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
                return { label: t("rejected"), color: "text-purple-300" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
                return { label: t("rollbacked"), color: "text-orange-400" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
                return { label: t("cancel"), color: "text-red-300" }
            default:
                return { label: t("new"), color: "text-blue-600" }
        }
    }
    return <div className='h-[90px] flex justify-between p-3 border-b'>
        <div className='flex flex-col text-lxs space-y-1'>
            <span className="font-medium text-lmd text-black">
                #{item.code} - {item.created_by_name} - {item.buyer_phone_number}
                <span className={"italic font-normal " + renderOrderStatus(item?.state!).color}>( {renderOrderStatus(item.state!).label})</span>
            </span>
            {/* <div className="text-lxs flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="clock-outline" size={12} color={"currentColor"} />
                <span className="">{moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div> */}
            <div className="flex flex-row items-center text-gray-700 space-x-1">
                <IconBase icon="profile-outline" size={12} color={"currentColor"} />
                <span> <span className="font-medium">{item.buyer_name} </span> - {item.buyer_phone_number}</span>
            </div>
            <div className="flex flex-row items-center text-gray-700  space-x-1 text-lxs">
                <IconBase icon="building-outline" size={12} color={"currentColor"} />
                <span className="line-clamp-1">{item.buyer_address}</span>
            </div>
            <div className="flex flex-row items-center text-gray-700  space-x-1 text-lxs">
                <div className="w-3 flex-none"></div>
                <span className="line-clamp-1">{`${item?.buyer_address_info?.ward}, ${item?.buyer_address_info?.district}, ${item?.buyer_address_info?.province}`}</span>
            </div>
        </div>
        <div className='flex flex-col justify-end items-end'>
            <button onClick={() => onActionLock(index)}>
                {lock[index] ? <IconBase icon={"unlock-outline"} color={Colors.green[500]} size={"16px"} /> :
                    <IconBase icon={"padlock-outline"} color={Colors.red[500]} size={"14px"} />}
            </button>
            <button className='w-full h-full text-gray-500 flex justify-center items-end'>
                <span>{item.sales_order_items!.length} <IconBase icon={"product-outline"} color={Colors.gray[500]} size={"16px"} /> </span>
            </button>

        </div>
    </div>

})