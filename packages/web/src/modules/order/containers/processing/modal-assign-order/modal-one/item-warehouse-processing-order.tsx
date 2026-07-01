import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { Tooltip } from "antd";
import { QuantityProductWarehouseModel } from "core-model";
import { IOrderV3 } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: QuantityProductWarehouseModel,
    i: number,
    itemSelected: any,
    setItemSelected: (item: any) => void,
    orderItem: IOrderV3
}
export const ItemWarehouseProcessingOrder = observer(({ item, i, itemSelected, setItemSelected, orderItem }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const warehouseAddress = (item) => {
        return (
            item.warehouse_info?.address +
            ", " +
            item.warehouse_info?.ward?.name +
            ", " +
            item.warehouse_info?.district?.name +
            ", " +
            item.warehouse_info?.province?.name
        );
    }

    console.log("itemSelected", itemSelected)

    return <button onClick={() => setItemSelected(item)} key={i}
        className="hover:bg-blue-50 flex-none flex flex-col border-r border-gray-200 text-gray-900">
        <div className="h-[54px] px-3 py-2 flex flex-col justify-center items-center w-full border-b ">
            <div className="h-full flex flex-row items-center">
                <button onClick={() => setItemSelected(item)}>
                    {itemSelected == item ?
                        <button className="text-black h-7 w-7 flex items-center justify-center flex-none rounded-full hover:bg-gray-100 hover:text-blue-400">
                            <Icon path={mdiRadioboxMarked}
                                size={"14px"} color={"currentColor"}
                            />
                        </button>
                        :
                        <button className="text-black h-7 w-7 flex items-center justify-center flex-none rounded-full hover:bg-gray-100 hover:text-blue-400">
                            <Icon path={mdiRadioboxBlank}
                                size={"14px"} color={"currentColor"}
                            />
                        </button>
                    }
                </button>
                <Tooltip title={item.warehouse_info?.name + ", " + warehouseAddress(item)}>
                    <button className='flex items-center space-x-1 justify-center'>
                        <span className='text-lxs font-medium '>{item.warehouse_info?.name?.length! > 30 ? item.warehouse_info?.name?.slice(0, 30) + "..." : item.warehouse_info?.name}</span>
                        <IconBase icon="infor-outline" size={14} color={Colors.blue[400]} />
                    </button>
                </Tooltip>
            </div>
            <span className='text-lxs text-gray-500'>( {item?.warehouse_info?.warehouse_processing_order_total} {t('order_processing')})</span>
        </div>
        <div className="flex flex-row">
            <div className="flex flex-col w-[100px] border-r ">
                <span className="w-full border-b h-7 flex items-center justify-center">{t("available")}</span>
            </div>
            <div className="flex flex-col w-[100px] border-r ">
                <span className="w-full border-b h-7 flex items-center justify-center">{t("ready")}</span>
            </div>
            <div className="flex flex-col w-[100px]  border-r ">
                <span className="w-full border-b h-7 flex items-center justify-center">{t("wait_export")}</span>
            </div>
            <div className="flex flex-col w-[100px] ">
                <span className="w-full border-b h-7 flex items-center justify-center">{t("coming_soon")}</span>
            </div>
        </div>
        <div className="flex flex-col overflow-y-auto">
            <Item item={item} />
        </div>
    </button>

})
const Item = observer(({ item }) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });

    return <>
        {item.qty_detail && item.qty_detail.map((q, index) =>
            <div key={index} className="flex flex-row justify-center items-center  ">
                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center text-gray-700">
                    <div className=" text-lxs ">{q.available ? q.available?.map((temp, i) => <div key={i} className='space-x-1'>
                        <span>{temp.qty}</span>
                        <span className="text-gray-500">{temp.counting_unit_name}</span>
                    </div>): t('no_have')}</div>
                </div>
                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center text-gray-700">
                    <div className=" text-lxs  ">{q.saleable ? q.saleable?.map((temp, i) => <div key={i} className='space-x-1'>
                        <span>{temp.qty}</span>
                        <span className="text-gray-500">{temp.counting_unit_name}</span>
                    </div>) : t('no_have')} </div>
                </div>
                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center text-gray-700">
                    <div className=" text-lxs ">{q.waiting_export ? q.waiting_export?.map((temp, i) => <div key={i} className='space-x-1'>
                        <span>{temp.qty}</span>
                        <span className="text-gray-500">{temp.counting_unit_name}</span>
                    </div>) : t('no_have')} </div>
                </div>
                <div className="w-[100px] h-20 border-b flex flex-row justify-center items-center text-gray-700">
                    <div className=" text-lxs ">{q.up_coming ? q.up_coming?.map((temp, i) => <div key={i} className='space-x-1'>
                        <span>{temp.qty}</span>
                        <span className="text-gray-500">{temp.counting_unit_name}</span>
                    </div>) : t('no_have')} </div>
                </div>
            </div>)}
    </>

})
