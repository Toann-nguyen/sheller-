import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useBusinessTypeContext } from "src/context/auth/type-business-context";
import { IconBase } from "web-components";

export const ChooseTagsStep3 = observer(() => {

    const [t,] = useTranslation("login");
    const { data, onStep3, onItemClick } = useBusinessTypeContext();

    return <div className=" max-w-[491px] w-full flex flex-col pt-[50px]  xl:pt-[160px] ">
        <span className=" w-full mb-6   text-xl  font-medium md:mb-8 md:text-[32px] md:leading-[40px]">{data.dataTags?.title || t("choose_tags")} </span>
        <div className=" w-full  gap-3 flex flex-wrap">
            {
                data.dataTags?.surveyOption.length! > 0 ? data.dataTags!.surveyOption.map(item =>
                    <button key={Math.random()} onClick={() => onItemClick(item.id!)}
                        className={classNames(" py-1.5 px-3 border rounded-full",
                            { "text-green-400 border-green-400": data.tagsCompany!.some(temp => temp === item.id) })}>
                        {item.content}
                    </button>
                ) :
                    <div className=" space-y-5 text-gray-500 h-[200px] w-full flex-col flex justify-center items-center">
                        <div> <IconBase icon="searchinformation-outline" color={"currentColor"} size={60} /></div>
                        <span className="">{t("no_data")} </span>
                    </div>
            }
        </div>
        <button onClick={onStep3}
            className={classNames(" max-md:w-full max-lg:mb-[326px] lg:mb-10 font-medium self-start mt-10 py-1.5 px-4 border rounded-[4px] text-gray-400",
                { "text-green-400 border-green-400 hover:text-white hover:bg-green-400": data.tagsCompany!.length > 0 }
            )}>
            {t("continue")}
        </button>
    </div>
})