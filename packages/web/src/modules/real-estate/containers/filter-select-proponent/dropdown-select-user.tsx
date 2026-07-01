import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { ListEmployeeProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IUser) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    onBlur?: () => void;
    exclude_ids?: string;
}
export const DropdownSelectUser = ({ onSelect, onBlur, exclude_ids, isFirstSearch, showButtonAdd = true }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [open, setOpen] = useState<boolean>(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState();
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const inputRef = useRef<any>();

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

    useEffect(() => {
        if (isFirstSearch) {
            setOpen(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    return <Dropdown
        overlay={
            <SelectCustomer
                keyword={keyword}
                exclude_ids={exclude_ids}
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setOpen(false)
                }} />
        }
        open={open}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setOpen(value)}
    >
        {(!isActiveSearch && showButtonAdd) ?
            <button className="flex flex-row items-center space-x-1" onClick={() => setActiveSearch(true)}>
                <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                <span className="text-blue-400">Thêm</span>
            </button>
            :
            <div className={classNames("flex flex-row items-center",
                { "border-b-[1px] border-gray-100": !isActiveDropdonw },
                { "border-b-[1px] border-blue-600": isActiveDropdonw },
            )}>
                <input
                    autoFocus
                    placeholder={t('search') || ""}
                    ref={inputRef}
                    onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2
                        focus:ring-transparent text-black text-md
                        h-6 w-full hover:none`}
                    onFocus={() => {
                        setActiveDropdonw(true);
                    }}
                />
            </div>
        }
    </Dropdown>
}

interface ICustomerProps {
    onSelect?: (item: IUser) => void;
    keyword?: string;
    exclude_ids?: string;
}
const SelectCustomer = observer(({ onSelect, keyword, exclude_ids }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListEmployeeProvider();
        p.setFilter({})
        p.pageSize = 6;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword, exclude_ids: exclude_ids })
        provider.refreshData()
    }, [keyword, exclude_ids])

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
    }


    return (
        <div className="w-full h-[250px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
            <div id={"scrollableSelectAssignCustomer"} className=" z-20 w-full flex rounded-b flex-col overflow-y-auto "
            >
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length}
                        next={() => {
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex h-6">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollableSelectAssignCustomer"
                    >
                        {provider.data.map((item: IUser, index) =>
                            <button
                                onClick={() => onSelectItem(item)}
                                key={index} className="text-ellipsis overflow-hidden items-center
                                 w-full flex flex-row py-2.5 px-3 border-b border-gray-100 hover:bg-gray-100 space-x-1.5 text-lmd">
                                <div className="flex flex-col items-start space-y-1 w-full ">
                                    <div className="flex flex-row space-x-2 items-center">
                                        {item.avatar_image_id ?
                                            <ImageView
                                                id={item.avatar_image_id}
                                                className="w-10 h-10 border rounded-full"
                                            />
                                            :
                                            <div style={{ background: getColorFromId(item?.id!) }}
                                                className="w-10 h-10 border rounded-full flex flex-row items-center justify-center text-white font-medium text-[28px] leading-[36px]"
                                            >
                                                {item?.fullname?.charAt(0)?.toUpperCase()}
                                            </div>
                                        }
                                        <div className="flex flex-col text-lmd items-start gap-1">
                                            <span className='font-medium'>
                                                {item.fullname}
                                            </span>
                                            <span>{item.username}</span>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
                {!provider.isFetchData && provider.data.length === 0 &&
                    <div className="w-full items-center justify-center flex h-[300px]">
                        <span className="text-lmd text-gray-500">{t('no_data_proponent')}</span>
                    </div>
                }
            </div>
        </div >
    );
})

