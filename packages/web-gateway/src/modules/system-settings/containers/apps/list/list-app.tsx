import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

export const ListAppsContainer = observer(() => {
    const [t,] = useTranslation("app")
    return <div className=" w-full h-full flex flex-col justify-center items-center ">

        {/* <div className=" flex-wrap pt-[30px] w-full flex flex-row gap-5">
            <ItemCamera />
            <ItemCamera />
            <ItemCamera />
            <ItemCamera />
            <ItemCamera />
            <ItemCamera />
        </div> */}
        <div className="flex flex-col pt-[256px] items-center ">
            <IconBase icon="none-outline" size={60} color={Colors.gray[300]} />
            <span className=" pt-4">{ t("not")}</span>

        </div>
    </div>

})

const ItemCamera = observer(() => {
    return <div className="w-[285px] h-[294px] bg-green-50 opacity-60 ">

    </div>

})
