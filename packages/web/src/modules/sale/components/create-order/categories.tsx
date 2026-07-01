import classNames from "classnames";
import { IBaseContextType } from "core-context";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
interface IProps {
    contextProduct: any;
}
export const Categories = observer(({ contextProduct }: IProps) => {
    const { cacheStore } = useCoreStores()
    const [cateActive, setCateActive] = useState<any>(cacheStore.categories[0]);
    const { filter, onRefresh } = useContext(contextProduct) as IBaseContextType<any, any>;
    const onNavigate = (obj) => {
        filter.query = obj;
        onRefresh();
    }
    return <div className="h-[300px] w-[562px] bg-white shadow-lg flex flex-row">
        <div className="flex flex-col w-[132px] overflow-y-auto flex-none">
            {cacheStore.categories.map((item, index) =>
                <button key={index}
                    className={classNames("flex flex-col hover:bg-gray-100 w-full py-1 px-2", { "text-blue-600": cateActive.id == item.id })}
                    onClick={() => setCateActive(item)}
                >
                    <span>{item.name}</span>
                </button>
            )}
        </div>
        <div className="w-full flex flex-col overflow-y-auto border-l px-3">
            {cateActive?.children && cateActive?.children.map((item, index) =>
                <div key={index} className="border-b w-full py-3">
                    <span className="text-gray-900 font-medium">{item.name}</span>
                    <div className="flex flex-wrap flex-row mt-2.5">
                        {item?.children && item?.children.map((obj, index2) =>
                            <button className="w-[96px] flex flex-col items-center" key={index2} onClick={() => onNavigate(obj.name)}>
                                <img src={obj.logo} className="w-[60px] h-[60px]" />
                                <span className="text-gray-600 text-lmd">{obj.name}</span>
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    </div>
})