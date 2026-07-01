import classNames from "classnames";
import { ListWarehouseAddressProvider, useShippingOverViewContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView, Loading } from "web-components";

interface IProps {
    activeId?: number;
    setOpenWarehouse: (value: boolean) => void
}

export const ListWarehouseSelect = observer(({ activeId, setOpenWarehouse }: IProps) => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const [keyword, setKeyword] = useState("");
    const { dataOverView } = useShippingOverViewContext()

    let provider = useMemo(() => {
        let p = new ListWarehouseAddressProvider();
        return p;
    }, [])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    useEffect(() => {
        provider.setFilter(
            {
                page: 1,
                page_size: 25,
                is_active: 1,
                sort: -name,
                query: keyword ? keyword : "",
            })
        provider.refreshData()
    }, [keyword])

    const onSelectWarehouse = (value) => {
        dataOverView.warehouseSelect = value
        setOpenWarehouse(false)
    }

    const renderItem = (item, index) => {
        return (
            <button key={index}
                onClick={() => onSelectWarehouse(item)}
                className={
                    classNames("group2 px-3 space-x-2 w-full flex flex-row justify-between items-center py-1 border-b border-gray-100 hover:bg-blue-50",
                        {
                            "bg-gray-50": item.id == activeId
                        }
                    )}>
                <div className='flex flex-row w-full space-x-2'>
                    <div className="">
                        {item.image_ids && item.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className='object-contain w-[80px] h-[60px]' />
                            :
                            <img src={'/images/logo.png'} className='w-[80px] h-[60px] object-cover' />
                        }
                    </div>
                    <div className='flex flex-col w-full items-start space-y-1'>
                        <span className='font-medium text-llg text-black'>{item.name}</span>
                        <span className='font-normal text-lmd'>
                            {item.address}
                        </span>
                        <div className="w-full text-left">
                            {item.ward?.name}, {item.district?.name}, {item.province?.name}
                        </div>
                    </div>
                </div>
            </button >
        )
    }

    return <div className="bg-white shadow-2xl w-[360px] h-full rounded-lg flex flex-col">
        <div className='flex flex-row items-center justify-between mb-3 pl-3 pr-1 pt-1'>
            <span className='text-llg font-medium pt-2'>{t('select_warehouse')}</span>
        </div>
        <div className='w-full px-3 mb-3'>
            <div className='w-full flex flex-row items-center space-x-2 px-3 py-[10px] border-[1px] border-gray-100 rounded h-9'>
                <IconBase icon='search-outline' color={Colors.black} size={16} />
                <input
                    // value={keyword}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                    placeholder='serach'
                    className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  flex  hover:none'
                />
            </div>
        </div>
        <div className="overflow-y-auto flex flex-col border-t border-gray-100">
            {provider.data.length > 0 &&
                <div className="w-full flex flex-col">
                    <div className="h-[260px] flex flex-col overflow-y-auto overflow-x-hidden">
                        {provider.data.map((item, index) => renderItem(item, index))}
                    </div>
                    <button
                        onClick={() => {
                            dataOverView.warehouseSelect = undefined
                            setOpenWarehouse(false)
                        }}
                        className="h-[40px] flex flex-col items-center justify-center border-t border-gray-100">
                        <span className="text-blue-300">{t("all_warehosue")}</span>
                    </button>
                </div>
            }
            {provider.data.length === 0 && !provider.isFetchData &&
                <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                    <span>{t("data_not_found")}</span>
                </div>
            }
            {provider.isFetchData && provider.data.length === 0 &&
                <div className="h-[300px] flex flex-col justify-center items-center" >
                    <Loading />
                </div>
            }
        </div>
    </div>
})