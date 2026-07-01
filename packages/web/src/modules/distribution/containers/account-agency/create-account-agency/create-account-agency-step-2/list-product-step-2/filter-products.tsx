import { Dropdown, MenuProps } from "antd";
import { TYPE_DISTRIBUTE } from "core-model";
import { useCreateAccountAgencyContext } from "core-modules";
import { useCoreStores } from "core-store";
import { ProductListingsAgentContextType } from "core/src/modules/distribution";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, RadioGroup } from "web-components";


interface IProps {
    context: any;
}


export const FilterProducts = observer(({context}: IProps) => {
    const [t] = useTranslation('distribution-account-agency');
    const [isSearch, setSearch] = useState(false)
    const { cacheStore } = useCoreStores();
    const inputRef = useRef<HTMLInputElement>(null);

    const { data, priceTarget, setPriceTarget } = useCreateAccountAgencyContext();
    const { filter, categorySelect, onRefresh  } = useContext(context) as ProductListingsAgentContextType;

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
    return (
        <div className="m-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <IconBase
                    icon="category-outline"
                    size={20}
                />
                <div className="border h-[28px] border-gray-100 px-3 items-center flex rounded w-[320px]">
                    <input
                        ref={inputRef}
                        placeholder={t('search') || ""}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-full  hover:none `}
                        // value={keyword}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                    />
                </div>
                <div className="flex ml-1 items-center justify-center gap-2">
                    <span>{t('price')}</span>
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
                            <div className="flex flex-row items-center gap-1">
                                <span>{cacheStore.listCustomerTypes?.find(el => el?.id == priceTarget)?.name}</span>
                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                            </div>
                        </button>
                    </Dropdown>
                </div>
            </div>

            <div className="flex">
                <span>{t('distribution')}</span>
                <RadioGroup
                    size="xs"
                    value={data.distribute_product_type}
                    data={[{ value: TYPE_DISTRIBUTE.ALL, label: t("all") },
                    { value: TYPE_DISTRIBUTE.PARTIAL, label: t("only_products") }]}
                    onChange={(value) => data.distribute_product_type = value}
                />
            </div>
        </div>
    )
})