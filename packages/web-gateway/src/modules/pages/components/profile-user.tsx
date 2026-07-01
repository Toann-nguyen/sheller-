import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";

export const ProfileUser = observer(({ setActiveDropdonw }) => {
    const { sessionStore } = useStores();
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const onLogout = () => {
        sessionStore.logout();
        navigate("/login")

    }

    return (<div className="bg-white  w-[320px] h-full shadow-md  ">
        <div className=" p-4  border-b flex flex-row space-x-3 items-center ">
            <button className=" w-[32px] h-[32px] rounded-full bg-orange-400 text-white flex justify-center items-center">
                <span className=" self-center mt-0.5">{sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()} </span>
            </button>
            <span className=" text-llg font-medium">{sessionStore.users?.name}</span>
        </div>
        <div className="p-4 flex flex-row justify-between">
            <div className="flex flex-row items-center gap-x-2 ">
                <IconBase icon={"website-outline"} size={16} />
                <span>{"Tiếng Việt"}</span>
            </div>
            <button
                onClick={() => { onLogout() }}
                className=" text-red-300">{t("logout")}</button>
        </div>

    </div>)
})