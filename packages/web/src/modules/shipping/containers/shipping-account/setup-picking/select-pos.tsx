import { Spin } from "antd";
import classNames from "classnames";
import { IPOS } from "core-model";
import { ListPostProvider, useCreateShippingAccountContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ButtonIcon, CheckBox } from "web-components";


export const SelectPos = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping')
    const { data } = useCreateShippingAccountContext()
    const [keyword, setKeyword] = useState("")

    let provider = useMemo(() => {
        let p = new ListPostProvider();
        p.setFilter({
            status: 3,
        })
        p.pageSize = 25
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onChnageDataSelect = (item) => {
        if (data.posSelectID.includes(item.id!)) {
            data.posSelectID = data.posSelectID.filter(el => el != item.id)
        } else {
            data.posSelectID = [...data.posSelectID, item.id]
        }
    }

    return (
        <div onClick={(e) => e.stopPropagation()} className="w-full flex flex-col border-b border-gray-100">
            <div className='flex-none w-full h-[44px]'>
                <div className='flex flex-row w-full h-full py-2 px-3 items-center justify-between border-b border-gray-100'>
                    <div className='w-1/2 flex flex-row items-center space-x-2 px-3 py-[10px] border-[1px] border-gray-100 rounded h-7'>
                        <input
                            onChange={debounce((value) => {
                                if (value.target.value.length > 2) {
                                    setKeyword(value.target.value)
                                }
                                if (!value.target.value) {
                                    setKeyword("")
                                }
                            }, 1000)}
                            placeholder={t('search') || ''}
                            className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  flex  hover:none'
                        />
                    </div>
                    <div className='flex flex-row items-center justify-end'>
                        <ButtonIcon icon='sort-down-outline' size='xs' />
                    </div>
                </div>
            </div>
            <div id={"pos-select-scroll"} className="flex flex-col w-full h-[190px] overflow-y-auto">
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        style={{ overflow: "none" }}
                        dataLength={provider.data.length} //This is important field to render the next data
                        next={() => {
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex">
                            {/* <Spin /> */}
                        </div>}

                        scrollableTarget="pos-select-scroll"
                    >
                        {provider.data.map((item: IPOS, index) =>
                            <div className='flex-none w-full min-h-[38px]'>
                                <div
                                    className={classNames('flex flex-row h-full items-start px-[6px]', {
                                        'bg-gray-50': data.posSelectID.includes(item.id as number)
                                    })}
                                >
                                    <div className='flex-none w-6 h-6'>
                                        <div className='flex items-center justify-center h-full w-full'>
                                            <CheckBox
                                                size="xs"
                                                checked={data.posSelectID.includes(item.id as number)}
                                                onChange={() => {
                                                    onChnageDataSelect(item)
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col w-full h-full ml-1 justify-center'>
                                        <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                        <span className="text-lxs font-medium text-gray-500">{item.address}, {item.ward}, {item.district}, {item.province}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex ", { "h-[190px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
            </div>
        </div>
    )
})