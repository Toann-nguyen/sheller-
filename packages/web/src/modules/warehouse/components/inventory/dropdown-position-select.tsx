import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ListWarehousePositionProvider } from "core-modules";
import debounce from 'debounce';
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { v4 as uuidv4 } from 'uuid';

interface Iprop {
    index?: any
    className?: string
    onSelect?: (value: any) => void
    placeholder?: any;
    onBlur?: () => void;
    value?: string
    disabled?: boolean
}


export const DropDownPositionSelect = observer(({ className, placeholder, onSelect, onBlur, value, disabled }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isActiveSearch, onActiveSearch] = useState(false);
    const [positionName, setPositionName] = useState<string>()
    const [keyword, setKeyword] = useState("");
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: any) => {
        console.log(item)
        onActiveSearch(false)
        setPositionName(item.name)
        onSelect && onSelect(item)
    }

    const handleClick = () => {
        onActiveSearch(true)
    }

    useEffect(() => {
        if (value) setPositionName(value)
        else setPositionName('')
    }, [value])

    return (
        <div className={className}>
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement="bottomLeft"
                trigger={['click']}
                dropdownRender={()=><SelectPosition
                    keyword={keyword}
                    onSelectItem={onSelectItem} />}
                open={isActiveDropdonw}
            >
                {isActiveSearch ?
                    <input
                        placeholder={placeholder || t('enter_position') || ""}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={classNames("w-full outline-none bg-transparent border-b-[1px]", { "border-blue-400": isActiveDropdonw }, { "border-gray-200": !isActiveDropdonw })}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                    : <button
                        onClick={() => handleClick()}
                        className="w-full text-left outline-none border-b-[1px]">{positionName || t("select_position")}</button>
                }
            </Dropdown>
        </div>
    )
})

interface ISelectProductProps {
    onSelectItem?: (item: any) => void;
    keyword?: string;
    onSetInputValue?: (item: any) => void
}

const SelectPosition = observer(({ onSelectItem, keyword, onSetInputValue }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    let provider = useMemo(() => {
        let p = new ListWarehousePositionProvider();
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()

    }, [keyword])

    const scrollID = useMemo(() => {
        return uuidv4()
    }, [])

    return (
        <div className="w-[212px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
            <div id={scrollID} className="h-[128px] flex flex-col w-full overflow-y-auto">
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length} //This is important field to render the next data
                        next={() => {
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex">
                            <Spin />
                        </div>}
                        scrollableTarget={scrollID}
                    >
                        {provider.data.map((item, index) =>
                            <button
                                onClick={() => {
                                    onSelectItem && onSelectItem(item)
                                }}
                                key={index}
                                className="text-ellipsis h-[32px] overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                                <span>{item.name}</span>
                            </button>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex ", { "h-[128px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
            </div>
        </div >
    )
})
