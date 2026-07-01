import classNames from "classnames"
import { observer } from "mobx-react"

import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { useDetailProductContext } from "src/context/pages-setup/detail-product-context"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
interface IProps {

}
export const PriceListProduct = observer(({ }: IProps) => {
    const [t,] = useTranslation("login");
    const [tUltimate,] = useTranslation("tabs-products", { keyPrefix: "price_list" });
    const navigate = useNavigate();
    const { data } = useDetailProductContext();
    const onClickButton = (item) => {
        navigate(`/pages/setup/${data.id}/buy/${item.id}`, { state: { data: JSON.stringify(item) } });
        window.scrollTo(0, 0);
    };
    const DataTrial = data.product_groups.find(item => item.trial == 1);

    return <div className="w-full bg-white mt-5  flex flex-col items-center rounded-[4px] pt-5 md:p-6">
        <span className=" font-medium text-llg md:text-xl">{t("choose_product")}</span>
        <span><span className="text-[#058C52]"> {DataTrial?.date_trial || 0} {t("date")}</span> {t("experience_product_free")} </span>
        <div className=" place-items-center items-end pt-5 w-full grid grid-cols-1 gap-y-5 md:gap-y-10 lg:pt-[60px] lg:grid-cols-3 lg:gap-x-8">
            {data.product_groups.length > 0 && data.product_groups.map((item, index) =>
                <div key={index}
                    className="md:w-[573px] lg:w-full w-full justify-end flex flex-col lg:transition lg:ease-in-out ld:delay-75  lg:hover:-translate-y-1 lg:hover:scale-100 lg:duration-300 ">
                    {item.best_seller && <div className=" font-medium text-xl pt-2.5 bg-orange-400 text-white rounded-t-lg flex justify-center ">
                        <span>{t("best_seller")}</span>
                    </div>}
                    <div key={Math.random()}
                        className={classNames(" h-full  border  px-4 py-5   w-full flex flex-col  items-center md:py-10  lg:w-full lg:px-7  ",
                            { " border-t-[6px] border-orange-400": item.id! % 2 === 0 },
                            { " border-t-[6px] border-green-400": item.id! === 3 },
                            { " border-t-[6px] border-gray-400": item.id! === 1 },
                            { "rounded-b-lg ": item.best_seller },
                            { "rounded-lg ": !item.best_seller },
                            { "hidden": item.trial == 1 }
                        )} >
                        <span className=" font-medium text-xl"  >
                            {item.name}
                        </span>
                        <span className=" pt-4 text-lmd text-gray-500 line-through md:text-llg">
                            <span>{
                                Number(item.monthy_fee).toLocaleString('en-US').replace(/,/g, '.')
                            } </span>
                            <span className="text-llg">đ/ {tUltimate("person")}/ {item.unit} </span>
                        </span>
                        <span>{tUltimate("buy_two_year")}  </span>
                        <span className=" pt-2 font-medium text-3xl lg:text-2xl">
                            {
                                Number(item.two_year_fee).toLocaleString('en-US').replace(/,/g, '.')
                            }
                            <span className="text-llg md:text-lxl "> {t("VNĐ")}/{tUltimate("month")}</span>
                        </span>
                        <span className="pt-2 text-md ">{t("use_max")} {item.minium_seat || 0} {t("person")}</span>
                        <button
                            onClick={() => { onClickButton(item) }}
                            className={classNames(" border my-[30px] w-full py-[10px]  font-medium text-llg md:text-xl rounded-sm ",
                                { " rounded-sm bg-orange-400 text-white hover:bg-orange-300": item.id! % 2 === 0 }, item.id! % 2 === 0,
                                { " rounded-sm text-green-400 border border-green-400 hover:bg-green-400 hover:text-white": item.id! % 2 !== 0 },
                            )} >{t("start_now")}</button>
                        {/* {
                            item.infomation?.length! > 0 && item.infomation!.map((x) =>
                                <div key={Math.random()}
                                    className=" w-full flex flex-col ">
                                    <span className=" text-start w-full font-medium text-llg md:text-lxl">{x.title}</span>
                                    <div className="w-full space-y-2.5  py-4 md:space-y-4">

                                        {x.value?.map((e, i) => (
                                            <div key={i} className="w-full justify-start items-center space-x-2 flex">
                                                <IconBase icon="done-outline" color={Colors.gray[500]} size={"20px"} />
                                                <span className=" text-md md:text-llg">{e}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        } */}

                    </div>
                </div>
            )}
        </div>
        {data.product_groups.length == 0 &&
            <div className=" h-[250px] flex flex-col justify-center items-center">
                <IconBase icon="none-outline" size={80} color={Colors.gray[300]} />
                <span className=" pt-3">{t("no_data")} </span>
            </div>
        }
    </div>
})