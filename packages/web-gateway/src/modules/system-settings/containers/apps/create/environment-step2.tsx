import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";

export const EnvironmentStep2Container = observer(() => {
    const [t,] = useTranslation("app");
    const { data, onStep2 } = useCreateAppContext()
    const dataOption = [
        {
            key: 1,
            image: "/images/envi1.png",
            title: t("person"),
            description: t("note_person")
        },
        {
            key: 2,
            image: "/images/envi1.png",
            title: t("away_person"),
            description: t("note_away_person")
        },
        {
            key: 3,
            image: "/images/envi1.png",
            title: t("human_head"),
            description: t("note_human_head")

        },
        {
            key: 4,
            image: "/images/envi1.png",
            title: t("away_human_heade"),
            description: t("note_away_human_heade")

        },
        {
            key: 5,
            image: "/images/envi2.png",
            title: t("grocery_store"),
            description: t("note_grocery_store")

        },
        {
            key: 6,
            image: "/images/envi3.png",
            title: t("bank_phacmacy"),
            description: t("note_bank_phacmacy")
        },
        {
            key: 7,
            image: "/images/envi4.png",
            title: t("home"),
            description: t("note_home")
        },
    ]
    return <div className=" w-full mt-5 grid grid-cols-4 gap-5">

        {dataOption.map((item, index) => (
            <button
                onClick={() => onStep2(item.key)}
                key={index} className="hover:scale-105 transition-all duration-300 hover:opacity-90  rounded-sm bg-white flex flex-col">
                <img src={item.image} />
                <div className=" text-start p-5 flex flex-col">
                    <span className=" font-medium text-llg">{item.title}</span>
                    <span className="pt-2 text-gray-500">{item.description}</span>
                </div>
            </button>
        ))}
    </div>
})