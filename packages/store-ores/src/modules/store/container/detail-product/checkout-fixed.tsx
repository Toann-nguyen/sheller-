import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useDetailProductContext } from "src/context/detail-product-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const CheckoutFixedProduct = observer(({
    open,
    setOpen,
    handleMinus }) => {
    const [t,] = useTranslation("store");
    const { data } = useDetailProductContext();

    return (
        <div
            onClick={() => setOpen(false)}
            className={classNames(
                "fixed top-0 left-0 w-screen z-50",
                { "h-screen": open }
            )}
            style={{ backgroundColor: "rgba(125, 125, 125, 0.7)" }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={classNames(
                    "bg-white fixed bottom-0 z-[100] border-t left-0 w-full transition duration-300",
                    { "translate-y-[700px]": !open },
                    { "translate-y-[0px] ": open }
                )}
            >
                <div className=" p-3  bg-white relative ">
                    <div className="flex border-b pb-3 ">

                        <div className=" relative">
                            <img src="/images/printer1.png" className=" border w-[119px] h-[119px] object-contain" />
                            <button onClick={() => data.modalVisible = (true)}
                                className=" absolute top-2 right-2 bg-gray-500 p-1 rounded">
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 22 22" fill="white">
                                    <path d="M20.4834 0.766235H15.7959C15.597 0.766235 15.4062 0.845253 15.2656 0.985905C15.1249 1.12656 15.0459 1.31732 15.0459 1.51624C15.0459 1.71515 15.1249 1.90591 15.2656 2.04657C15.4062 2.18722 15.597 2.26624 15.7959 2.26624H19.7334V6.20373C19.7334 6.40265 19.8124 6.59341 19.9531 6.73407C20.0937 6.87472 20.2845 6.95374 20.4834 6.95374C20.6823 6.95374 20.8731 6.87472 21.0137 6.73407C21.1544 6.59341 21.2334 6.40265 21.2334 6.20373V1.51624C21.2334 1.31732 21.1544 1.12656 21.0137 0.985905C20.8731 0.845253 20.6823 0.766235 20.4834 0.766235Z" fill="white" />
                                    <path d="M6.20361 0.766235H1.51611C1.3172 0.766235 1.12644 0.845253 0.985783 0.985905C0.845131 1.12656 0.766113 1.31732 0.766113 1.51624V6.20373C0.766113 6.40265 0.845131 6.59341 0.985783 6.73407C1.12644 6.87472 1.3172 6.95374 1.51611 6.95374C1.71503 6.95374 1.90579 6.87472 2.04644 6.73407C2.1871 6.59341 2.26611 6.40265 2.26611 6.20373V2.26624H6.20361C6.40253 2.26624 6.59329 2.18722 6.73394 2.04657C6.8746 1.90591 6.95361 1.71515 6.95361 1.51624C6.95361 1.31732 6.8746 1.12656 6.73394 0.985905C6.59329 0.845253 6.40253 0.766235 6.20361 0.766235Z" fill="white" />
                                    <path d="M6.20361 19.7338H2.26611V15.7963C2.26611 15.5974 2.1871 15.4066 2.04644 15.2659C1.90579 15.1253 1.71503 15.0463 1.51611 15.0463C1.3172 15.0463 1.12644 15.1253 0.985783 15.2659C0.845131 15.4066 0.766113 15.5974 0.766113 15.7963V20.4838C0.766113 20.6827 0.845131 20.8734 0.985783 21.0141C1.12644 21.1547 1.3172 21.2338 1.51611 21.2338H6.20361C6.40253 21.2338 6.59329 21.1547 6.73394 21.0141C6.8746 20.8734 6.95361 20.6827 6.95361 20.4838C6.95361 20.2849 6.8746 20.0941 6.73394 19.9534C6.59329 19.8128 6.40253 19.7338 6.20361 19.7338Z" fill="white" />
                                    <path d="M20.4834 15.0463C20.2845 15.0463 20.0937 15.1253 19.9531 15.2659C19.8124 15.4066 19.7334 15.5974 19.7334 15.7963V19.7338H15.7959C15.597 19.7338 15.4062 19.8128 15.2656 19.9534C15.1249 20.0941 15.0459 20.2849 15.0459 20.4838C15.0459 20.6827 15.1249 20.8734 15.2656 21.0141C15.4062 21.1547 15.597 21.2338 15.7959 21.2338H20.4834C20.6823 21.2338 20.8731 21.1547 21.0137 21.0141C21.1544 20.8734 21.2334 20.6827 21.2334 20.4838V15.7963C21.2334 15.5974 21.1544 15.4066 21.0137 15.2659C20.8731 15.1253 20.6823 15.0463 20.4834 15.0463Z" fill="white" />
                                </svg>
                            </button>
                        </div>
                        <div className=" w-full ml-3 flex justify-between">
                            <div className="flex flex-col justify-end">
                                <span className="text-gray-500 line-through text-llg">{data.price_real.to.toLocaleString('vi-VN')}</span>
                                <span className="text-red-300 font-medium text-llg"> {data.price_sale.to.toLocaleString('vi-VN')}</span>
                            </div>
                            <button className="flex justify-end " onClick={() => setOpen(false)} >
                                <IconBase icon="close-outline" color={Colors.gray[500]} />
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col w-full pt-3 gap-y-5 ">
                        <div className=" flex items-center">
                            <span className=" text-llg w-[120px] ">{t("type")}</span>
                            <div className="flex-1 flex space-x-3 text-gray-500">
                                {data.classifies.map(item =>
                                    <button
                                        key={Math.random()}
                                        onClick={() => { data.selectClassify = (item.key) }}
                                        className={classNames(" hover:border-red-300 hover:text-red-300 border px-3 py-1.5 rounded-sm",
                                            { "border-red-300 text-red-300": data.selectClassify == item.key }
                                        )}>{item.title}</button>)}
                            </div>
                        </div>
                        <div className=" flex items-center">
                            <span className=" text-llg w-[120px] ">{t("color")}</span>
                            <div className="flex-1 flex space-x-3 text-gray-500">
                                {data.colors.map(item =>
                                    <button
                                        key={Math.random()}
                                        onClick={() => { data.selectColor = (item.key) }}
                                        className={classNames(" hover:border-red-300 hover:text-red-300 border px-3 py-1.5 rounded-sm",
                                            { "border-red-300 text-red-300": data.selectColor == item.key }
                                        )} >{item.color} </button>)}
                            </div>
                        </div>
                        <div className=" flex items-center mb-20">
                            <span className=" text-llg w-[120px] ">{t("quantity")}</span>
                            <div className="border self-start ">
                                <button onClick={() => handleMinus()} className=" p-1"><IconBase icon="minas-outline" size={16} color={Colors.gray[500]} /> </button>
                                <span className=" p-1.5 px-6 border-x"> {data.quantity}</span>
                                <button onClick={() => data.quantity = (data.quantity + 1)} className=" p-1"><IconBase icon="add-outline" size={16} color={Colors.gray[500]} /> </button>
                            </div>
                        </div>
                    </div>
                    <button className="my-3  w-full absolute bottom-0 right-0 p-3 bg-[#fa5430]  text-white">{t("buy_now")}</button>
                </div>
            </div>
        </div>

    )
})