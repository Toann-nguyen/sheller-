import { StatusSortBill } from "core-assets";
import { MiningApprosalModel } from "core-model";
import { MiningApprosalContext, MiningApprosalFilterType, MiningApprosalProvider } from "core-modules";
import { PROPS_MINING_APPROSAL_STATUS } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { MiningApprosalItemList } from "src/modules/real-estate/components/mining-approsal/mining-approsal-item-list";
import { FilterDefaultMiningApprosalContainer } from "src/modules/real-estate/containers/mining-approsal/filter-default-mining-approsal-container";

interface IProps {
  tab?: PROPS_MINING_APPROSAL_STATUS;
}
export const ListMiningApprosalContainer = observer(({ tab }: IProps) => {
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
        <MiningApprosalProvider tab={tab}>
          <BaseList2<MiningApprosalModel, MiningApprosalFilterType>
            filter={<div></div>}
            filterDefault={<FilterDefaultMiningApprosalContainer />}
            header={null}
            renderItem={(item, index) => <MiningApprosalItemList item={item} />}
            context={MiningApprosalContext}
            label={t('mining_approsal').toLocaleLowerCase()}
            dataSort={dataSort}
          />
        </MiningApprosalProvider>
      </div>
    </div>
  );
})
