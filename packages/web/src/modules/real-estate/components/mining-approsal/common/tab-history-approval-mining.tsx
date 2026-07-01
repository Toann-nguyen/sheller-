import { Spin } from "antd";
import { MiningApprosalModel } from "core-model";
import { APPROVAL_STATUS, PROPS_MINING_POLICY_TYPE, RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AvatarText } from "web-components";

interface IProps {
  id?: number
}

export const TabHistoryApprovalMining = observer(({ id }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [historyExploid, setHistoryExploid] = useState<MiningApprosalModel[]>([])
  const [isFetching, setIsFetching] = useState(false)

  useEffect(() => {
    const fetchingData = async (id) => {
      try {
        if (!id) {
          return
        }
        setIsFetching(true)
        let res = await RealEstateAPI.getListMiningApprosal({
          project_id: id
        })
        if (res.Status) {
          setHistoryExploid(res.Data.data)
        }
        setIsFetching(false)
      } catch (error) {
        console.log(error)
        setIsFetching(false)
      }
    }
    fetchingData(id)
  }, [id])

  return <div className="flex flex-col w-full h-full text-lmd text-gray-700">
    <div className="flex-none w-full h-9 font-medium flex items-center bg-gray-50">
      <div className="flex w-[40px] px-3">{t('serial_short')}</div>
      <div className="flex w-[180px] px-3">{t('mining_code')}</div>
      <div className="flex w-[180px] px-3">{t('person_and_date')}</div>
      <div className="flex flex-1 px-3 ">{t('policy')}</div>
      <div className="flex flex-[3] px-3 ">{t('approver')}</div>
      <div className="flex flex-1 px-3 ">{t('status')}</div>
    </div>
    {!isFetching && historyExploid.length > 0 && historyExploid.map((item, index) => (
      <div className="w-full min-h-9 py-1 flex items-center border-b border-gray-100">
        <div className="flex w-[40px] px-3">{t('serial_short')}</div>
        <div className="flex w-[180px] px-3 line-clamp-1">{item.code}</div>
        <div className="flex w-[180px] px-3  flex-col">
          <span>{item.created_by_name}</span>
          <span>{moment(item.created_at).format("DD/MM/YYYY")}</span>
        </div>
        <div className="flex flex-1 px-3 ">
          {
            item.policy_type == PROPS_MINING_POLICY_TYPE.OFFICIAL_DEPOSIT
              ?
              t('official_deposit')
              :
              t('register_to_wait')
          }
        </div>
        <div className="flex flex-[3] px-3 ">
        <div className="flex gap-3 items-center">
            {item.approvals?.map((el, index) => (
              <AvatarText
                id={el.id!}
                size='sm'
                isApprove={el.approval_status == APPROVAL_STATUS.APPROVED ? true : false}
                name={el.fullname ? el.fullname : ""}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-1 px-3 ">{t('status')}</div>
      </div>
    ))}
    {!isFetching && historyExploid.length == 0 &&
      <div className="w-full flex items-center justify-center h-full">
        {t('no_mining_history_yet')}
      </div>
    }
    {isFetching &&
      <div className="w-full h-full flex items-center justify-center">
        <Spin />
      </div>
    }
  </div>
})
