import { LeadDynamicFilter, LeadFilterOptionCombineType } from "core-model";
import { useHookContacts } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ItemChipRounded } from "web-components";
import { SelectMarketerContainer } from "./select-marketer";

interface IProps {
    localStore: any
    filterOption: LeadDynamicFilter
}

export const FilterSelectMarketter = observer(({ localStore, filterOption }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' })
    const { filter, onRefresh, setFilter } = useHookContacts()
    const [showAll, setAll] = useState(true);
    const [_, forceUpdate] = useReducer(x => x + 1, 0);

    const checkItemExitIn = (dataString: any, key: any) => {
        if (!dataString) return false
        const containsValue = String(dataString)?.split(",")?.includes(String(key));
        return containsValue
    }
    useEffect(() => {
        filterOption.filter_option_source!.source_filter_key = filterOption.filter_option_source?.source_filter_options_key_mapping?.[0]
    }, [filterOption])

    const checkSelectLeadSource = (filterOpt: LeadDynamicFilter, item: LeadFilterOptionCombineType) => {
        try {
            let keySort = item[filterOpt.filter_option_source?.source_filter_key as any]
            let check = filterOpt.filter_options?.find(el => el[filterOpt.filter_option_source?.source_filter_key as any] == keySort)
            if (check) {
            } else {
                filterOpt.filter_options = [...filterOpt.filter_options || [], item]
                handleChangeUser(filterOpt, item)
            }
            setAll(false)
        } catch (error) {
            console.log(error)
        }
        forceUpdate()
    }
    const handleChangeUser = (filterOpt: LeadDynamicFilter, item: LeadFilterOptionCombineType) => {
        try {
            let keySort = item[filterOpt.filter_option_source?.source_filter_key as any]
            let check = filter[filterOpt.filter_key!] ? filter[filterOpt.filter_key!].toString()?.split(',').includes(String(keySort)) : false
            if (check) {
                let keySort = item[filterOpt.filter_option_source?.source_filter_key as any]
                filter[filterOpt.filter_key!] = filter[filterOpt.filter_key!].split(',').filter((x: any) => x != keySort).join(',')
            } else {
                filter[filterOpt.filter_key!] = filter[filterOpt.filter_key!] ? filter[filterOpt.filter_key!] + ',' + keySort : keySort
            }
            setAll(false)
        } catch (error) {
            console.log(error)
        }
        forceUpdate()
        onRefresh()
    }

    const onRemoveItemProduct = (filterOpt: LeadDynamicFilter, item: LeadFilterOptionCombineType) => {
        try {
            let keySort = item[filterOpt.filter_option_source?.source_filter_key as any]
            filterOpt.filter_options = filterOpt.filter_options?.filter((x: any) => x[filterOpt.filter_option_source?.source_filter_key as any] != keySort)
            filter[filterOpt.filter_key!] = filter[filterOpt.filter_key!] ? filter[filterOpt.filter_key!].toString().split(',').filter((x: any) => x != keySort).join(',') : ""
            setAll(false)
        } catch (error) {
            console.log(error)
        }
        forceUpdate()
        onRefresh()
    }

    return <div className="flex flex-col space-y-[10px] w-full">
        {showAll && filterOption.filter_options && filterOption.filter_options.length === 0 &&
            <button className="h-[52px] w-full text-lmd gap-2 text-gray-600 border border-dashed border-gray-200 flex flex-row items-center justify-center"
                onClick={() => { setAll(false) }}
            >
                <IconBase icon="takecare-outline" size={"20px"} color={Colors.gray[600]} />
                <span>{t("select_staff")}</span>
            </button>
        }
        {filterOption.filter_options && filterOption.filter_options?.length > 0 &&
            < div className="gap-2 flex flex-row flex-wrap">
                {filterOption.filter_options?.map((item, index) =>
                    <ItemChipRounded
                        checked={checkItemExitIn(filter[filterOption.filter_key!], item[filterOption.filter_option_source?.source_filter_key as any])}
                        key={index}
                        showRighIcon={true}
                        onRemoveChip={(e) => {
                            e.stopPropagation()
                            onRemoveItemProduct(filterOption, item)
                        }}
                        label={item.marketer_name || ""}
                        onChange={() => {
                            handleChangeUser(filterOption, item)
                        }}
                    />
                )}
            </div>
        }
        {!showAll &&
            <SelectMarketerContainer
                isFirstSearch={filterOption.filter_options?.length == 0}
                disabledButtonAdd={filterOption.filter_options?.length == 0}
                onSelect={(item) => {
                    checkSelectLeadSource(filterOption, item)
                }}
                onBlur={() => {
                    if (filterOption.filter_options?.length == 0) {
                        setAll(true)
                    }
                }}
            />
        }
    </div >
})