import classNames from "classnames"
import { observer } from "mobx-react"
import { useState } from "react"
import { Collapse } from "react-collapse"
import { useTranslation } from "react-i18next"
import { useNavigate, useParams } from "react-router-dom"
import { ImageView } from "src/base/base-temp/ImageView"
import { ShortenText } from "src/base/base-temp/shortenText"
import { useListSetupContext } from "src/context/pages-setup/list-setup-context"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ICheckOrder, useStores } from "web-gateway-store"

export const ProductSuitableBusiness = observer(({ }) => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const [active1, setActive1] = useState(true);
    const { data } = useListSetupContext();
    const params = useParams()
    const [hoveredItem, setHoveredItem] = useState<number>();
    const { sessionStore } = useStores();
    const onNextDetail = (item) => {
        navigate(`/pages/setup/${item.id}`);
        window.scrollTo(0, 0);
    }

    return <div className={classNames(` w-full border rounded-md py-3 px-1.5  md:py-5 md:px-3 `,
        { "border-[#058C52]": active1 },
        { "border-gray-300": sessionStore.check_order >= ICheckOrder.ORDER_SUCCESS }
    )}>
        <button onClick={() => { setActive1(!active1) }} className="items-start w-full flex justify-between md:items-center">
            <div className=" space-x-2 flex ">
                {sessionStore.check_order >= ICheckOrder.ORDER_SUCCESS ?
                    <IconBase icon="done-outline" color={Colors.green[400]} size={20} /> :
                    <IconBase icon="dot-outline" color={Colors.green[400]} size={20} />
                }
                <span className={classNames("md:text-llg text-start ",
                    { " line-through text-gray-500 ": sessionStore.check_order >= ICheckOrder.ORDER_SUCCESS }
                )}>{t("suitable_product")}</span>
            </div>
            <IconBase
                className={" w-[16px] md:w-[24px]"}
                icon={active1 ? "arrowdown" : `arrowright`}
                color={Colors.gray[500]} />
        </button>
        <Collapse isOpened={active1}>
            {
                sessionStore.order_success ?
                    <div className=" w-full ">
                        <div key={Math.random()} className=" w-full flex flex-col border rounded">
                            <div className=" w-full flex py-5 px-4  items-center flex-col md:flex-row">
                                <div className=" w-full flex space-x-3">
                                    {sessionStore.order_success.products![0].package && sessionStore.order_success.products![0].package.image_ids && sessionStore.order_success.products![0].package.image_ids.length > 0 ?
                                        <ImageView id={sessionStore.order_success.products![0].package.image_ids[0]} className='object-cover w-[46px] h-[46px] ' />
                                        :
                                        <img src={"/images/no-data.png"} className=' object-cover border  w-[46px] h-[46px] ' />
                                    }
                                    <div className=" flex flex-col">
                                        <div className=" w-full md:space-x-2 pb-2 flex-col flex md:flex-row">
                                            <span className="text-lxl font-medium">{sessionStore.order_success.products!.length > 0 && sessionStore.order_success.products![0].package && sessionStore.order_success.products![0].package.name} </span>
                                            <span className=" bg-orange-400 text-white px-2 py-1 rounded-full">{sessionStore.order_success.products!.length > 0 && sessionStore.order_success.products![0].name} </span>
                                        </div>
                                        <span className=" text-gray-500"> {sessionStore.order_success.products!.length > 0 && sessionStore.order_success.products![0].package && sessionStore.order_success.products![0].package.description} </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> :
                    <div className=" w-full">
                        {data.listProducts.length > 0 ? <div className=" mt-5 w-full grid grid-cols-2 gap-3 md:gap-4 md:gap-y-3 md:grid-cols-3 lg:grid-cols-5">
                            {data.listProducts.map(item =>
                                <div
                                    // onMouseEnter={() => setHoveredItem(item.id)}
                                    // onMouseLeave={() => setHoveredItem(item.id)}
                                    key={Math.random()}
                                    onClick={() => { onNextDetail(item) }}
                                    className=" rounded-md border h-full transition-all hover:scale-105 duration-75 hover:shadow-md  flex flex-col space-y-2 p-3 bg-white" >
                                    {/* <img src={item.logo} className="  object-contain w-10 h-10 md:w-[168px] md:h-[111px]" /> */}
                                    <div className=" w-full flex flex-col justify-center items-center">
                                        {item.image_ids && item.image_ids.length > 0 ?
                                            <ImageView id={item.image_ids[0]} className='object-contain w-10 h-10 md:w-[168px] md:h-[111px]' />
                                            :
                                            <img src={item.logo} className=' object-cover border w-10 h-10 md:w-[168px] md:h-[111px]' />
                                        }
                                    </div>

                                    <span className=" cursor-pointer font-medium text-llg">{hoveredItem == item.id ? item.name : ShortenText(item.name, 17)}</span>
                                    <span className="text-gray-500 text-lxs md:text-md">{ShortenText(item.description, 45)}</span>
                                </div>)
                            }
                        </div>
                            :
                            <div className=" flex flex-col text-gray-500 w-full justify-center items-center">
                                <IconBase icon="product-outline" color={Colors.gray[300]} size={100} />
                                <span className=" ">{t("no_data")} </span>
                            </div>}
                    </div>
            }

        </Collapse>
    </div>
})