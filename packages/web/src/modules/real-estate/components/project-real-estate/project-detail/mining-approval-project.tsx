import { StatusSortBill } from "core-assets";
import { WrappingDataMiningApprosalModel } from "core-model";
import { ApprovalAssetsConctext, ApprovalAssetsProvider } from "core-modules";
import { PROPS_MINING_APPROSAL_STATUS, RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";
import { ItemApproveProject } from "./tabs/approve-project/item-approve-project";

interface IProps {
  project_id?: number
}

export const MiningApprovalProjectComponent = observer(({ project_id }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"auction-outline"}
      label={'mining_approval'}
    />
    <ListApproval project_id={project_id} />
  </div>
})


const ListApproval = observer(({project_id}) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [dataApproval, setDataApproval] = useState([]);

  useEffect(() => {
    const fetchedData = async (id) => {
      if (!id) {
        return
      }
      try {
        let param = {
          project_id: id,
          page_size: 1000,
          sort: '-' + StatusSortBill.created_at,
          status: [PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL, PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED, PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED]
        }
        const res = await RealEstateAPI.getListMiningApprosal(param)
        if (res.Status) {
          setDataApproval(res?.Data?.data)
        }
      } catch (error) {
        console.log(error)
      }

    }

    fetchedData(project_id);
  }, [project_id])

  const dataMapping = useMemo(() => {
    let mappingData: WrappingDataMiningApprosalModel[] = []
    if (dataApproval && dataApproval?.length > 0) {
      dataApproval.forEach((el: any) => {
        let theSameDay = moment(el.created_at!).format('YYYY-MM-DD')
        if (mappingData.length == 0) {
          mappingData.push({
            date: theSameDay,
            list: [el]
          })
        } else {
          mappingData.forEach(dataMap => {
            if (dataMap.date == theSameDay) {
              dataMap.list?.push(el)
            } else {
              mappingData.push({
                date: theSameDay,
                list: [el]
              })
            }
          })
        }
      })
    }
    return mappingData
  }, [dataApproval])

  return <div className="w-full text-lmd text-gray-700 border-b border-gray-100">
    <ApprovalAssetsProvider data={dataMapping || []}>
      <BaseListLocal<any, any>
        renderItem={(item, index) => <ItemApproveProject item={item} key={index} />}
        context={ApprovalAssetsConctext}
        label={t("mining_proposal") || ""}
      />
    </ApprovalAssetsProvider>
  </div>
})
