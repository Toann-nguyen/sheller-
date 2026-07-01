import { ProjectSurveyResultModel, ServiceSurveyResultModel } from 'core-model';
import { KEY_PERSONAL_SERVICE, RealEstateAPI } from 'core-server';
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { useMemo, useState } from 'react';
import { useTranslation } from "react-i18next";
import { LabelProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/label-project-survey-detail";
import { CheckBox, CollapseExtend, IconBase, Loading } from "web-components";

interface IProps {
  data?: ProjectSurveyResultModel
  isUpdate?: boolean
  checkShowContent: (key: string) => boolean
}

class DataFetchingModel {
  @observable data: ServiceSurveyResultModel[] = [];
  @observable isFetching: boolean = false;

  constructor() {
    makeObservable(this);
  }
}

export const FeaturesProjectContainer = observer(({ data, isUpdate, checkShowContent }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [dataFetching, setDataFetching] = useState<DataFetchingModel>(new DataFetchingModel());


  useMemo(async () => {
    let params = {

    }
    dataFetching.isFetching = true;
    await RealEstateAPI.getPropProjectUtilities(params).then(rs => {
      if (rs.Status) {
        dataFetching.data = rs?.Data?.data
      }
    }).finally(() => {
      dataFetching.isFetching = false;
    })
  }, [])

  return (
    <div className="flex flex-col gap-2 px-1.5 text-lmd text-gray-700">
      <div className="w-full flex px-1.5">
        <LabelProjectSurveyDetail label={`1.3. ${t("feature")}`} labelKey={KEY_PERSONAL_SERVICE.FEATURE} />
      </div>
      <CollapseExtend isOpen={checkShowContent(KEY_PERSONAL_SERVICE.FEATURE)}>
        {(dataFetching?.data?.length > 0 && !dataFetching.isFetching) &&
          <div className="grid grid-cols-4 gap-x-2">
            {dataFetching?.data?.map(item => (
              <ItemFeatures
                data={data}
                item={item}
                isUpdate={isUpdate}
              />
            ))}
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
  );
})

interface IProps2 {
  data?: ProjectSurveyResultModel
  isUpdate?: boolean
  item: ServiceSurveyResultModel;
}

const ItemFeatures = observer(({ item, isUpdate, data }: IProps2) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const isChecked = (value: ServiceSurveyResultModel) => {
    if (!data?.utilities) return false
    return data?.utilities?.some((it: ServiceSurveyResultModel) => it.id === value.id)
  }

  const handleCheck = (value: ServiceSurveyResultModel) => {
    if (isChecked(value)) {
      data!.utilities = data?.utilities?.filter(it => it.id !== value.id)
    } else {
      data!.utilities = [...data?.utilities || [], { id: value.id, name: value.name, icon_name: value.icon_name }]
    }
  }

  return (
    <div key={item?.id} className="flex items-center">
      {isUpdate && (
        <button
          className={'h-7 w-7 flex-none flex flex-row text-md items-center justify-center space-x-1 rounded-full hover:bg-gray-100 hover:text-blue-400'}
        >
          <IconBase
            icon='star-outline'
            size={16}
            color={"currentColor"}
          />
        </button>
      )}
      <CheckBox
        size="md"
        label={
          <div className="flex items-center gap-2 text-gray-700">
            <IconBase icon={item?.icon_name!} size={16} color="currentColor" />
            <span>{item?.name}</span>
          </div>
        }
        checked={isChecked(item)}
        onChange={() => handleCheck(item)}
        disabled={!isUpdate}
        primary
      />
    </div>
  );
}
)
