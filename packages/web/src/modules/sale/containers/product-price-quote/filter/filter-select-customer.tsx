import { ProductQuotaionSheetContext, ProductQuotaionSheetContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { DropdownPickCustomer } from "./dropdown-pick-customer";

export const FilterSelectCustomer = observer(() => {
    const [t, i18n, ready] = useTranslation('product_price_quote');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        ProductQuotaionSheetContext
    ) as ProductQuotaionSheetContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.customers = filter?.customers?.filter(x => x !== item);
        filter.customer_id = filter?.customers?.map(x => x.id).join(',');
        if (filter?.customer_id?.length === 0) {
            setAll(true)
        }
    }

    const onSelectUser = (item) => {
        let check = filter?.customers?.find(x => x.id === item.id);
        if (!check)
            filter.customers = [...filter!.customers!, item];
        filter.customer_id = filter?.customers?.map(x => x.id).join(',')
    }

    useEffect(() => {
        if (filter.customers && filter.customers?.length == 0) {
            setAll(true)
        }
    }, [filter.customers])

    return <div className="flex flex-row space-x-[10px] w-full items-center">
        {showAll && filter?.customers?.length === 0 &&
            <div className="flex flex-col items-start">
                <button className="py-1 px-2 min-w-[90px] justify-center items-center flex flex-row space-x-1 rounded-full bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600 font-medium">{t('any')}</span>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
        }

        <div className="gap-2 flex flex-row items-center w-full flex-wrap">
            {filter?.customers?.length! > 0 &&
                filter?.customers?.map((item, index) =>
                    <div key={index} className="py-1 px-2 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                        <div className="min-w-[80px] line-clamp-1 flex flex-row items-center justify-center">
                            <span className="text-lmd flex-none text-blue-600 font-medium">{item?.name}</span>
                            <div className="flex flex-col flex-none cursor-pointer" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[500]} /></div>
                        </div>
                    </div>
                )}
            {!showAll &&
                <div className="w-1/6">
                    <DropdownPickCustomer
                        isFirstSearch={filter?.customers?.length === 0}
                        onSelect={(item) => {
                            onSelectUser(item)
                        }}
                        onBlur={() => {
                            if (filter?.customers?.length === 0) {
                                setAll(true)
                            }
                        }}
                    />
                </div>
            }
        </div>
    </div >
})