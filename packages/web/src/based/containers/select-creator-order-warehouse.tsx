import { Dropdown } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { UserAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IUser) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    disabled?: boolean;
    item?: IUser;
    warehouse_id?: number;
    isWarehouseManager?: boolean;
    isError?: boolean
}
export const SelectCreatorOrderWarehouseContainer = observer(({ isError, warehouse_id, item, excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, id, disabled, isWarehouseManager }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [users, setUsers] = useState<IUser[]>([])

    useMemo(async () => {
        // if (!warehouse_id) return;
        let param: any = {
            is_active: 1,
            is_get_all: 1
        }
        if (warehouse_id)
            param.warehouse_id = warehouse_id
        if (isWarehouseManager)
            param.is_warehouse_manager = 1
        let res = await UserAPI.getUser(param);
        if (res.Status) {
            setUsers(res.Data.data)
        }
    }, [warehouse_id, isWarehouseManager])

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
        let usersTemp = users;
        if (excludeIds)
            usersTemp = users.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full min-w-[300px] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {usersTemp.filter(x => x.fullname?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index + Math.random()} className="text-ellipsis border-b items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-2">
                    {item.avatar_image_id ?
                        <ImageView id={item.avatar_image_id} className="w-[40px] h-[40px] flex-none rounded-full" />
                        :
                        <div style={{ backgroundColor: getColorFromId(item.id!) }}
                            className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                            <span className="font-medium text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <div className="flex flex-col items-start">
                        <span className="font-medium">{item.fullname}</span>
                        <span className="text-lxs">{item.username}</span>
                    </div>
                </button>
            )}
        </div >
    }

    const renderView = () => {
        let result = item;
        if (!item) {
            result = users.find(x => x.id === id);
        }
        return <div className="w-full group2 flex flex-row items-center space-x-2">
            <span className="text-md font-normal text-black">{result?.fullname}</span>
            {!disabled &&
                <button
                    onClick={() => {
                        setActiveSearch(true)
                        setTimeout(() => {
                            inputRef.current?.focus()
                        }, 200)
                    }}
                    className='group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible '
                >
                    <IconBase icon='edit-outline' color={Colors.gray[800]} size={"16px"} />
                </button>
            }
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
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
                        {(id || item) ? (
                            renderView()
                        ) : (
                            <button className={classNames("w-full flex flex-row items-center justify-between py-[2px] border-b-[1px] ",
                                { "border-red-400": isError },
                                { "border-gray-100": !isError }
                            )}>
                                <span className="text-lmd font-normal text-gray-500">{label}</span>
                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                            </button>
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
                    border-b-[1px] w-full hover:none border-blue-600`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown >
        </div >
    );
})



