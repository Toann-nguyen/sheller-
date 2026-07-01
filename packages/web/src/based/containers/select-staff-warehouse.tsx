import { Dropdown } from "antd";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { cacheService } from "../../../../core/src/based/services/CacheService";
import { IUser } from "../../../../core/src/models/user-model";
interface IProps {
    onSelect?: (item: IUser) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: IUser;
}
export const SelectStaffWarehouseContainer = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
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

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let users = cacheService.users;
        if (excludeIds)
            users = users.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="w-full overflow-y-auto max-h-[260px]">
                {users.filter(x => x.fullname?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis overflow-hidden flex-none w-full flex flex-col px-3 py-1 hover:bg-gray-100 border-b-[1px] border-gray-100">
                        <span className="font-normal text-md text-black">
                            {item.fullname} ({item.username})
                        </span>
                        <span className="flex flex-row space-x-4">
                            <span className="text-lxs font-normal">{item.phone_number}</span>
                            <span className="text-lxs font-normal">Kho 1 ({item.address})</span>
                        </span>
                    </button>
                )}
            </div>
            <div className="w-full h-[40px] flex items-center justify-center border-t-[1px] border-gray-100">
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-lxs font-normal text-blue-400">{t('add_staff_warehouse')}</span>
                </div>
            </div>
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
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {item && (
                            <div className="w-full flex flex-col">
                                <div className="w-full flex flex-col mb-3">
                                    <span className="text-lmd font-medium text-black mb-1">{item.fullname} ({item.username})</span>
                                    <span className="text-lxs font-normal mb-[2px]">{t('phone')}: {item.phone_number}</span>
                                    <span className="text-lxs font-normal mb-[2px]">{t('mst')}: Kho 1 ({item.address})</span>
                                </div>
                                <span className="font-normal text-lxs text-blue-400">{label || ''}</span>
                            </div>
                        )}
                    </div>
                )
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})



