import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { Tooltip } from "antd";
import { QuantityProductWarehouseModel } from "core-model";
import { ProcessOrdersV3Context, ProcessOrdersV3ContextType } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: QuantityProductWarehouseModel,
    i: number,
    itemSelected: QuantityProductWarehouseModel,
    setItemSelected: (item: QuantityProductWarehouseModel) => void,
    lock: any
    dataLock: IOrder[]
}
export const ItemWarehouse = observer(({ item, i, itemSelected, setItemSelected, lock, dataLock }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const { setDataSelect, dataSelect } = useContext(ProcessOrdersV3Context) as ProcessOrdersV3ContextType;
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
    return <button onClick={() => setItemSelected(item)} key={i}
        className=" hover:bg-blue-50 flex-none flex flex-col bg-gray-50  border-r border-gray-200">
        <div className="h-[52px] px-3 py-2 flex flex-col justify-center items-center w-full border-b ">
            <div className="flex flex-row space-x-2 mb-2">
                <button onClick={() => setItemSelected(item)}>
                    {itemSelected == item ?
                        <Icon path={mdiRadioboxMarked}
                            size={"12px"} color={Colors.blue[600]}
                        />
                        :
                        <Icon path={mdiRadioboxBlank}
                            size={"12px"} color={Colors.gray[800]}
                        />
                    }
                </button>
                <Tooltip title={item.warehouse_info?.name + ", " + warehouseAddress(item)}>
                    <button className='flex items-center space-x-1 justify-center'>
                        <span className='text-lmd  font-medium'>
                            {item.warehouse_info?.name?.length! > 12 ? item.warehouse_info?.name?.slice(0, 12) + "..." : item.warehouse_info?.name}
                        </span>
                        <IconBase icon="infor-outline" size={12} color={Colors.blue[300]} />
                    </button>
                </Tooltip>
            </div>
            <span className='text-lxs text-gray-500'>( {t('order_processing')})</span>
        </div>
        <div className="flex flex-row ">
            <div className="flex flex-col w-[100px] border-r h-[31px] border-b justify-center  ">
                <span>{t("available")}</span>
            </div>
            <div className="flex flex-col w-[100px] border-r  h-[31px] border-b justify-center ">
                <span>{t("ready")}</span>
            </div>
            <div className="flex flex-col w-[100px]  border-r border-b justify-center ">
                <span>{t("wait_export")}</span>
            </div>
            <div className="flex flex-col w-[100px] border-b justify-center ">
                <span>{t("coming_soon")}</span>
            </div>
        </div>
        <div className="flex flex-col">
            {dataLock.map((obj) =>
                obj.sales_order_items &&
                obj.sales_order_items.map((x) => {
                    const matchedQtyDetail = item.qty_detail!.find((q) => String(q.productId) === String(x.product_id));
                    // console.log('matchedQtyDetail', matchedQtyDetail)
                    return matchedQtyDetail ?
                        <div className="flex flex-row justify-center items-center" key={i}>
                            <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                <div className="text-lxs text-gray-900">
                                    {matchedQtyDetail.available ?
                                        matchedQtyDetail.available?.map((temp) => (
                                            <div className="space-x-1" key={Math.random()}>
                                                <span>{temp.qty}</span>
                                                <span className="text-gray-500">{temp.counting_unit_name}</span>
                                            </div>
                                        ))
                                        :
                                        <span>0</span>
                                    }
                                </div>
                            </div>
                            <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                <div className="text-lxs text-gray-900 ">
                                    {matchedQtyDetail.saleable ?
                                        matchedQtyDetail.saleable?.map((temp) => (
                                            <div className="space-x-1" key={Math.random()}>
                                                <span>{temp.qty}</span>
                                                <span className="text-gray-500">{temp.counting_unit_name}</span>
                                            </div>
                                        ))
                                        :
                                        <span>0</span>
                                    }
                                </div>
                            </div>
                            <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                <div className="text-lxs text-gray-900">
                                    {matchedQtyDetail.waiting_export ?
                                        matchedQtyDetail.waiting_export?.map((temp) => (
                                            <div className="space-x-1" key={Math.random()}>
                                                <span>{temp.qty}</span>
                                                <span className="text-gray-500">{temp.counting_unit_name}</span>
                                            </div>
                                        ))
                                        :
                                        <span>0</span>
                                    }
                                </div>
                            </div>
                            <div className="w-[100px] h-20 border-b flex flex-row justify-center items-center">
                                <div className="text-lxs text-gray-900">
                                    {matchedQtyDetail.up_coming ?
                                        matchedQtyDetail.up_coming?.map((temp) => (
                                            <div className="space-x-1" key={Math.random()}>
                                                <span>{temp.qty}</span>
                                                <span className="text-gray-500">{temp.counting_unit_name}</span>
                                            </div>
                                        ))
                                        :
                                        <span>0</span>
                                    }
                                </div>
                            </div>
                        </div>
                        : (
                            <div className="flex flex-row justify-center items-center" key={x.id}>
                                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                    <div className="text-lxs text-gray-900">0</div>
                                </div>
                                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                    <div className="text-lxs text-gray-900">0</div>
                                </div>
                                <div className="w-[100px] h-20 border-b border-r flex flex-row justify-center items-center">
                                    <div className="text-lxs text-gray-900">0</div>
                                </div>
                                <div className="w-[100px] h-20 border-b flex flex-row justify-center items-center">
                                    <div className="text-lxs text-gray-900">0</div>
                                </div>
                            </div>
                        );
                })
            )}

        </div>
    </button >

})
