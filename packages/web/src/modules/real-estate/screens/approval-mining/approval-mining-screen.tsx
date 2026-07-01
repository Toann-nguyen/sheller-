import { StatusSortBill } from "core-assets";
import { MiningApprosalModel } from "core-model";
import { ApprovalMiningContext, ApprovalMiningFilterType, ApprovalMiningProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ApprovalMiningItemList } from "src/modules/real-estate/components/props-approval-mining/approval-mining-item-list";
import { ApprovalMiningHeader } from "src/modules/real-estate/components/props-approval-mining/header";
import { FilterDefaultApprovalMiningContainer } from "src/modules/real-estate/containers/approval-mining/filter-default-approval-mining";

interface IProps {
}

export const ApprovalMiningScreen = () => {
  return <ApprovalMiningProvider>
    <ListApprovalMiningContainer />
  </ApprovalMiningProvider>
}

const ListApprovalMiningContainer = observer(({ }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const dataSort = [
    {
      key: '-' + StatusSortBill.created_at,
      label: t('propose_new_to_old') || ''
    },
    {
      key: '+' + StatusSortBill.created_at,
      label: t('propose_old_to_new') || ''
    },
  ];

  return (
    <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
      <div className="w-full h-full">
        <BaseList2<MiningApprosalModel, ApprovalMiningFilterType>
          filter={<div></div>}
          filterDefault={<FilterDefaultApprovalMiningContainer />}
          header={<ApprovalMiningHeader />}
          renderItem={(item, index) => <ApprovalMiningItemList item={item} />}
          context={ApprovalMiningContext}
          label={t('approval_mining').toLocaleLowerCase()}
          dataSort={dataSort}
        />
      </div>
    </div>
  );
})
