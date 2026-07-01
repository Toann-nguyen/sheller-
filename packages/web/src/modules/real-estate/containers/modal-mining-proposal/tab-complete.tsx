import { useCreateMiningApprosalContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


export const TabCompleteCreateMining = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const { data } = useCreateMiningApprosalContext()

  return <div className="h-[438px] w-full flex flex-col gap-2 items-center justify-center text-lmd text-gray-700">
    <IconBase icon="verified-outline" size={55} color={Colors.green[600]} />
    <span>{t('mining_proposal_completed_please_wait_for_approval')}</span>
  </div>
})
