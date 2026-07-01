import { mdiHeart, mdiHeartOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, MenuProps, Tooltip } from "antd";
import classNames from "classnames";
import { ProductListingsContextType, useManagerStateOrderContext } from "core-modules";
import { CategoryInfo, ItemMenuCategory } from "core-server";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { CategoriesSwipper } from "./swipper/categories-swipper";
import { DetailChildSwipper } from "./swipper/detail-child-swipper";
interface IProps {
    contextProduct: any;
    isChat?: boolean;
}
export const HeaderOrder = observer(({ contextProduct, isChat }: IProps) => {
    const [t, i18n, ready] = useTranslation("order");
    const { setType, cartData, wishlistData, type, priceTarget, setPriceTarget } = useManagerStateOrderContext();
    const { filter, onRefresh, setCategorySelect, categorySelect } = useContext(contextProduct) as ProductListingsContextType;
    const inputRef = useRef<HTMLInputElement>(null);
    const { cacheStore } = useCoreStores();
    const [listCategory, setLisCategory] = useState<ItemMenuCategory[]>([])
    const [isSearch, setSearch] = useState(false)
    const handleCateGoryFilter = (item?: CategoryInfo) => {
        filter.category_ids = item?.id;
        setCategorySelect(item)
        if (!item) {
            setLisCategory([])
            onRefresh()
            return
        } else {
            let rootMenu = {
                parentId: 0,
                activeId: item?.id,
            }
            let activeMenu = {
                parentId: item?.id,
                activeId: undefined,
            }
            setLisCategory([rootMenu, activeMenu])
            onRefresh()
        }
    }

    const handleCategoriesSelect = (categories: ItemMenuCategory[]) => {
        const item = categories[categories.length - 1]
        filter.category_ids = item?.id;
        setCategorySelect(item)
        onRefresh()
    }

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

    return <div className="flex flex-col">
        <div className="flex flex-row items-center justify-between px-3">
            <div className="flex flex-row space-x-2 items-center">
                <Dropdown
                    trigger={["click"]}
                    dropdownRender={() => <CategoriesSwipper
                        listCategory={listCategory}
                        setLisCategory={setLisCategory}
                        listSelected={(value) => handleCategoriesSelect(value)}
                    />}
                >
                    <Tooltip title={t("category")}>
                        <button>
                            <IconBase icon="category-outline" size={"24px"} color={categorySelect?.id ? Colors.blue[600] : Colors.gray[500]} />
                        </button>
                    </Tooltip>
                </Dropdown>
                {isChat &&
                    <button
                        onClick={() => setSearch(!isSearch)}
                        className={classNames(
                            ` flex justify-center items-center relative`,
                        )}
                    >
                        <IconBase icon="search-outline" size={"24px"} color={categorySelect?.id ? Colors.blue[600] : Colors.gray[500]} />
                    </button>
                }
                {!isChat &&
                    <div className="border h-[28px] border-gray-100 px-3 items-center flex rounded w-[320px]">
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
                }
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
                    <button className="flex flex-row space-x-2  items-center">
                        {/* <span className="text-lmd">{t("sell_price")}</span> */}
                        <div className="flex flex-row items-center">
                            <span>{cacheStore.listCustomerTypes?.find(el => el?.id == priceTarget)?.name}</span>
                            <IconBase icon="arrowdown" size={"24px"} color={Colors.gray[500]} />
                        </div>
                    </button>
                </Dropdown>
            </div>
            <div className="flex flex-row items-center gap-2">
                <div className={classNames("px-2 py-3",
                    { " border-b-[2px]  border-blue-600": type == "product_list" }
                )}>
                    <button
                        className={classNames(
                            ` flex justify-center items-center relative`,
                        )}

                        onClick={() => { setType("product_list") }}
                    >
                        <IconBase icon={"market-outline"}
                            color={type === "product_list" ? Colors.blue[600] : Colors.gray[500]}
                            size={"24px"}
                        />
                    </button>
                </div>
                <div className={classNames("px-2 py-3",
                    { " border-b-[2px]  border-blue-600": type == "cart" }
                )}>
                    <button
                        onClick={() => { setType("cart") }}
                        className={classNames(
                            ` flex justify-center items-center relative`,
                        )}>
                        <IconBase icon={type === "cart" ? "cart" : "cart-outline"}
                            color={type === "cart" ? Colors.blue[600] : Colors.gray[500]}
                            size={"24px"}
                        />
                        {cartData && cartData.items.length > 0 &&
                            <div className="w-4 h-4 bg-red-400 rounded-full flex justify-center items-center absolute -top-[6px] -right-[6px]">
                                <span className="text-sm text-white">{cartData.items.length}</span>
                            </div>
                        }
                    </button>
                </div>
                <div className={classNames("px-2 py-3",
                    { " border-b-[2px]  border-blue-600": type == "wishlist" }
                )}>
                    <button
                        className={classNames(
                            ` flex justify-center items-center relative`,
                        )}
                        onClick={() => { setType("wishlist") }}
                    >
                        <Icon path={type === "wishlist" ? mdiHeart : mdiHeartOutline} size={"24px"}
                            color={type === "wishlist" ? Colors.blue[600] : Colors.gray[500]}
                        />
                        {wishlistData && wishlistData.length > 0 &&
                            <div className="w-4 h-4 bg-red-400 rounded-full flex justify-center items-center absolute -top-[6px] -right-[6px]">
                                <span className="text-sm text-white">{wishlistData.length}</span>
                            </div>
                        }
                    </button>
                </div>
                {/* <div className={classNames("px-2 py-3",
                    { ".5 border-b-[2px]  border-blue-600": false }
                )}>
                    <button
                        onClick={() => window.alert("Chức năng đang phát triển")}
                        className={classNames(
                            ` flex justify-center items-center relative`,
                        )}
                    >
                        <IconBase icon={"filter-outline"}
                            color={Colors.gray[500]}
                            size={"24px"}
                        />
                    </button>
                </div> */}
            </div>
        </div>
        {isSearch &&
            <div className="py-1 px-3 border-t">
                <div className="border h-[28px] border-gray-100 px-3 items-center flex rounded w-[320px]">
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
        }
        {type == "product_list" && <DetailChildSwipper
            context={contextProduct}
            onSelectCateGoryFilter={(category) => handleCateGoryFilter(category)}
            isChat={isChat}
        />}
    </div >
})