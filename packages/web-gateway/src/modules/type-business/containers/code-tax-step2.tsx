import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useBusinessTypeContext } from "src/context/auth/type-business-context";
import { useStores } from "web-gateway-store";

export const CodeTaxStep2 = observer(() => {
    const [t,] = useTranslation("login");
    const { data, onStep2 } = useBusinessTypeContext();
    const navigate = useNavigate();

    // Nhập mã số thuế:  0106721234
    const { sessionStore } = useStores();


    return <div className={classNames("max-w-[491px] max-h-[412px]  w-full  h-full flex flex-col pt-[30px] xl:pt-[160px]",
        { "xl:pt-[60px]": data.infoCompany })} >
        <div className=" w-full  flex flex-col">
            <span className=" text-xl mb-6 font-medium md:text-[32px] md:leading-[40px]  md:mb-8"> {t("code_tax")} </span>
            <div className=" flex flex-col relative">
                <input className={classNames("  outline-none   text-md border-b-[1px] w-full", { "border-red-400": data.errorCode })}
                    placeholder={t("enter_code_tax") || ""}
                    value={data.code}
                    onChange={(e) => data.code = (e.target.value)}
                />
                {data.errorCode && <span className=" absolute top-5 text-red-400 pt-2 text-lxs">{t("err_code_tax")}</span>}
            </div>

            {data.infoCompany && data.infoCompany && <div className=" flex flex-col pt-3">
                <span className=" text-llg pb-2 md:text-xl font-medium">{data.infoCompany.name}</span>
                <span className=" md:text-llg text-gray-500"> {t("address")}: {data.infoCompany.address}</span>
                {data.infoCompany.phone && <span className="pt-1 text-llg text-gray-500"> {t("SDT")}: {data.infoCompany.phone}</span>}
            </div>}
            <button onClick={() => { !data.infoCompany ? onStep2() : navigate("/select/tags") }}
                className={classNames(" max-md:w-full  lg:mt-[210px] mt-[50px] mb-[320px] self-start  py-1.5 px-4 border rounded-[4px] text-gray-400  md:mt-[60px]",
                    { "text-green-400 border-green-400 hover:text-white hover:bg-green-400": data.code }
                )}>{t("continue")}
            </button>
        </div>
    </div>
})


