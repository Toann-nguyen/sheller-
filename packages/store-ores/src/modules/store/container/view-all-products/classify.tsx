import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ClassifyProductsStore = observer(() => {
    const [t,] = useTranslation("store");

    const data = [
        {
            id: 1,
            label: t("cl1")
        },
        {
            id: 2,
            label: t("cl2")
        },
        {
            id: 3,
            label: t("cl3")
        },
        {
            id: 4,
            label: t("cl4")
        },
        {
            id: 5,
            label: t("cl5")
        },
        {
            id: 6,
            label: t("cl6")
        },
        {
            id: 7,
            label: t("cl7")
        },

    ]

    return <div className=" w-full flex flex-col items-center px-4 mb-5">
        <div className="w-full max-w-[1200px] flex flex-col ">
            <span className="font-medium text-xl">{t("classify")} </span>
            <div className=" pt-2.5 w-full gap-3 flex flex-wrap">
                {data.map((item, index) =>
                    <div key={index} className=" self-start space-x-3  flex items-center bg-white border py-1.5 px-4 rounded-sm" >
                        <span className=" whitespace-nowrap">{item.label}</span>
                        <IconBase icon="arrowdown" size={"14px"} />
                    </div>
                )}
            </div>
        </div>
    </div>
})
