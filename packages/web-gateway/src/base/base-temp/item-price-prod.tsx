import classNames from "classnames"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { PriceListProdModel } from "../../modules/home/components/model/price-list-model"

interface IProps {
    item: PriceListProdModel,
    index?: number,
    setCloseModal?: any,
    closeModal?: boolean
}

export const ItemPriceProd = ({ item, index, setCloseModal, closeModal }: IProps) => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "price_list" })
    return (
        <div key={index} className={classNames(" h-full  border rounded-lg px-4 py-5  w-full flex flex-col  items-center md:py-10 md:w-[573px] lg:w-full lg:px-7  lg:transition lg:ease-in-out ld:delay-75  lg:hover:-translate-y-1 lg:hover:scale-100 lg:duration-300 ",
            { " border-t-[6px] border-orange-400": item.id! % 2 === 0 },
            { " border-t-[6px] border-green-400": item.id! === 3 },
            { " border-t-[6px] border-gray-400": item.id! === 1 },
        )} >
            <span className=" font-medium text-lxl  md:text-2xl lg:text-3xl">{item.header}</span>
            <span className=" pt-4 text-lmd text-gray-500 line-through md:text-llg"> <span>{item.price_real.toLocaleString('en-US').replace(/,/g, '.')} </span><span className="text-llg">đ/ {t("person")}/ {t("month")} </span>  </span>
            <span>{t("buy_two_year")}</span>
            <span className=" pt-2 font-medium text-3xl lg:text-2xl">{item.price_sale.toLocaleString('en-US').replace(/,/g, '.')} <span className="text-llg lg:text-2xl "> VND/ {t("person")} /{t("month")}</span>  </span>
            {item.use_max && <span className="pt-2 text-md ">{item.use_max}</span>}

            <button onClick={() => setCloseModal(!closeModal)} className={classNames(" my-[30px] w-full py-[10px]  font-medium text-llg md:text-xl",
                { " rounded-sm bg-orange-400 text-white hover:bg-orange-300": item.id! % 2 === 0 },
                { " rounded-sm text-green-400 border border-green-400 hover:bg-green-400 hover:text-white": item.id! % 2 !== 0 },
            )} >{t("start_now")}</button>

            {
                item.info.map(temp => (
                    <div key={Math.random()}
                        className=" w-full flex flex-col ">
                        <span className=" text-start w-full font-medium text-llg md:text-lxl">{temp.title}</span>
                        <div className="w-full space-y-2.5  py-4 md:space-y-4">
                            {temp.check!.map((s, i) => (
                                <div key={i} className="w-full justify-start items-center space-x-2 flex">
                                    <IconBase icon="done-outline" color={Colors.gray[500]} size={"20px"} />
                                    <span className=" text-md md:text-llg">{s.description}</span>
                                </div>
                            ))
                            }
                        </div>
                    </div>
                ))
            }
        </div>
    )

}

