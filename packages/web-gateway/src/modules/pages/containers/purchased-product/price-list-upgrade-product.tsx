import classNames from "classnames"
import { motion } from "framer-motion"
import { observer } from "mobx-react"

import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { useDetailUpgradeProductContext } from "src/context/purchased/detail-upgrade-product-context"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { useStores } from "web-gateway-store"
interface IProps {
}
export const PriceListUpgradeProduct = observer(({ }: IProps) => {
    const [t,] = useTranslation("login");
    const [tUltimate,] = useTranslation("tabs-products", { keyPrefix: "price_list" });
    const navigate = useNavigate();
    const { data } = useDetailUpgradeProductContext();
    const { uiStore } = useStores()
    const onClickButton = (item) => {
        navigate(`buy/${item.id}`);
        window.scrollTo(0, 0);
    }

    return <div className="w-full bg-white mt-5  flex flex-col items-center rounded-[4px] pt-5 md:p-6">
        <span className=" font-medium text-llg md:text-xl">{t("choose_product")}</span>
        <span><span className="text-[#058C52]"> 14 {t("date")}</span> {t("experience_product_free")} </span>
        <div className=" place-items-center  pt-5 w-full grid grid-cols-1 gap-y-5 md:gap-y-10 lg:pt-[60px] lg:grid-cols-3 lg:gap-x-8">
            {data && data.children!.map((item, index) =>
                <div className=" w-full self-end" key={Math.random()}>
                    {item.id && <div className=" py-2.5 rounded-t-lg w-full text-center bg-orange-400 text-white text-lxl lg:text-xl ">{t("using")}</div>}
                    <div
                        className={classNames("  border-t-[6px] border-green-400 h-full  border  px-4 py-5  w-full flex flex-col  items-center md:py-10 md:w-[573px] lg:w-full lg:px-7  lg:transition lg:ease-in-out ld:delay-75  lg:hover:-translate-y-1 lg:hover:scale-100 lg:duration-300 ",
                            { " border-t-[0px] border-orange-400 rounded-b-lg": item.id },
                            { "  rounded-lg": item.id },

                            // { " border-t-[6px] border-green-400": item.id! === 3 },
                        )} >
                        <motion.span className=" font-medium text-xl"  >
                            {item.name}
                        </motion.span>
                        <span className=" pt-4 text-lmd text-gray-500 line-through md:text-llg">
                            <span>{
                                item.price_settings![0].price.toLocaleString('en-US').replace(/,/g, '.')
                            } </span>
                            <span className="text-llg">đ/ {tUltimate("person")}/ {tUltimate("month")} </span>
                        </span>
                        <span>{tUltimate("buy_two_year")}</span>
                        <span className=" pt-2 font-medium text-3xl lg:text-2xl">
                            {
                                item.price_settings![0].price.toLocaleString('en-US').replace(/,/g, '.')
                            }
                            <span className="text-llg md:text-lxl "> VND/ {tUltimate("person")} /{tUltimate("month")}</span>
                        </span>
                        <span className="pt-2 text-md ">{tUltimate("use_max_five")}</span>
                        <button
                            onClick={() => { onClickButton(item) }}
                            className={classNames(" border my-[30px] w-full py-[10px]  font-medium text-llg md:text-xl rounded-sm ",
                                { " rounded-sm  text-gray-300   border-gray-300 ": item.id },
                                { " text-green-500 border-green-400 hover:bg-green-400 hover:text-white ": item.id },
                            )}
                            disabled={item.id ? true : false}
                        >{t("start_now")}</button>
                    </div>
                </div>
            )}
        </div>
        {data && data.children!.length <= 0 &&
            <div className=" h-[250px] flex flex-col justify-center items-center">
                <IconBase icon="none-outline" size={80} color={Colors.gray[300]} />
                <span className=" pt-3">{t("no_data")} </span>
            </div>}
    </div>
})