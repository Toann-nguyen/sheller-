import classNames from "classnames";
import { PropProjectCategoriesModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";

interface IProps {
  filter?: any;
  onSelect: (key: number) => void;
}

class DataFetchingModel {
  @observable data?: PropProjectCategoriesModel[] = []
  @observable isLoading?: boolean = false

  constructor() {
    makeObservable(this)
  }
}

export const ListFilterRealEstateCategories: React.FC<IProps> = observer(({ filter, onSelect }) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [dataFetching, setDataFetching] = useState<DataFetchingModel>(new DataFetchingModel());

  const getListCategories = async () => {
    let params = {}
    dataFetching.isLoading = true;
    const result = await RealEstateAPI.getPropProjectCategories(params);
    if (result.Status) {
      dataFetching.data = result.Data.data;
    }
    dataFetching.isLoading = false;
  }

  useEffect(() => {
    getListCategories()
  }, [])

  return <div className={classNames("flex items-center gap-[28px] text-lxs")}>
    {!dataFetching.isLoading && dataFetching?.data?.map(item => (
      <div
        onClick={() => onSelect(item?.id!)}
        className={classNames("flex flex-col gap-0.5 items-center cursor-pointer",
          { "text-blue-500": filter?.category_ids.includes(item?.id) },
          { "text-gray-500": !filter?.category_ids.includes(item?.id) }
        )}
        key={item?.id}>
        <IconBase icon={item?.icon_name || "villa-outline"} size={24} color={"currentColor"} />
        <span>{item?.name}</span>
      </div>
    ))}
    {dataFetching.isLoading &&
      <div className="w-full h-10 flex items-center justify-center">
        <Loading />
      </div>
    }
  </div>
})
