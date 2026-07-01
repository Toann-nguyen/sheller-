import { Dropdown, Modal } from "antd";
import { getColorFromId } from "core-common";
import { CartDeleteUseCase, CartUseCase } from "core-modules";
import { ICart } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "../common";
const { confirm } = Modal
export const MultiCart = () => {
    const [isOpenMulticart, setOpenMultiCart] = useState(false);
    const [data, setData] = useState<any>([]);
    const getData = async () => {
        let uc = new CartUseCase();
        let res = await uc.process();
        if (res)
            setData(res)
    }
    useMemo(async () => {
        getData()
    }, [isOpenMulticart])

    useEffect(() => {
        window.eventEmiter.on("refreshCart", () => {
            getData();
        });
        return () => {
            window.eventEmiter.off("refreshCart", () => {
                getData();
            });
        };
    }, [])

    return <Dropdown
        trigger={["click"]}
        open={isOpenMulticart}
        onOpenChange={(value) => setOpenMultiCart(value)}
        dropdownRender={()=><MultiCartHeader onClose={() => setOpenMultiCart(false)}
            data={data}
        />}
        arrow
    >
        <div className="py-1">
            <button className='w-8 h-8 flex justify-center items-center relative'>
                <IconBase size={20} icon='multicart-outline' color={Colors.gray[900]} />
                {data.length > 0 &&
                    <div className="top-0 right-0 h-4 w-4 absolute bg-red-400 rounded-full flex justify-center items-center">
                        <span className="text-sm text-white">{data.length}</span>
                    </div>
                }
            </button>
        </div>
    </Dropdown>
}

interface IProps {
    onClose: () => void;
    data: ICart[];
}
const MultiCartHeader = observer(({ onClose, data }: IProps) => {
    const { t, } = useTranslation("cart");
    const navigate = useNavigate();


    const onNaviAllCart = () => {
        navigate("/cart/multicart");
        onClose()
    }

    const onDeleteItem = async (item) => {
        confirm({
            title: t("warning"),
            content: t("you_sure_delete_cart"),
            async onOk() {
                showLoading()
                const uc = new CartDeleteUseCase();
                await uc.process(item.id)
                hideLoading();
                window.eventEmiter.emit("refreshCart")
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    return <div className="flex flex-col w-[400px] border-x border-b shadow bg-white rounded">
        <div className="p-4 border-b border-gray-100">
            <span className="text-lg font-medium">{t("carts")}</span>
        </div>
        <div className="flex flex-col overflow-y-auto h-[400px]">
            {data.map((item, index) =>
                <button key={index}
                    onClick={() => {
                        navigate("/cart/multicart", { state: { cart: item } })
                        onClose();
                    }}
                    className="flex flex-row py-2 flex-none border-b border-gray-100 items-center px-3 justify-between hover:bg-gray-50"
                >

                    <div className="flex flex-row w-4/5 items-center space-x-2">
                        <div className="relative w-[56px] h-[56px] flex-none">
                            <div
                                style={{ backgroundColor: getColorFromId(item.id!) }}
                                className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                                <span className="font-medium text-[36px]">{item.name?.charAt(0).toLocaleUpperCase()}</span>
                            </div>
                        </div>
                        <span className="text-llg font-medium text-left truncate text-ellipsis overflow-hidden">{item.name}</span>
                    </div>
                    <button className='w-8 h-8 flex justify-center items-center relative'
                    >
                        <IconBase size={20} icon='product-outline' color={Colors.gray[900]} />
                        {
                            <div className="top-0 right-0 h-4 w-4 absolute bg-red-400 rounded-full flex justify-center items-center">
                                <span className="text-sm text-white">{item.items_count}</span>
                            </div>
                        }
                    </button>
                    {/* <ButtonIcon
                        size="xxs"
                        color={Colors.gray[500]}
                        icon="delete-outline"
                        onClick={(e) => {
                            onDeleteItem(item)
                            e.stopPropagation()
                        }}
                    /> */}
                </button>
            )}
            {data.length === 0 &&
                <div className="w-full h-full flex justify-center items-center">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
        <button className="p-4 border-t border-gray-100 w-full"
            onClick={onNaviAllCart}
        >
            <span className="text-blue-600 font-medium">{t("all_cart")}</span>
        </button>
    </div>
})
