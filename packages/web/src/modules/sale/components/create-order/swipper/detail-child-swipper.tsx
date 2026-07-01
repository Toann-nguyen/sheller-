import { Spin } from 'antd'
import classNames from 'classnames'
import { formatMoney } from 'core-common'
import { ListCategoryProvider, ProductListingsContextType } from 'core-modules'
import { CategoryInfo } from 'core-server'
import { observer } from 'mobx-react'
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SwiperCore, { Autoplay, Navigation, Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Swiper, SwiperSlide } from 'swiper/react'
import { IconBase, ImageView } from 'web-components'

SwiperCore.use([Navigation])

interface IProps {
    onSelectCateGoryFilter: (value?: CategoryInfo) => void
    context: any
    isChat?: boolean
}

export const DetailChildSwipper = observer(({ isChat, onSelectCateGoryFilter, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('category', { keyPrefix: 'create_category' });
    const { filter, onRefresh, setCategorySelect, categorySelect } = useContext(context) as ProductListingsContextType;
    const [nextEl, nextElRef] = useSwiperRef<HTMLButtonElement>()
    const [prevEl, prevElRef] = useSwiperRef<HTMLButtonElement>()
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [swiper, setSwiper] = useState<any>(null);

    let dataProvider = useMemo(() => {
        const p = new ListCategoryProvider()
        p.setFilter({
            count_all_product: 1,
            take: 100, parent_id: 0
        })
        p.refreshData()
        return p;
    }, [])

    const hnadleCateGoriesSelect = (item: CategoryInfo) => {
        if (item.id == categorySelect?.id) {
            setCategorySelect(undefined)
            onSelectCateGoryFilter(undefined)
            return
        }
        setCategorySelect(item)
        onSelectCateGoryFilter(item)
    }

    return (
        <div className={'relative w-full min-h-[74px] border-t border-gray-100'}>
            <div className='absolute w-full h-full py-2 px-10 flex items-center'>
                {!dataProvider?.isFetchData && dataProvider?.data && dataProvider?.data?.length > 0 && <Swiper
                    autoplay={false}
                    slidesPerView={isChat ? "auto" : (dataProvider?.data.length >= 5 ? 5 : "auto")}
                    spaceBetween={10}
                    loop={true}
                    className=''
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.activeIndex)

                    }}

                    onSwiper={(swiper) => {
                        setSwiper(swiper);
                        setActiveIndex(swiper.activeIndex)
                    }}
                    navigation={
                        {
                            prevEl,
                            nextEl
                        }
                    }
                    _swiper={(swiper) => swiper}
                    modules={[Autoplay, Pagination]}
                    allowSlideNext
                >
                    {dataProvider?.data?.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div
                                onClick={() => hnadleCateGoriesSelect(item)}
                                className={classNames(
                                    "flex flex-row cursor-pointer h-full border p-2 gap-2",
                                    { ' border-gray-100': item.id != categorySelect?.id },
                                    { 'bg-blue-50 border-blue-600': item.id == categorySelect?.id }

                                )}>
                                <div className='w-[34px] flex-none h-[34px]'>
                                    {item?.image_ids && item?.image_ids.length > 0 ?
                                        <ImageView id={item.image_ids[0]} className="w-[34px] flex-none h-[34px] object-cover" />
                                        :
                                        <img className="w-[34px] h-[34px] flex-none object-cover"
                                            src="/images/logo.png"
                                        />
                                    }
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <span title={item.name} className='text-lmd text-gray-900 line-clamp-1'>{item.name}</span>
                                    <span className='text-lxs text-gray-500 line-clamp-1'>{formatMoney(item.count_all_product)} sản phẩm</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>}
                {dataProvider?.isFetchData && <div className='flex flex-col items-center justify-center w-full h-full'>
                    <Spin />
                </div>}
                {
                    !dataProvider?.isFetchData && dataProvider?.data?.length == 0 &&
                    <div className='flex flex-col items-center justify-center w-full h-full'>
                        <span>{t("emty_category")}</span>
                    </div>
                }
            </div>

            <>
                <button
                    className={classNames(
                        `absolute z-10 text-black top-[25%] left-0 w-9 h-9 rounded-full`,
                        { invisible: activeIndex == 0 },

                    )}
                    ref={prevElRef}
                >
                    <IconBase icon='arrowleft' size={'20px'} color="currentColor" />
                </button>
                <button
                    className={classNames(
                        `absolute z-10 text-black right-0 top-[25%]  w-9 h-9 rounded-full`,
                    )}
                    ref={nextElRef}
                >
                    <IconBase icon='arrowright' size={'20px'} color="currentColor" />
                </button>
            </>
        </div>
    )
})

const useSwiperRef = <T extends HTMLElement>(): [T | null, React.Ref<T>] => {
    const [wrapper, setWrapper] = useState<T | null>(null)
    const ref = useRef<T>(null)

    useEffect(() => {
        if (ref.current) {
            setWrapper(ref.current)
        }
    }, [])

    return [wrapper, ref]
}
