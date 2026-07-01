
import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { LeadLevelStatus } from "core-model";
import { AddvanceSettingAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    trackerId?: number | string
    disabled?: boolean
    levelId?: number | string
    onSelect: (item: LeadLevelStatus) => void
}

export const DropdownSelectDefaultLevelImport = observer(({ onSelect, trackerId, disabled, levelId }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "sale_tracking_rule" });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const [data, setData] = useState<LeadLevelStatus[]>([])
    const [isFetchng, setFetching] = useState(false);
    const [levelSelect, setLevelSelect] = useState<LeadLevelStatus>()
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    useMemo(async () => {
        if (!trackerId) return
        setFetching(true)
        let resApi = await AddvanceSettingAPI.getLeadLevelStatus({
            query: keyword,
            lead_level_group_id: trackerId,
            pageSize: 100
        })
        if (resApi.Status) {
            let sortingData = resApi.Data.data.sort((a, b) => a.sort_order - b.sort_order)
            setData(sortingData)
        }
        setFetching(false)
    }, [keyword, trackerId])

    useEffect(() => {
        let level = data?.find(el => el.id == levelId)
        setLevelSelect(level)
    }, [levelId, data])

    const onSelectItem = (item: LeadLevelStatus) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false);
    }

    const checkHasChild = (item: LeadLevelStatus) => {
        let isParrent = !item.lead_level_parent_id  ? true : false
        let hasChild = data?.find(el => el.lead_level_parent_id == item.id)
        if(!isParrent) {
            onSelectItem(item)
        }
        if(isParrent) {
            if(!hasChild) {
                onSelectItem(item)
            }
            if(hasChild) {
                return
        }
        }
    }

    const renderDropdown = () => {
        return <div onClick={(e) => e.stopPropagation()} className="min-w-[240px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
            {!isFetchng && data.length > 0 &&
                <div className="flex flex-col w-full overflow-y-auto">
                    {data.map((item, index) =>
                        <button
                            onClick={() => {
                                checkHasChild(item)
                            }}
                            key={index}
                            className={classNames("text-left w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100",
                                { "bg-gray-50": item.id == levelId },
                                { "pl-10": !!item.lead_level_parent_id }
                            )}
                        >
                            <span>{item.short_name}</span>
                            <span>{item.name}</span>
                        </button>
                    )}
                </div>
            }
            {
                isFetchng && <div className="w-full h-full flex flex-row items-center justify-center">
                    <Spin />
                </div>
            }
            {
                !isFetchng && data.length == 0 && <div className="w-full h-full flex flex-row items-center justify-center">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    return (
        <div>
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {!levelId ?
                    <div
                        onClick={(e) => setActiveDropdonw(true)}
                        className="border-b-[1px] w-[300px] border-gray-500 flex flex-row items-center space-x-2">
                        <IconBase icon="search-outline" size={16} />
                        <input
                            disabled={disabled}
                            placeholder={t('search_level')!}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value);
                                e.stopPropagation();
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-lmd placeholder:text-gray-300
                    h-6 w-full hover:none`}
                        />
                    </div>
                    :
                    <div
                        onClick={(e) => setActiveDropdonw(true)}
                        className="w-[300px] border-gray-500 flex flex-row text-lmd items-center space-x-2">
                        <span>{levelSelect?.short_name || t("emty")}</span>
                        <IconBase icon="arrowdown" size={16} />
                    </div>
                }
            </Dropdown>
        </div>
    )
})

