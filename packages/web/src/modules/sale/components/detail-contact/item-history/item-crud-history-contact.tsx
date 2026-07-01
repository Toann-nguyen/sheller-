import { formatDateString, getColorFromId } from "core-common";
import { CARE_TYPE_NAME_LIST, ICare } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  item?: ICare;
}

export const ItemCrudHistoryContact = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
  const [isPlay, setPlay] = useState(false);
  const renderIcon = () => {
    switch (item?.purpose) {
      case CARE_TYPE_NAME_LIST.ADD:
        return <div className="w-6 h-6 flex-none rounded-full bg-green-500 text-white flex items-center justify-center">
          <IconBase icon="infor-outline" size={16} color="currentColor" />
        </div>
      case CARE_TYPE_NAME_LIST.UPDATE:
        return <div className="w-6 h-6 flex-none rounded-full bg-orange-400 text-white flex items-center justify-center">
          <IconBase icon="lastupdate-outline" size={16} color="currentColor" />
        </div>
      case CARE_TYPE_NAME_LIST.DELETE:
        return <div className="w-6 h-6 flex-none rounded-full bg-red-300 text-white flex items-center justify-center">
          <IconBase icon="delete-outline" size={16} color="currentColor" />
        </div>
      default:
        return <div className="w-6 h-6 flex-none rounded-full bg-blue-600 text-white flex items-center justify-center">
          <IconBase icon="lastupdate-outline" size={16} color="currentColor" />
        </div>
    }
  }

  const renderPurpose = () => {
    switch (item?.purpose) {
      case CARE_TYPE_NAME_LIST.UPDATE:
        return (t('update'))
      case CARE_TYPE_NAME_LIST.ADD:
        return (t('add'))
      case CARE_TYPE_NAME_LIST.DELETE:
        return (t('delete'))
      default:
        return (t('no_information'))
    }
  }

  const renderTitle = () => {
    switch (item?.purpose) {
      case CARE_TYPE_NAME_LIST.UPDATE:
        return (t('updated_contact_information'))
      case CARE_TYPE_NAME_LIST.ADD:
        return (t('added_contact_information'))
      case CARE_TYPE_NAME_LIST.DELETE:
        return (t('deleted_contact_information'))
      default:
        return (t('no_information'))
    }
  }


  const convertToSnakeCase = (str: string): string => {
    return str.toLowerCase().replace(/\s+/g, '_');
  };

  return (
    <>
      <div className="w-full">
        <div className="flex flex-row gap-3 text-gray-700">
          <div className="flex flex-col items-center">
            {renderIcon()}
            {/* <IconBase icon="call" size={16} color="currentColor" /> */}
            <div className="h-full border-r border-gray-200"></div>
          </div>
          <div className="w-full pb-4">
            <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
              <div className="flex items-start gap-2 justify-between">
                <div className="flex gap-2">
                  <div style={{ backgroundColor: getColorFromId(item?.created_by_id!) }}
                    className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                    <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-llg text-gray-900">
                      <span className="font-medium">{item?.created_by_name}</span>
                      {" "}
                      <span className="font-normal">{renderTitle()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-lxs text-gray-500">
                      <div className="flex items-center gap-1">
                        <IconBase icon="clock-outline" size={16} color="currentColor" />
                        <div>{formatDateString(item?.created_at)}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <IconBase icon="vali-outline" size={13} color="currentColor" />
                        <div>{t('sales_staff')}</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
              <div className="flex flex-col gap-1 text-md">
                <div className="">
                  <span className="font-medium">{t('purpose')}: </span>
                  {" "}
                  <span>{renderPurpose()}</span>
                </div>
                <div className="line-clamp-2">
                  <span className="font-medium">{t('content')}: </span>
                  {" "}
                  <span>{item?.care_data?.content_in_info ? t(convertToSnakeCase(item?.care_data?.content_in_info)) : t('no_information')}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
})
