import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const BaseItemProduct = ({ p, i }) => {
    const navigate = useNavigate();
    const [t,] = useTranslation("store")

    return <div onClick={() => { navigate("/product"); window.scrollTo(0, 0) }} key={i} className=" transition delay-75 md:hover:-translate-y-1 ease-in-out duration-300  flex flex-col bg-white border hover:border-red-300 border-white">
        <img src={p.images[0].img!} className="  md:w-[227px] md:h-[227px] object-contain" />
        <div className=" p-2 md:px-4 pt-2 md:pb-4 flex flex-col">
            <span className="font-medium md:hidden">{p.name.length > 45 ? p.name.slice(0, 45) + "..." : p.name}</span>
            <span className="font-medium max-md:hidden">{p.name.length > 45 ? p.name.slice(0, 45) + "..." : p.name}</span>
            <span className=" pt-2 text-red-300 text-llg"><span className=" text-lsm md:hidden border-b border-red-300">{t("đ")}</span>{p.price_sale.to.toLocaleString().replace(/,/g, ".")} <span className=" max-md:hidden"> {"VND"}</span> </span>
            <span className=" text-xs text-gray-500 line-through max-md:hidden">{p.price_real.to.toLocaleString().replace(/,/g, ".")} {"VND"}</span>
        </div>
    </div>
}