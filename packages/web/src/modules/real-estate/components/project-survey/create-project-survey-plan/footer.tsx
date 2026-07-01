import { useCreateProjectSurveyContext, useManagementProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

export const FooterCreateProjectSurveyPlan = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { data, onValidate, onCreate, onClear } = useCreateProjectSurveyContext()
  const { isCreateOrUpdate, setCreateOrUpdate, setItemUpdate, onRefresh } = useManagementProjectSurveyContext()

  const handleCreateProject = async () => {
    try {
      showLoading()
      const rs = await onCreate();
      if (rs.status) {
        Toast(rs.message || "", "success")
        onRefresh();
        onClose()
      } else {
        Toast(rs.message || "", "error")
      }
      hideLoading()

    } catch (error) {
      console.log(error)
    }
  }
  const onClose = () => {
    onClear()
    setCreateOrUpdate(false)
    // onRefresh()
  }

  return <div className="h-[52px] w-full px-3 flex items-center justify-end gap-2 bg-white border-y border-gray-100">
    <ButtonBase
      label={t('cancel') || ''}
      size='xs'
      onClick={() => onClose()}
      template='ActionBase'
      className="rounded-sm"
    />
    <ButtonBase
      label={t("add_new") || ""}
      size='xs'
      onClick={() => { handleCreateProject() }}
      template={"ActionBlue"}
      iconLeft='add-outline'
      className="rounded-sm"
    />
  </div>
})
