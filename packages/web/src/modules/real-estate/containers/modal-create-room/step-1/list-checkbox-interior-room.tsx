import { FurnituresModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase, Loading } from "web-components";

interface IProps {
  disabled: boolean;
  isChecked: (value: FurnituresModel) => boolean;
  onChange: (value: FurnituresModel) => void;
}

class DataFetchingModel {
  @observable data: FurnituresModel[] = [];
  @observable isFetching: boolean = false;

  constructor() {
    makeObservable(this)
  }
}

export const ListCheckboxInteriorRoom = observer(({ disabled, isChecked, onChange }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [dataFetching, setDataFetching] = useState<DataFetchingModel>(new DataFetchingModel());

  useMemo(async () => {
    let params = {
      is_get_all: 1
    }
    dataFetching.isFetching = true;
    await RealEstateAPI.getPropRoomFurnitures(params).then(rs => {
      if (rs.Status) {
        dataFetching.data = rs?.Data?.data
      }
    }).catch(error => { }).finally(() => {
      dataFetching.isFetching = false;
    })
  }, [])

  return (
    <>
      {(dataFetching.data.length > 0 && !dataFetching.isFetching) &&
        <div className="grid grid-cols-4 gap-x-4">
          {dataFetching?.data?.map(item => (
            <CheckBox
              size="md"
              label={
                <div className="flex items-center gap-2 text-gray-700">
                  <IconBase icon={item?.icon_name!} size={16} color="currentColor" />
                  <span>{item?.name}</span>
                </div>
              }
              disabled={disabled}
              primary
              checked={isChecked(item)}
              onChange={() => {
                console.log('item', item)
                onChange(item)
              }}
            />
          ))}
        </div>}
      {dataFetching.isFetching && <div className="flex justify-center items-center h-[100px] text-lmd">
        <Loading />
      </div>}
      {(dataFetching.data.length === 0 && !dataFetching.isFetching) &&
        <div className="flex justify-center items-center h-[100px] text-lmd text-gray-500">
          {t('no_data_furniture')}
        </div>
      }
    </>
  )
})
