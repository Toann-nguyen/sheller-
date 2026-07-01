import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";

export const TypeAppStep1Container = observer(() => {
    const [t, i18n, ready] = useTranslation("app");
    const { data, onStep1 } = useCreateAppContext();

    const dataOption = [
        {
            key: 1,
            image: "/images/app1.png",
            title: t("count_object"),
            description: t("note_count_object")
        },
        {
            key: 2,
            image: "/images/app2.png",
            title: t("folow_object"),
            description: t("note_folow_object")
        },
        {
            key: 3,
            image: "/images/app3.png",
            title: t("crowd"),
            description: t("note_crowd")

        },
        {
            key: 4,
            image: "/images/app4.png",
            title: t("iden"),
            description: t("note_iden")

        },
        {
            key: 5,
            image: "/images/app4.png",
            title: t("celebrity"),
            description: t("note_celebrity")

        },
        {
            key: 6,
            image: "/images/app4.png",
            title: t("animal"),
            description: t("note_animal")
        },
    ]

    return <div className=" w-full flex flex-col">
        <span className="pt-[30px] pb-5 text-lxl font-medium">{t("image")}</span>
        <div className=" w-full grid-cols-3 grid gap-5 ">
            {dataOption.map((item, index) => (
                <button
                    onClick={() => onStep1(item.key)}
                    key={index} className="hover:scale-105 transition-all duration-300 hover:opacity-90  rounded-sm bg-white flex flex-col">
                    <img src={item.image} />
                    <div className=" text-start p-5 flex flex-col">
                        <span className=" font-medium text-llg">{item.title}</span>
                        <span className="pt-2 text-gray-500">{item.description}</span>
                    </div>
                </button>
            ))}
        </div>

    </div>
})