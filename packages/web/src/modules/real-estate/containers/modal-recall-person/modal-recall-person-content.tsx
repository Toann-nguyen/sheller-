import { getColorFromId } from "core-common";
import { ProjectRealEstateModelDetail } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
import { DataLocal } from "./modal-recall-person";

interface IProps {
  item: ProjectRealEstateModelDetail;
  dataLocal: DataLocal;
}

export const ModalRecallPersonContent = observer(({ item, dataLocal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  
  return (
    <div className="flex flex-col w-full h-full ">
      <div className="text-lmd text-gray-700 h-[216px] flex flex-col overflow-y-auto">
        {item.project_managers && item.project_managers.length > 0 &&
          item.project_managers.map((item, index) => (
            <div
              key={index}
              className="w-full min-h-[72px] px-4 flex items-center justify-between border-b border-gray-100 text-lmd text-gray-700">
              <div className="flex items-center gap-2">
                <div style={{ backgroundColor: getColorFromId(item.id || 1) }} className="h-10 w-10 flex-none flex items-center justify-center rounded-full text-[24px] leading-[32px] font-medium text-white">
                  {item?.fullname?.slice(0, 1) ?? "G"}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{item?.fullname}</span>
                  <div className="flex gap-10 text-lmd text-gray-500">
                    <div className="flex gap-1">
                      <IconBase icon="call-outline" size={16} color="currentColor" />
                      <span>{item?.phone_number}</span>
                    </div>
                    <div className="flex gap-1">
                      <IconBase icon="vali-outline" size={16} color="currentColor" />
                      <div className="flex flex-row space-x-1">
                        {
                          item?.roles?.map((role, index) => {
                            return (
                              <span key={index} className="text-lmd text-gray-500">{role.name}</span>
                            )
                          })
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CheckBox
                primary
                checked={!!dataLocal.ids.find((el) => el == item?.id)}
                onChange={() => {
                  if (!dataLocal.ids.find((el) => el == item?.id)) {
                      dataLocal.ids.push(item?.id!)
                  } else {
                    dataLocal.removeId(item?.id!)
                  }
                }}
                size="md"
              />
            </div>
          ))}

        {
           item.project_managers?.length === 0 &&
          <div className="flex flex-col w-full h-full  items-center justify-center">
            <span>{t('no_information')}</span>
          </div>
        }

        {/* {
          isFetching &&
          <div className="flex flex-col w-full h-full items-center justify-center">
            <Spin />
          </div>
        } */}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-none">
        <span className="font-medium">{t('reason_for_recall')}</span>
        <textarea
          rows={5}
          value={dataLocal.note}
          onChange={(e) => dataLocal.note =(e.target.value)}
          placeholder={t('enter_reason_for_recall')!}
          className="border border-gray-100 outline-none w-full flex-none px-3 py-2.5 rounded-sm"
        />
      </div>
    </div>
  )

})
