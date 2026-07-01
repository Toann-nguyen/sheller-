import { uuidToColor } from "core-common";
import { IApproverMiningApprosal, IUser } from "core-model";
import { useCreateMiningApprosalContext } from "core-modules";
import { APPROVAL_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectApprovals } from "src/modules/accountant/containers/advance-refund-money/dropdown-select-approvals";
import { v4 } from "uuid";
import { IconBase, Toast } from "web-components";


export const TabApproverSurvey = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const { data } = useCreateMiningApprosalContext()

  // useMemo(() => {
  //   if (data) {
  //     const newApprover = new IApproverMiningApprosal()
  //     let result = new ListStaffProvider();
  //     result.refreshData()
  //     console.log("Data_App", result.data)
  //     if (result.data?.length > 0) {
  //       let user: IUser = result.data[0]
  //       newApprover.id = user.id;
  //       newApprover.fullname = user.fullname;
  //       newApprover.phone_number = user.phone_number;
  //       newApprover.position = user.department;
  //       newApprover.approval_status = APPROVAL_STATUS.NOT_APPROVED;
  //       if (data?.approvals?.some(item => item.id === newApprover.id)) return;
  //       data.approvals = [...data?.approvals || [], newApprover]
  //     }
  //   }
  // }, [data.project_id])

  const onSelectApprover = (value: IUser) => {
    const newApprover = new IApproverMiningApprosal()
    newApprover.id = value.id;
    newApprover.fullname = value.fullname;
    newApprover.phone_number = value.phone_number;
    newApprover.position = value.position;
    newApprover.approval_status = APPROVAL_STATUS.NOT_APPROVED;

    data.approvals = [...data?.approvals || [], newApprover]
  }

  const onDeleteApprover = (id: number) => {
    if (data.approvals && data.approvals?.length > 1) {
      data.approvals = data.approvals.filter(item => item.id !== id)
    } else {
      Toast(t('you_must_have_at_least_1_approver'), "info")
    }
  }

  console.log("Data_App", data.approvals)
  return <div className="flex flex-col gap-2 text-lmd text-gray-700 px-4 py-3">
    {data?.approvals && data?.approvals?.map((item, index) => (
      <div key={index} className="w-[360px] h-[56px] rounded-sm border border-gray-100 flex items-center justify-between gap-2 px-2">
        <div className="flex items-center gap-2">
          <div
            style={{ background: uuidToColor(v4()) }}
            className="h-10 w-10 flex-none flex items-center justify-center text-[28px] leading-[36px] font-medium text-white rounded-full"
          >{item?.fullname?.charAt(0)?.toUpperCase()}</div>
          <div className="flex flex-col gap-1">
            <span className="font-medium">{item?.fullname}</span>
            <span>{item?.position || t('no_have')}</span>
          </div>
        </div>
        <button
          onClick={() => onDeleteApprover(Number(item.id))}
          className="w-7 h-7 flex-none flex items-center justify-center text-gray-500 hover:text-red-300 hover:bg-gray-100 rounded-full">
          <IconBase size={16} icon="delete-outline" color="currentColor" />
        </button>
      </div>
    ))}

    {data?.approvals && data?.approvals?.length < 5 && <div className="w-[360px] flex-none">
      <DropdownSelectApprovals
        placeholder={t('enter_name_approver')}
        value={data?.approvals?.[0]?.id}
        onSelect={(item) => onSelectApprover(item)}
        data={data}
        exclude_ids={data?.approvals?.map(el => el.id!)}
      />
    </div>}
  </div>
})
