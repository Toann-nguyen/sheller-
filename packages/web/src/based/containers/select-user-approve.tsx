import { Dropdown, Spin } from "antd";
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
    value?: IUser
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    id?: number;
    disabled?: boolean;
}
export const SelectUserApproveContainer = observer(({ excludeIds, placeholder, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "approve_role" });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const inputRef = useRef<any>();
    const [data, setData] = useState<any[]>([])

    useMemo(async () => {
        if (isActiveDropdonw) {
            let res = await UserAPI.getUser({
                is_active: 1,
                query: keyword
            });
            if (res.Status) {
                setData(res.Data.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            let res = await UserAPI.getUser({
                is_active: 1,
                query: keyword
            });
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setData(res.Data.data);
            }
        }
    }, [keyword])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 850)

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
        let dataTemp = data
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))

        return <div id={"scrollableDiv1"} className=" z-[999999] w-[400px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        {item.avatar_image_id ?
                            <ImageView id={item.avatar_image_id} className="w-[40px] h-[40px] flex-none rounded-full" />
                            :
                            <div style={{ backgroundColor: getColorFromId(item.id!) }}
                                className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                                <span className="font-medium text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                            </div>
                        }
                        <div className="flex flex-col items-start">
                            <span className="text-lmd font-medium text-gray-900">{item.fullname} ({item.username})</span>
                            <span className=" pt-1 text-gray-700">{item.phone_number}</span>
                        </div>
                    </button>
                )}
                {dataTemp.length == 0 && isFetchData &&
                    <div className="flex flex-col items-center justify-center h-[300px]">
                        <Spin />
                    </div>
                }
                {dataTemp.length == 0 && !isFetchData &&
                    <div className="flex flex-col items-center justify-center h-[300px]">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    }

    const renderView = () => {
        let item = value;
        if (!value) {
            item = data.find(x => x.id === id);
        }
        return <div className="w-full group2 flex flex-col items-start">
            {
                !disabled &&
                <button
                    onClick={() => {
                        setActiveSearch(true)
                        setTimeout(() => {
                            inputRef.current?.focus()
                        }, 200)
                    }}
                    className="underline text-blue-400 py-2 "
                >
                    <IconBase icon="add-outline" size={"12px"} color={Colors.blue[400]} /> {t("add")}
                </button>
            }
        </div >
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
                        {renderView()}
                    </div>
                )
                    :
                    <div
                        className="py-2"
                        onClick={() => {
                            setActiveDropdonw(true)
                            setTimeout(() => {
                                inputRef.current.focus();
                            }, 300)
                        }}>
                        <input
                            autoFocus
                            placeholder={placeholder || t('choice') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-[400px] hover:none focus:border-blue-400 `}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>
                }
            </Dropdown >
        </div >
    );
})



