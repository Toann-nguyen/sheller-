import { useCreateMiningApprosalContext } from "core-modules"
import { STEP_CREATE_MINING } from "core-server"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import moment from "moment"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { DropdownSelectProject } from "src/based/containers/dropdown-select-project"
import { TabCompleteCreateMining } from "src/modules/real-estate/containers/modal-mining-proposal/tab-complete"
import { TabsMiningProposalContent } from "src/modules/real-estate/containers/modal-mining-proposal/tabs-mining-proposal-content"
import { IconBase } from "web-components"

export const CreateMiningApprosalContent = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const [isOpenDropdownSelectProject, setDropdownSelectProject] = useState(false);
  const { sessionStore } = useCoreStores()
  const { data, stepCreate } = useCreateMiningApprosalContext()

  return <div className="w-full h-full flex flex-col text-lmd overflow-y-auto">
    <div className="h-[134px] flex flex-none">
      <div className="w-full p-3 text-lmd text-gray-700">
        <DropdownSelectProject
          placeholder={t("enter_name_project")}
          value={data.project_detail}
          onSelect={value => {
            data.project_detail = value;
            data.project_id = value?.id;
          }}
          isDisabled={stepCreate !== STEP_CREATE_MINING.MAKE_BILL}
        />
      </div>
      <div className="w-[270px] px-3 py-4 flex-none flex flex-col gap-1 text-gray-700">
        <span className="text-llg text-gray-900 font-medium">
          {t('propose')}
        </span>
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={"currentColor"} />
          <span className="line-clamp-1">{t("propose")}: {sessionStore?.profile?.fullname}</span>
        </div>
        <div className="flex gap-1">
          <IconBase icon="detail-3" size={16} color={"currentColor"} />
          <span className="line-clamp-1">{t("day")}: {moment().format("DD/MM/YYYY")}</span>
        </div>
      </div>
    </div>
    <div className="w-full h-[450px]">
      {(stepCreate === STEP_CREATE_MINING.MAKE_BILL || stepCreate === STEP_CREATE_MINING.APPROVAL) &&
        <TabsMiningProposalContent data={data} />
      }
      {stepCreate === STEP_CREATE_MINING.COMPLETE && <TabCompleteCreateMining />}
    </div>
  </div>
})
