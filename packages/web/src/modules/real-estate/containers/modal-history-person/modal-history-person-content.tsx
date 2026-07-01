import { Spin } from "antd";
import { getColorFromId } from "core-common";
import { ProjectRealEstateModelDetail, ProjectUserCareActio, ProjectUserCareHistoryModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  item: ProjectRealEstateModelDetail
}

interface DataWrapping {
  date: string
  itemBlong: ProjectUserCareHistoryModel[]
}

export const ModalHistoryPersonContent = observer(({ item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isFetching, setIsFetching] = useState(false);
  const [dataHistory, setDataHistory] = useState<ProjectUserCareHistoryModel[]>([])

  useEffect(() => {
    const fetchingData = async (item) => {
      try {
        if (!item.id) {
          setIsFetching(false)
          return
        }
        let param = {
        }
        setIsFetching(true)
        let resApi = await RealEstateAPI.getPropProjectCareUsers(item.id!, param)
        if (resApi.Status) {
          setDataHistory(resApi.Data.data)
        }
        setIsFetching(false)
      } catch (error) {
        setIsFetching(false)
        console.log(error)
      }
    }

    fetchingData(item)

  }, [item])

  const historyWrappignByData = useMemo(() => {
    let dataWapping: DataWrapping[] = []
    if (dataHistory && dataHistory.length > 0) {
      dataHistory.forEach(item => {
        let dateConvet = moment(item.date).format("DD-MM-YYYY")
        let index = dataWapping.findIndex(item => item.date === dateConvet)
        if (index === -1) {
          dataWapping.push({
            date: dateConvet,
            itemBlong: [item]
          })
        } else {
          dataWapping[index].itemBlong.push(item)
        }
      })
    }
    return dataWapping

  }, [dataHistory])





  return <div className="text-lmd text-gray-700 h-full overflow-y-auto p-4">
    {!isFetching && historyWrappignByData.map((item, idnex) => (
      <div className="flex flex-col " key={idnex}>
        <div className="flex flex-row items-center gap-2 -translate-x-2">
          <IconBase icon="dot" size={18} color="" />
          <span className="font-medium">{moment(item.date).format("DD/MM/YYYY")}</span>
        </div>
        <div className="border-l border-gray-100 p-2">
          <div className="flex flex-col gap-3">
            {item.itemBlong.map((item, index) => (
              <div key={index} className="w-full p-3 flex items-center justify-between border border-gray-100 text-lmd text-gray-700">
                <div className="flex items-center gap-2">
                  <div style={{ backgroundColor: getColorFromId(item.id) }} className="h-10 w-10 flex-none flex items-center justify-center rounded-full text-[24px] leading-[32px] font-medium text-white">
                    {item.user.fullname?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-row  items-center gap-1 ">
                      <span className="font-medium text-blue-600">{item.user.fullname}</span>
                      {
                        item.type == ProjectUserCareActio.asign
                          ?
                          <span>{t("is_assigned")}</span>
                          :
                          <span>{t("is_recalled")}</span>
                      }
                    </div>
                    <div className="flex gap-10 text-lmd text-gray-500">
                      <div className="flex gap-1">
                        <IconBase icon="clock-outline" size={16} color="currentColor" />
                        <span>{moment(item.date).format("HH:mm")}</span>
                      </div>
                      {item.user.roles && item.user.roles.length > 0 && <div className="flex gap-1">
                        <IconBase icon="vali-outline" size={16} color="currentColor" />
                        {
                          item.user.roles?.map((item, index) => (
                            <span key={index} className="pl-2">{item.name}</span>
                          ))
                        }
                      </div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
    {
      !isFetching && historyWrappignByData?.length === 0 &&
      <div className="flex flex-col w-full h-full  items-center justify-center">
        <span>{t('no_information')}</span>
      </div>
    }
    {
      isFetching &&
      <div className="flex flex-col w-full h-full items-center justify-center">
        <Spin />
      </div>
    }
  </div>
})
