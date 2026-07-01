import { ProjectSurveyResultModel, ServiceSurveyResultModel } from "core-model";
import { KEY_PERSONAL_SERVICE, PROPS_PROPERTY_SERVICE_CATEGORY, RealEstateAPI } from "core-server";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { InputEditingCustom } from "src/modules/real-estate/components/project-survey/input-editing_custom";
import { LabelProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/label-project-survey-detail";
import { DropdownSelectUnitService } from "src/modules/real-estate/containers/project-survey/dropdown-select-unit-service";
import { CheckBox, CollapseExtend, IconBase, Loading } from "web-components";

interface IDataCheckBox {
  id?: number;
  icon?: string;
  label?: string;
}

interface IProps {
  data?: ProjectSurveyResultModel
  isUpdate?: boolean
  checkShowContent: (key: string) => boolean
}

class DataFetchingModel {
  @observable data: ServiceSurveyResultModel[] = [];
  @observable dataParkingService: ServiceSurveyResultModel[] = [];
  @observable dataChargingService: ServiceSurveyResultModel[] = [];
  @observable dataActivitiesService: ServiceSurveyResultModel[] = [];
  @observable isFetching: boolean = false;

  constructor() {
    makeObservable(this);
  }
}


export const ServiceProjectContainer = observer(({ data, isUpdate, checkShowContent }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [dataFetching, setDataFetching] = useState<DataFetchingModel>(new DataFetchingModel());
  useMemo(async () => {
    let params = {
    }
    dataFetching.isFetching = true;
    await RealEstateAPI.getPropProjectServices(params).then(rs => {
      if (rs.Status) {
        dataFetching.data = rs?.Data?.data
        dataFetching.dataParkingService = rs?.Data?.data.filter(it => it.category_id === PROPS_PROPERTY_SERVICE_CATEGORY.PARKING)
        dataFetching.dataChargingService = rs?.Data?.data.filter(it => it.category_id === PROPS_PROPERTY_SERVICE_CATEGORY.CHARGING)
        dataFetching.dataActivitiesService = rs?.Data?.data.filter(it => it.category_id === PROPS_PROPERTY_SERVICE_CATEGORY.ACTIVITIES)
      }
    }).finally(() => {
      dataFetching.isFetching = false;
    })
  }, [])

  const isHaveService = (id: number) => {
    if (data?.services && data?.services?.length > 0) {
      return data?.services?.some(it => it.id === id)
    }
    return false;
  }

  const handleToggleCheckbox = (id_service: number) => {
    if (isHaveService(id_service)) {
      data?.services?.map((itemService, index) => {
        if (itemService.id === id_service) {
          data.services?.splice(index, 1)
        }
      })
    } else {
      const newItemService = new ServiceSurveyResultModel();
      newItemService.id = id_service
      newItemService.name = dataFetching?.data?.find(it => it.id === id_service)?.name
      newItemService.icon_name = dataFetching?.data?.find(it => it.id === id_service)?.icon_name
      if (data) {
        data.services = [...data.services || [], newItemService];
      }
    }
  }

  console.log("DTAAAAA", data?.services)
  const handleChangeValue = (value: any, key_object: string, infor_service: ServiceSurveyResultModel) => {
    if (isHaveService(infor_service?.id!)) {
      data?.services?.map((itemService, index) => {
        if (itemService.id === infor_service?.id) {
          itemService[key_object] = value
        }
      })
    } else {
      // Khi service là mảng rỗng []
      const newItemService = new ServiceSurveyResultModel();
      newItemService.id = infor_service?.id
      newItemService.name = infor_service?.name
      newItemService.icon_name = infor_service?.icon_name
      newItemService[key_object] = value
      if (data) {
        data.services = [...data.services || [], newItemService];
      }
    }
  }

  const renderValue = (key: string, id_service) => {
    if (data?.services && data?.services?.length > 0) {
      for (const itemService of data.services) {
        if (itemService.id === id_service) {
          return itemService[key];
        }
      }
    }
    return '';
  }

  const isCheckedService = (id: number) => {
    if (data?.services && data?.services?.length > 0) {
      return data?.services?.some(it => it.id === id)
    }
    return false;
  }

  return <div className="flex flex-col gap-2 px-1.5 text-lmd text-gray-700">
    <div className="w-full flex px-1.5">
      <LabelProjectSurveyDetail label={`1.5. ${t("service")}`} labelKey={KEY_PERSONAL_SERVICE.SERVICE} />
    </div>
    <CollapseExtend isOpen={checkShowContent(KEY_PERSONAL_SERVICE.SERVICE)}>
      {(dataFetching?.dataParkingService?.length > 0 && !dataFetching.isFetching) && <div className="flex flex-col gap-1.5">
        <div className="flex flex-col gap-2">
          <div className="px-1.5 grid grid-cols-4 gap-x-2">
            {dataFetching?.dataParkingService?.map((item) => (
              <ItemServiceProject
                item={item}
                isUpdate={isUpdate}
                handleChangeValue={handleChangeValue}
                renderValue={renderValue}
              />
            ))}
          </div>
        </div>
        {dataFetching?.dataChargingService &&
          <>
            <div className="flex items-center gap-2">
              <CheckBox
                size="md"
                label={
                  <div className="flex items-center gap-2 text-gray-700">
                    <IconBase icon={"charger-outline"} size={16} color="currentColor" />
                    <span>{t('charging_station')}:</span>
                  </div>
                }
                checked
                primary
              />
              <div className="flex items-center gap-4">
                {dataFetching?.dataChargingService?.map((it2, idx2) => {
                  return <>
                    <InputEditingCustom
                      label={<IconBase icon={it2.icon_name!} size={16} color={"currentColor"} />}
                      isDisable={!isUpdate}
                      className="w-6"
                      value={renderValue('quantity', it2.id)}
                      onChange={(value) => handleChangeValue(value, 'quantity', it2)}
                    />

                  </>
                })}
              </div>
              <div className="flex w-full items-center gap-1 ml-[26px]">
                <span className="flex-none">{t("service_fee")}:</span>
                <InputEditingCustom
                  label={<DropdownSelectUnitService
                    placeholder={t('unit')}
                    disabled={!isUpdate}
                    className="w-[130px] flex-none"
                    onSelect={(value) => {
                      handleChangeValue(value.id, 'unit_id', dataFetching?.dataChargingService[0])
                      handleChangeValue(value.name, 'unit_name', dataFetching?.dataChargingService[0])
                    }}
                    value={renderValue('unit_name', dataFetching?.dataChargingService[0].id)}
                  />}
                  isDisable={!isUpdate}
                  className="w-[96px]"
                  value={renderValue('fee', dataFetching?.dataChargingService[0].id)}
                  onChange={(value) => handleChangeValue(value, 'fee', dataFetching?.dataChargingService[0])}
                />
              </div>
            </div>
            <div className="mx-1.5 border-b border-gray-100"></div>
          </>}
        <div className="grid grid-cols-2 gap-x-4">
          {dataFetching?.data?.filter(item => item.category_id === PROPS_PROPERTY_SERVICE_CATEGORY.ACTIVITIES)?.map((it2, idx2) => (
            <div key={idx2} className="flex items-center gap-x-4">
              <CheckBox
                size="md"
                label={
                  <div className="flex items-center gap-2 text-gray-700">
                    <IconBase icon={it2?.icon_name!} size={16} color="currentColor" />
                    <span>{it2?.name}{isCheckedService(it2?.id!) && ":"}</span>
                  </div>
                }
                checked={isCheckedService(it2?.id!)}
                onChange={() => {
                  console.log(it2.id)
                  handleToggleCheckbox(it2.id!)
                }}
                className="w-[220px] flex-none"
                primary
                disabled={!isUpdate}
              />
              {
                isCheckedService(it2?.id!) && <InputEditingCustom
                  label={<DropdownSelectUnitService
                    placeholder={t('unit')}
                    disabled={!isUpdate}
                    className="w-[130px] flex-none"
                    onSelect={(value) => {
                      handleChangeValue(value.id, 'unit_id', it2)
                      handleChangeValue(value.name, 'unit_name', it2)
                    }}
                    value={renderValue('unit_name', it2.id)}
                  />}
                  isDisable={!isUpdate}
                  className="w-[96px]"
                  value={renderValue('fee', it2.id)}
                  onChange={(value) => handleChangeValue(value, 'fee', it2)}
                />}
            </div>
          ))}

        </div>
      </div>}
      {(dataFetching?.data?.length === 0 && !dataFetching.isFetching) &&
        <div className='w-full h-[150px] flex items-center justify-center text-lmd text-gray-500'>
          {t('no_data_ulitities')}
        </div>}
      {dataFetching.isFetching &&
        <div className='w-full h-[150px] flex items-center justify-center text-lmd text-gray-500'>
          <Loading />
        </div>}
    </CollapseExtend>
  </div>
})
//8 6 2
const ItemServiceProject = observer(({ item, isUpdate, handleChangeValue, renderValue }:
  { item: ServiceSurveyResultModel, isUpdate?: boolean, handleChangeValue, renderValue }) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return (
    <div className="flex flex-col h-[110px] min-w-[255px] bg-blue-25 text-lmd text-gray-700 px-3 py-2.5">
      <div className="flex items-center gap-1 text-blue-600 pb-0.5">
        <IconBase icon={item?.icon_name!} size={20} color="currentColor" />
        <span className="text-llg font-medium">{item?.name}</span>
      </div>
      <div className="flex items-center py-1 gap-1">
        <span className="text-md text-gray-500">{t('number_of_seats')}:</span>
        <input
          value={renderValue('quantity', item.id)}
          placeholder="0"
          className="w-[30px] h-5 flex-none text-end bg-blue-25 outline-none focus:border-b focus:border-blue-600"
          onChange={(e) => {
            isUpdate && handleChangeValue(e.target.value, 'quantity', item)
          }}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-lmd text-gray-500">{t('service_fee')}:</span>
        <div className="w-full flex items-center gap-2">
          <input
            value={renderValue('fee', item.id)}
            placeholder="0"
            className="w-[80px] h-5 flex-none text-end bg-blue-25 outline-none focus:border-b focus:border-blue-600"
            onChange={(e) => { isUpdate && handleChangeValue(e.target.value, 'fee', item) }}
          />
          <DropdownSelectUnitService
            placeholder={t('unit')}
            disabled={!isUpdate}
            primary
            onSelect={(value) => {
              handleChangeValue(value.id, 'unit_id', item)
              handleChangeValue(value.name, 'unit_name', item)
            }}
            value={renderValue('unit_name', item.id)}
          />
        </div>
      </div>
    </div>
  )
})
