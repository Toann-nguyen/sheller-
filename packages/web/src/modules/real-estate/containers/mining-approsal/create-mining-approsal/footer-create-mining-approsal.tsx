import { useCreateMiningApprosalContext, useManagementMiningApprosalContext } from "core-modules";
import { STEP_CREATE_MINING } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

export const FooterCreateMiningApprosal = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { data, onValidate, onCreate, onClear, stepCreate, setStepCreate } = useCreateMiningApprosalContext()
  const { isCreateOrUpdate, setCreateOrUpdate, setItemUpdate, onRefresh } = useManagementMiningApprosalContext()

  const handleCreateProject = async () => {
    if (stepCreate === STEP_CREATE_MINING.MAKE_BILL) {
      setStepCreate(stepCreate + 1)
    }
    if (stepCreate === STEP_CREATE_MINING.APPROVAL) {
      try {
        showLoading()
        const rs = await onCreate();
        if (rs.status) {
          Toast(rs.message || "", "success")
          onRefresh();
          setStepCreate(stepCreate + 1)
        } else {
          Toast(rs.message || "", "error")
        }
        hideLoading()

      } catch (error) {
        console.log(error)
      }
    }
    if (stepCreate === STEP_CREATE_MINING.COMPLETE) {
      onClose()
    }
  }

  const handlePrev = async () => {
    if (stepCreate == STEP_CREATE_MINING.MAKE_BILL) {
      onClose()
    }
    if (stepCreate === STEP_CREATE_MINING.APPROVAL) {
      setStepCreate(stepCreate - 1)
    }
    if (stepCreate === STEP_CREATE_MINING.COMPLETE) {
      onClose()
    }
  }

  const onClose = () => {
    onClear()
    setCreateOrUpdate(false)
    onRefresh()
  }


  return <div className="h-[52px] w-full px-3 flex items-center justify-end gap-2 bg-white border-y border-gray-100">
    {!(stepCreate === STEP_CREATE_MINING.COMPLETE) &&
      <ButtonBase
        label={stepCreate === STEP_CREATE_MINING.MAKE_BILL ? t('close')! : t('before')!}
        size='xs'
        onClick={() => handlePrev()}
        template='ActionBase'
        className="rounded-sm"
      />
    }
    <ButtonBase
      label={stepCreate === STEP_CREATE_MINING.COMPLETE ? t("close")! : t("continue")!}
      size='xs'
      onClick={() => { handleCreateProject() }}
      template={"ActionBlue"}
      iconLeft={stepCreate === STEP_CREATE_MINING.COMPLETE ? "close-outline" : "arrowright"}
      className="rounded-sm"
    />
  </div>
})
