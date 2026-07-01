import classNames from "classnames";
import { PropProjectCategoriesModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { Colors } from "web-assets";
import { IconBase, Loading } from "web-components";

interface IProps {
    data: number[];
    onSelect: (id: number) => void;
    isUpdate?: boolean;
}

class DataFetchingModel {
    @observable data: PropProjectCategoriesModel[] = []
    @observable isFetching: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export const CreateProjectListCategories = observer(({ data, onSelect, isUpdate = true }: IProps) => {
    const [dataFetching, setDataFetching] = useState<DataFetchingModel>(new DataFetchingModel())

    useMemo(async () => {
        let params = {}
        dataFetching.isFetching = true
        await RealEstateAPI.getPropProjectCategories(params).then(res => {
            if (res.Status) {
                dataFetching.data = res.Data.data
            }
        }).catch(err => { }).finally(() => {
            dataFetching.isFetching = false
        })
    }, [])

    return (
        <div className="w-full flex items-center gap-2 text-lxs text-gray-500">
            {dataFetching.data && !dataFetching.isFetching && dataFetching.data?.map(item => (
                <div
                    onClick={() => {isUpdate && onSelect(item.id!)}}
                    key={item?.id}
                    className={classNames("min-w-[80px] h-[50px] flex flex-col gap-0.5 items-center justify-center cursor-pointer rounded-sm border relative px-3",
                        { "border-blue-300": data?.includes(item.id!) },
                        { "border-gray-100 hover:border-gray-400": !data?.includes(item.id!) },
                    )}
                >
                    <IconBase icon={item?.icon_name || "villa-outline"} size={24} color={"currentColor"} />
                    <span>{item?.name}</span>
                    {data?.includes(item.id!) && <IconBase icon={"verified-outline"} size={10} color={Colors.blue[300]} className="absolute top-1 right-1" />}
                </div>
            ))}
            {dataFetching.isFetching &&
                <div className="w-full h-[50px] flex items-center justify-center">
                    <Loading />
                </div>
            }
        </div>
    )
})