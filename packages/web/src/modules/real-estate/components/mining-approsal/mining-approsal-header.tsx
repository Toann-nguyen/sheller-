import { CreateMiningApprosalProvider, useManagementMiningApprosalContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { CreateMiningApprosalContainer } from "src/modules/real-estate/containers/mining-approsal/create-mining-approsal/create-mining-approsal-container";
import { ButtonBase, CollapseExtend } from "web-components";

export const MiningApprosalHeader = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { filter, tabActive, isCreateOrUpdate, setCreateOrUpdate } = useManagementMiningApprosalContext();

  const divRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex flex-col w-full">
      {!isCreateOrUpdate && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b border-gray-100">
        <span className="text-lg font-medium">{t("mining_approsal")}</span>
        <div className="flex flex-row space-x-2 items-center">
          <ButtonBase
            label={t("add_propose")!}
            template="ActionBlueOutline"
            iconLeft="add-outline"
            size="xs"
            className="rounded-sm"
            onClick={() => setCreateOrUpdate(true)}
          />
        </div>
      </div>}
      <CollapseExtend isOpen={!!isCreateOrUpdate}>
        <CreateMiningApprosalProvider>
          <CreateMiningApprosalContainer />
        </CreateMiningApprosalProvider>
      </CollapseExtend>
    </div>
  );
})
