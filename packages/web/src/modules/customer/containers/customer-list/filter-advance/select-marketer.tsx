import { Dropdown, Spin } from "antd";
import { getColorFromId } from "core-common";
import { ContactDynamicFilterKey } from "core-model";
import { useDinamicFilterCustomer } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: { marketer_name: string }) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}
export const SelectMarketerContainer = observer(({ excludeIds, placeholder, onSelect, disabledButtonAdd, isFirstSearch, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [userList, setUsers] = useState<{ marketer_name: string }[]>([])
    const [loading, setLoading] = useState(false)
    const { httpClientsLocal, dataDynamicFilter } = useDinamicFilterCustomer()

    useMemo(async () => {
        let leadSourceObject = dataDynamicFilter.find(el => el.type == ContactDynamicFilterKey.FILTER_TYPE_MARKETER)
        if (leadSourceObject) {
            let param = {
                page: 1,
                pageSize: 100
            }
            setLoading(true)
            let resApi = await httpClientsLocal?.get(leadSourceObject.filter_option_source?.source_url!, param);
            if (resApi?.Status) {
                setUsers(resApi.Data.data)
                setLoading(false)
            }
            setLoading(false)
        }
    }, [httpClientsLocal, setUsers])

    useEffect(() => {
        setTimeout(() => {
            if (inputRef && inputRef.current) {
                inputRef.current.focus();
            }
        }, 300)
    }, [inputRef])

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdonw(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
        setActiveSearch(false)
    }

    const renderDropdown = () => {
        let users = userList;
        return <div id={"scrollableDiv1"} className="cursor-pointer z-[999999] py-1.5 w-[276px] flex rounded-b flex-col overflow-y-auto h-[236px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {!loading && users.filter(x => x.marketer_name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <div
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3  hover:bg-gray-100 h-[56px] border-b border-gray-100 space-x-1.5">
                    <div style={{ backgroundColor: getColorFromId(index!) }}
                        className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                        <span className="font-medium text-[28px]">{item?.marketer_name?.charAt(0).toLocaleUpperCase()}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="line-clamp-1 text-lmd font-medium text-gray-800">{item.marketer_name}</span>
                    </div>
                </div>
            )}
            {loading && <div className="w-full h-[300px] flex flex-col items-center justify-center">
                <Spin />
            </div>}
            {!loading && users.length == 0 && <div className="w-full h-[300px] flex flex-col items-center justify-center">
                <span>{t("data_not_found")}</span>
            </div>}
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    if (!value) {
                        setActiveSearch(false)
                    }
                    setActiveDropdonw(value)
                }}
            >
                {(!isActiveSearch && !disabledButtonAdd) ?
                    <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                        <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                        <span className="text-blue-400">{t('add')}</span>
                    </button>
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none`}
                        onFocus={() => {
                            // setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})

