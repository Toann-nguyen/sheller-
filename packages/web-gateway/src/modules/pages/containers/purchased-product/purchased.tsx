import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ImageView } from "src/base/base-temp/ImageView";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { useListPurchasedContext } from "src/context/purchased/list-purchased-context";
import { Status_Purchased_Type } from "src/model/purchased-model";
import { ButtonBase, IconBase } from "web-components";
import { NoData } from "../../components/no-data";

export const PurchasedProductContainer = observer(() => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const { data, onLockOrder, onCancelOrder, onRemoveOrder, onUnlockOrder, onActiveOrder } = useListPurchasedContext();
    const [itemSelected, setItemSelected] = useState<any>(null)

    const more: MenuProps['items'] = [
        {
            icon: <IconBase icon='clock-outline' size={"16px"} />,
            key: '1',
            label: t('lock_sevise'),
            onClick: async () => {
                await onLockOrder(itemSelected.id)
            }
        },
        {
            icon: <IconBase icon='upsign-outline' size={"16px"} />,
            key: '2',
            label: t('vip'),
        },
        {
            icon: <IconBase icon='card-outline' size={"16px"} />,
            key: '3',
            label: t('extend'),
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: '4',
            label: t('cancel'),
            onClick: async () => {
                await onCancelOrder(itemSelected.id);
            }
        },
    ];

    
    const onActiveOrderItem = async (id) => {
        showLoading();
        await onActiveOrder(id)
        hideLoading();
    }

    useEffect(() => {
        showLoading();
        if (data.length > 0) hideLoading();
    }, [data]);


    return <div className=" w-full flex flex-col justify-center items-center px-4">
        <div className=" w-full max-w-[1200px]">
            <span className=" font-medium text-lxl"> {t("purchased_product")} </span>
            <div className=" mt-6 w-full bg-white rounded min-h-[771px]  md:p-6">
                <div className=" w-full flex flex-col space-y-5">
                    {data.length > 0 ? data.map(item =>
                        <div key={Math.random()} className=" w-full flex flex-col border rounded">
                            <div className=" w-full flex py-5 px-4 border-b items-center flex-col md:flex-row">
                                <div className=" w-full md:w-1/2 flex space-x-3">
                                    {item.products![0].package.image_ids && item.products![0].package.image_ids.length > 0 ?
                                        <ImageView id={item.products![0].package.image_ids[0]} className='object-cover w-[46px] h-[46px] ' />
                                        :
                                        <img src={"/images/no-data.png"} className=' object-cover border  w-[46px] h-[46px] ' />
                                    }
                                    <div className=" flex flex-col">
                                        <div className=" space-x-2 pb-2">
                                            <span className="text-lxl font-medium">{item.products!.length > 0 && item.products![0].package.name} </span>
                                            <span className=" bg-orange-400 text-white px-2 py-1 rounded-full">{item.products!.length > 0 && item.products![0].name} </span>
                                        </div>
                                        <span className=" text-gray-500"> {item.products!.length > 0 && item.products![0].package.description} </span>
                                    </div>
                                </div>
                                <div className=" max-md:pt-5 w-full md:w-1/2 flex justify-between items-center">

                                    {item.status === Status_Purchased_Type.ORDER_ACTIVE && <span className={classNames("text-green-400 bg-green-50  self-center  px-2 py-1 rounded-full",)} >{t("using")} </span>}
                                    {item.status === Status_Purchased_Type.ORDER_CANCEL && <span className={classNames("text-red-400 bg-red-50  self-center  px-2 py-1 rounded-full",)} >{t("cancel")} </span>}
                                    {item.status === Status_Purchased_Type.ORDER_INACTIVE && <span className={classNames("bg-gray-50 text-gray-700  self-center  px-2 py-1 rounded-full",)} >{t("is_lock")} </span>}
                                    {item.status === Status_Purchased_Type.ORDER_NEW && <span className={classNames("bg-gray-50 text-gray-700  self-center  px-2 py-1 rounded-full",)} ></span>}
                                    <div className=" flex items-center space-x-4">
                                        {item.status === Status_Purchased_Type.ORDER_ACTIVE && <button className={classNames("hover:text-white hover:bg-green-400 text-green-400 border-green-400 border rounded px-3 py-1")}>{t("visit")} </button>}
                                        {/* <ButtonBase label={t("visit")!} template="ActionBaseBorder" size="xs" disabled  /> */}
                                        {/* {  <button className={classNames(" hover:bg-gray-300 text-white bg-gray-400 rounded px-3 py-1")}>{t("visit")} </button>} */}
                                        {item.status === Status_Purchased_Type.ORDER_CANCEL && <ButtonBase label={t("visit")!} template="ActionBaseBorder" size="xs" disabled />}
                                        {item.status === Status_Purchased_Type.ORDER_NEW &&
                                            <button
                                                onClick={() => onActiveOrderItem(item.id)}
                                                className={classNames("hover:text-white hover:bg-green-400 text-green-400 border-green-400 border rounded px-3 py-1")}>
                                                {t("active")}
                                            </button>}
                                        {item.status === Status_Purchased_Type.ORDER_INACTIVE &&
                                            <button
                                                onClick={() => onActiveOrderItem(item.id)}
                                                className={classNames("hover:text-white hover:bg-green-400 text-green-400 border-green-400 border rounded px-3 py-1")}>{t("active")} </button>}
                                        <Dropdown
                                            trigger={["click"]}
                                            menu={{
                                                items: more,
                                            }}
                                            placement="bottomRight"
                                        >
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    setItemSelected(item)
                                                }}>
                                                <IconBase icon="more" size={18} />
                                            </button>
                                        </Dropdown>
                                    </div>
                                </div>

                            </div>
                            <div className=" p-4  w-full  flex-col flex md:px-20 md:py-6">
                                <span>{t("buy")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                                <div className=" flex space-x-10">
                                    {item.date_from && <span>{t("active")}: {moment(item.date_from).format("DD/MM/YYYY")}</span>}
                                    {item.date_to && <span className=" text-red-400">{t("expiry")}:  {moment(item.date_to).format("DD/MM/YYYY")}</span>}
                                </div>
                            </div>
                        </div>)
                        : <NoData label={t("not_have_product_buy")!} />
                    }
                </div>
            </div>
        </div>
    </div>
})