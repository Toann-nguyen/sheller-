import { Rate } from "antd"
import classNames from "classnames"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useDetailProductContext } from "src/context/detail-product-context"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { CheckoutFixedProduct } from "./checkout-fixed"
import SlickMultiImages from "./slick-more-image"

export const InfoProductStore = observer(() => {
    const [t,] = useTranslation("store");
    const { data } = useDetailProductContext();
    const [isOpen, setOpen] = useState(false);

    const handleMinus = () => {
        if (data.quantity > 1) {
            data.quantity = (data.quantity - 1)
        }
    }

    return <div className=" w-full flex flex-col ">
        <span className=" text-gray-500 py-4">Cửa hàng - Máy in - Máy in hóa đơn Xprinter XP350B </span>
        <div className=" w-full bg-white ">
            <div className=" p-5  w-full flex flex-col md:flex-row md:space-x-5">
                <div className=" w-full lg:w-1/2 flex flex-col">
                    <img src={data.list_images.find((image) => image.id === data.select_image).img} className=" max-md:w-[300px]  max-w-[400px] object-contain  self-center" />
                    <div className=" mt-3 w-full h-full max-h-[200px] md:w-[400px] lg:w-full justify-center flex flex-col ">
                        <SlickMultiImages />
                    </div>
                </div>
                <div className=" w-full   flex flex-col lg:w-1/2 gap-y-2 lg:gap-y-4">
                    <span className=" max-md:pt-5 font-medium text-xl lg:text-3xl">{data.name}</span>
                    <div className=" flex space-x-3">
                        <Rate disabled defaultValue={4} style={{ color: 'red', fontSize: '16px' }} />
                        <div className=" px-3 border-x-2 ">
                            <span className=""> 30 </span>
                            <span className=" text-gray-500"> {t("comment")} </span>
                        </div>
                        <div className="">
                            <span className=""> 320 </span>
                            <span className=" text-gray-500"> {t("sold")} </span>
                        </div>
                    </div>
                    <div className=" w-full bg-gray-50 md:px-5 py-4 flex flex-col">
                        <span className="text-gray-500 line-through text-lxs md:text-md">{data.price_real.form.toLocaleString('vi-VN')} VNĐ - {data.price_real.to.toLocaleString('vi-VN')} VNĐ</span>
                        <span className="text-red-300 font-medium text-xl">{(data.price_sale.form.toLocaleString('vi-VN'))} VNĐ - {data.price_sale.to.toLocaleString('vi-VN')} VNĐ</span>
                    </div>
                    <div className=" max-md:hidden flex items-center">
                        <span className=" text-llg w-[120px] ">{t("type")}</span>
                        <div className="flex-1 flex space-x-3 text-gray-500">
                            {data.classifies.map(item =>
                                <button
                                    key={Math.random()}
                                    onClick={() => { data.classifies = (item.key) }}
                                    className={classNames(" hover:border-red-300 hover:text-red-300 border px-3 py-1.5 rounded-sm",
                                        { "border-red-300 text-red-300": data.selectClassify == item.key }
                                    )}>{item.title}</button>)}

                        </div>
                    </div>
                    <div className="max-md:hidden flex items-center">
                        <span className=" text-llg w-[120px] ">{t("color")}</span>
                        <div className="flex-1 flex space-x-3 text-gray-500 ">
                            {data.colors.map(item =>
                                <button
                                    key={Math.random()}
                                    onClick={() => { data.colors = (item.key) }}
                                    className={classNames(" hover:border-red-300 hover:text-red-300 border px-3 py-1.5 rounded-sm",
                                        { "border-red-300 text-red-300": data.selectColor == item.key }
                                    )} >{item.color} </button>)}
                        </div>
                    </div>
                    <div className="max-md:hidden  flex items-center">
                        <span className=" text-llg w-[120px] ">{t("quantity")}</span>
                        <div className="border self-start ">
                            <button onClick={() => handleMinus()} className=" p-1"><IconBase icon="minas-outline" size={16} color={Colors.gray[500]} /> </button>
                            <span className=" p-1.5 px-6 border-x"> {data.quantity}</span>
                            <button onClick={() => data.quantity = (data.quantity + 1)} className=" p-1"><IconBase icon="add-outline" size={16} color={Colors.gray[500]} /> </button>
                        </div>
                    </div>
                    <div className=" w-full border rounded-md text-md max-md:hidden">
                        <div className=" text-red-300 text-llg font-mediu w-full py-2.5 px-4 bg-orange-50">{t("voucher")}</div>
                        <ul className=" list-disc list-inside space-y-2 p-3">
                            <li>Trả góp 12 tháng 0 lãi, 0đ trả trước qua Samsung Finance+ (Xem chi tiết)</li>
                            <li>Tặng Sim 4G Mobifone siêu data - Miễn phí 12 tháng trị giá 1.800.000đ (Xem chi tiết) </li>
                            <li>Trả góp 12 tháng 0 lãi, 0đ trả trước qua Samsung Finance+ (Xem chi tiết)</li>
                            <li>Tặng Sim 4G Mobifone siêu data - Miễn phí 12 tháng trị giá 1.800.000đ (Xem chi tiết) </li>
                        </ul>
                    </div>
                    <div className=" w-full flex space-x-3 max-md:hidden">
                        <button className=" hover:bg-orange-400 py-3 rounded-md w-full text-white font-semibold text-llg bg-[#fa5430] ">{t("buy_now")}</button>
                        <button className="  p-3 rounded-md border  border-[#fa5430]  "><IconBase icon="cart-outline" color={Colors.orange[400]} /></button>
                    </div>
                </div>
            </div>
        </div>
        <div className=" border-t z-20 hidden max-md:block w-full h-10  fixed bottom-0 left-0">
            <button
                onClick={() => setOpen(true)}
                className=" w-1/2 h-full bg-white space-x-1">
                <IconBase icon="cart-outline" color={Colors.orange[400]} size={"20px"} />
                <span> {t("add_to_cart")} </span>
            </button>
            <button onClick={() => setOpen(true)} className="  w-1/2 h-full bg-[#fa5430] text-white">{t("buy_now")} </button>
        </div>

        <CheckoutFixedProduct
            open={isOpen}
            setOpen={setOpen}
            handleMinus={handleMinus} />

        {data.modalVisible && (
            <div onClick={() => setOpen(true)}
                className=" fixed top-0 left-0 w-screen h-screen bg-black z-[9999] text-white">
                <div className=" relative flex justify-center items-center pt-5">
                    <div>2/3</div>
                    <button onClick={() => data.modalVisible = (false)}
                        className=" absolute right-5 top-4">
                        <IconBase icon={"close-outline"} size={20} color={Colors.white} />
                    </button>
                </div>
                <div className=" w-full h-full flex justify-center items-center">
                    <img src={"/images/printer1.png"} className=" max-w-[400px] object-contain  self-center" />
                </div>

            </div>
        )}
    </div>
})