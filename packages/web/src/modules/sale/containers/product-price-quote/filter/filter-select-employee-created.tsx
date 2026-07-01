import { ProductQuotaionSheetContext, ProductQuotaionSheetContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectEmployeeContainer } from "src/based/containers/select-employee";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterSelectEmployeeCreated = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        ProductQuotaionSheetContext
    ) as ProductQuotaionSheetContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.users_created = filter?.users_created?.filter(x => x !== item);
        filter.created_by_id = filter?.users_created?.map(x => x.id).join(',');
        if (filter?.created_by_id?.length === 0) {
            setAll(true)
        }
        onRefresh()
    }

    const onSelectUser = (item) => {
        let check = filter?.users_created?.find(x => x.id === item.id);
        if (!check)
            filter.users_created = [...filter!.users_created!, item];
        filter.created_by_id = filter?.users_created?.map(x => x.id).join(',')
        onRefresh()
    }

    useEffect(() => {
        if (filter.users_created && filter.users_created?.length == 0) {
            setAll(true)
        }
    }, [filter.users_created])

    return <div className="flex flex-row space-x-[10px] w-full items-center">
        {showAll && filter?.users_created?.length === 0 &&
            <div className="flex flex-col items-start">
                <button className="py-1 px-2 min-w-[90px] justify-center items-center flex flex-row space-x-1 rounded-full bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600 font-medium">{t('any')}</span>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
        }

        <div className="gap-2 flex flex-row w-full items-center flex-wrap">
            {filter?.users_created?.length! > 0 &&
                filter?.users_created?.map((item, index) =>
                    <div key={index} className="py-1 px-2 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                        <div className="min-w-[80px] line-clamp-1 flex flex-row items-center justify-center">
                            <span className="text-lmd flex-none text-blue-600 font-medium">{item?.fullname}</span>
                            <div className="flex flex-col flex-none cursor-pointer" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[500]} /></div>
                        </div>
                    </div>
                )
            }
            {!showAll &&
                <div className="w-1/6">
                    <SelectEmployeeContainer
                        excludeIds={filter?.users_created?.map(x => x.id!) || []}
                        isFirstSearch={filter?.users_created?.length === 0}
                        onSelect={(item) => {
                            onSelectUser(item)
                        }}
                        onBlur={() => {
                            if (filter?.users_created?.length === 0) {
                                setAll(true)
                            }
                        }}
                    />
                </div>
            }
        </div>
    </div >
})