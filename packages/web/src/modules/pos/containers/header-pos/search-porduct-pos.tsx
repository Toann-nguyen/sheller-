import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const SearchProductPos = observer(() => {
    return <div className="text-white px-3 py-4">
        <div className=" w-80 border-b-[1px] border-b-white  border-gray-500 flex flex-row items-center space-x-2">
            <IconBase icon="search-outline" size={16} color={Colors.white} />
            <input
                placeholder="Tìm kiếm"
                className={`focus:outline-none bg-green-500 focus:ring-2 
                    focus:ring-transparent text-white text-md 
                     w-full hover:none`}
            />
        </div>
    </div>

})