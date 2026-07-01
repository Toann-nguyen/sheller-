import { observer } from "mobx-react"

export const ListCameraContainer = observer(() => {

    return <div className=" flex-wrap pt-[30px] w-full flex flex-row gap-5">
        <ItemCamera />
        <ItemCamera />
        <ItemCamera />
        <ItemCamera />
        <ItemCamera />
        <ItemCamera />

    </div>
})

const ItemCamera = observer(() => {
    return <div className="w-[285px] h-[294px] bg-green-50 opacity-60">

    </div>

})

