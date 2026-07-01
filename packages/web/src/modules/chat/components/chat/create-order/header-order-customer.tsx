import { mdiHeart, mdiHeartOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, MenuProps } from "antd";
import { IBaseContextType } from "core-context";
import { useCustomerManagerStateOrderContext } from "core-modules";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";
import { Categories } from "./categories";
interface IProps {
    contextProduct: any;
}
export const HeaderOrderCustomer = observer(({ contextProduct }: IProps) => {
    const [t, i18n, ready] = useTranslation("order");
    const { data } = useManagerChatContext();
    const { setType, cartData, type, priceTarget, setPriceTarget } = useCustomerManagerStateOrderContext();
    const { filter, onRefresh } = useContext(contextProduct) as IBaseContextType<any, any>;
    const inputRef = useRef<HTMLInputElement>(null);
    const { cacheStore } = useCoreStores();
    const onChangeKeyword = debounce((value) => {
        if (value.length > 2) {
            filter.query = value;
            setType('product_list');
        }
        if (!value) {
            filter.query = undefined;
            setType('product_list');
        }
        onRefresh()
    }, 1000)

    useMemo(() => {
        if (filter.query && inputRef.current) {
            inputRef.current!.value = filter.query;
        }
    }, [filter.query])

    const items: MenuProps['items'] = cacheStore.listCustomerTypes.map(x => {
        return {
            key: x.id!, label: x.name
        }
    })


    return <div className="flex flex-row items-center justify-between py-2 px-3">
        <div className="flex flex-row space-x-2 items-center">
            <Dropdown
                trigger={["click"]}
                dropdownRender={()=><Categories contextProduct={contextProduct} />}
            >
                <button>
                    <IconBase icon="category-outline" size={"12px"} />
                </button>
            </Dropdown>
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: items,
                    activeKey: String(priceTarget),
                    onClick: (item) => {
                        setPriceTarget(Number(item.key))
                    }
                }}
            >
                <button>
                    <IconBase icon="pricing-outline" size={"16px"} color={Colors.blue[600]} />
                </button>
            </Dropdown>
            <div className="border h-[28px] px-3 items-center flex rounded ">
                <input
                    ref={inputRef}
                    placeholder={t('placeholder_search') || ""}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full  hover:none `}
                    // value={keyword}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                />
            </div>
        </div>
        <div className="flex flex-row items-center">
            <ButtonIcon icon="market-outline" size="xs"
                onClick={() => { setType("product_list") }}
                color={type === "product_list" ? Colors.blue[600] : Colors.gray[700]} />
            <button
                onClick={() => { setType("cart") }}
                className="h-8 w-8 flex justify-center items-center hover:bg-gray-50 rounded-full
                active:bg-gray-200 active:border-gray-300 active:border relative
                ">
                <IconBase icon={type === "cart" ? "cart" : "cart-outline"}
                    color={type === "cart" ? Colors.blue[600] : Colors.gray[700]}
                    size={"16px"}
                />
                {cartData && cartData.items.length > 0 &&
                    <div className="w-4 h-4 bg-red-400 rounded-full flex justify-center items-center absolute top-0 right-0">
                        <span className="text-sm text-white">{cartData.items.length}</span>
                    </div>
                }
            </button>
            <button
                onClick={() => { setType("wishlist") }}
                className="h-8 w-8 flex justify-center items-center hover:bg-gray-50 rounded-full
                active:bg-gray-200 active:border-gray-300 active:border relative
                "
            >
                <Icon path={type === "wishlist" ? mdiHeart : mdiHeartOutline} size={"16px"}
                    color={type === "wishlist" ? Colors.blue[600] : Colors.gray[700]}
                />
            </button>
            <ButtonIcon icon="filter-outline" size="xs" />
            <ButtonIcon
                onClick={() => data!.isExpanseInfo = !data?.isExpanseInfo}
                icon={data?.isExpanseInfo ? "zoomin-outline" : "zoomout-outline"} size="xs" />
        </div>
    </div>
})