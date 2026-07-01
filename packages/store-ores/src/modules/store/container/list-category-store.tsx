import classNames from "classnames"
import { observer } from "mobx-react"
import { useStoreHomeContext } from "src/context/store-home-conext"

export const ListCategoryStore = observer(() => {
    const { data } = useStoreHomeContext()


    return <div className=" max-xl:px-4 w-full flex justify-center">
        <div className=" grid-cols-4  grid lg:w-[1200px] md:grid-cols-6 lg:grid-cols-8 ">
            {data.list_category.map((item, index) => (
                <div key={index + 1} className={classNames(" border border-gray-100 hover:border-red-300 flex flex-col items-center p-5 bg-white", { " border-r": item.id === 8 })} >
                    <img className="w-full h-full object-contain " src={item.img} />
                    <span className=" max-md:hidden text-md">{item.title}</span>
                </div>))
            }
        </div>
    </div>
})