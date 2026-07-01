import { useCreateMiningApprosalContext } from "core-modules"
import { useTranslation } from "react-i18next"
import { StepTrackbarCreateMiningApprosal } from "src/modules/real-estate/containers/mining-approsal/create-mining-approsal/step-trackbar-create-mining-approsal"

export const HeaderCreateMiningApprosal = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { stepCreate } = useCreateMiningApprosalContext()
  return <div className="h-12 flex items-center justify-between px-3 text-llg font-medium text-gray-900 border-b border-gray-100">
    <span>{t('mining_approsal')}</span>
    <StepTrackbarCreateMiningApprosal step={stepCreate} />
  </div>
}
