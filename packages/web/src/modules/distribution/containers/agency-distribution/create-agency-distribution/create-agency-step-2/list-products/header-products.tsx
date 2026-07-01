import { Dropdown, MenuProps, Tooltip } from "antd";
import classNames from "classnames";
import { ProductListingsContextType } from "core-modules";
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
export const HeaderProducts = observer(({ contextProduct, isChat }: IProps) => {
    const [t, i18n, ready] = useTranslation("order");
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

        }
        if (!value) {
            filter.query = undefined;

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
        <div className="flex flex-row items-center justify-between px-3 py-2">
            <div className="flex flex-row space-x-2 gap-2 items-center">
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
                <button>
                    <IconBase icon="filter-outline" size={"24px"} color={categorySelect?.id ? Colors.blue[600] : Colors.gray[500]} />
                </button>
                <button>
                    <IconBase icon="sort-outline" size={"24px"} color={categorySelect?.id ? Colors.blue[600] : Colors.gray[500]} />
                </button>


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

        <DetailChildSwipper
            context={contextProduct}
            onSelectCateGoryFilter={(category) => handleCateGoryFilter(category)}
            isChat={isChat}
        />
    </div >
})