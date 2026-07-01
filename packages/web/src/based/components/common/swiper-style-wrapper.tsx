import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import SwiperCore, { Autoplay, Navigation, Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Swiper, SwiperSlide } from 'swiper/react'
import { IconBase } from './icon-base'

SwiperCore.use([Navigation])
interface IProps<T> {
    data: Array<T>
    slidesPerView?: number | 'auto'
    spaceBetween?: number
    slidesPerGroup?: number
    allowSlideNext?: boolean
    pagination?: boolean
    renderItem: (item: T, index: number) => React.ReactNode
    navigation?: boolean
    loop?: boolean
    className?: string
    swiperClassName?: string
    autoplay?: boolean
    setTypeCategory?: (type: string) => void
    navigateButtonPosition?: "top" | "bottom" | "middle" | "quaterTop" | "haftTop" | "haftBottom"
}
export function SwiperStyleWapper<T>({
    className,
    loop,
    data,
    renderItem,
    swiperClassName,
    slidesPerView,
    spaceBetween,
    slidesPerGroup,
    pagination,
    autoplay,
    navigation,
    setTypeCategory,
    navigateButtonPosition,
}: IProps<T>) {
    const [nextEl, nextElRef] = useSwiperRef<HTMLButtonElement>()
    const [prevEl, prevElRef] = useSwiperRef<HTMLButtonElement>()
    const [paginationEle, paginationRef] = useSwiperRef<HTMLDivElement>()
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [swiper, setSwiper] = useState<any>(null);

    let topPosition = `top-[50%]`
    if (navigateButtonPosition == "top") {
        topPosition = "top-0"
    }
    if (navigateButtonPosition == "quaterTop") {
        topPosition = "top-[12.5%]"
    }
    if (navigateButtonPosition == "bottom") {
        topPosition = "bottom-0"
    }
    if (navigateButtonPosition == "middle") {
        topPosition = "top-[50%]"
    }
    if (navigateButtonPosition == "haftTop") {
        topPosition = "top-[25%]"
    }
    if (navigateButtonPosition == "haftBottom") {
        topPosition = "bottom-[25%]"
    }

    useEffect(() => {
        if (data.length > 0 && swiper) {
            swiper.slideTo(data.length - 1)
        }
    }, [data])
    return (
        <div className={'relative ' + className}>
            <Swiper
                className={swiperClassName}
                autoplay={autoplay ? true : false}
                slidesPerView={slidesPerView}
                spaceBetween={spaceBetween ? spaceBetween : 0}
                slidesPerGroup={slidesPerGroup ? slidesPerGroup : 1}
                loop={loop}
                //loopFillGroupWithBlank={true}
                onSlideChange={(swiper) => {
                    setActiveIndex(swiper.activeIndex)

                }}

                onSwiper={(swiper) => {
                    setSwiper(swiper);
                    setActiveIndex(swiper.activeIndex)
                }}
                navigation={
                    navigation
                        ? {
                            prevEl,
                            nextEl
                        }
                        : false
                }
                _swiper={(swiper) => swiper}
                pagination={{
                    el: paginationEle
                }}
                modules={[Autoplay, Pagination]}
                allowSlideNext
            >
                {data.map((item: T, index) => (
                    <SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
                ))}
            </Swiper>
            {pagination && (
                <div className='flex mt-2 flex-row space-x-2 items-center justify-center'>
                    {data.map((item, index) => (
                        <div
                            key={index}
                        // ref={paginationRef}
                        >
                            {index === activeIndex % data.length ? (
                                <div className='w-2 h-2 rounded-full bg-baseOrange-100' />
                            ) : (
                                <div className='w-2 h-2 rounded-full bg-baseGray-40' />
                            )}
                        </div>
                    ))}
                </div>
            )}
            {navigation && (
                <>
                    <button
                        className={classNames(
                            `absolute z-10 text-white ${topPosition} left-[18px] bg-[#D9D9D9] w-9 h-9 rounded-full`,
                            { invisible: activeIndex == 0 },

                        )}
                        ref={prevElRef}
                    >
                        <IconBase icon='arrowleftdouble-outline' size={'20px'} color="currentColor" />
                    </button>
                    <button
                        className={classNames(
                            `absolute z-10 text-white ${topPosition} right-[18px] bg-[#D9D9D9] w-9 h-9 rounded-full`,
                            { invisible: activeIndex > data.length - 1 }
                        )}
                        ref={nextElRef}
                    >
                        <IconBase icon='arrowrightdouble-outline' size={'20px'} color="currentColor" />
                    </button>
                </>
            )}
        </div>
    )
}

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
