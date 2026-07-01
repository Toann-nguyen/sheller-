import { ProjectRealEstateModel } from "core-model";
import { useCreateProjectRealEstateContext, useManagementProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

export const FooterCreateProjectRealEstate = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { data, onValidate, onCreate, onClear, setData } = useCreateProjectRealEstateContext()
  const { isCreateOrUpdate, setCreateOrUpdate, isCreateOrUpdateDetail, setCreateOrUpdateDetail, setItemUpdate, onRefresh } = useManagementProjectRealEstateContext()

  const handleCreateProject = async () => {
    try {
      let isValid = await onValidate();
      if (isValid) {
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
      }

    } catch (error) {
      console.log(error)
    }
  }
  const onClose = () => {
    onClear()
    setCreateOrUpdate(false)
    // onRefresh()
  }

  const handeOpenFormCreateDetail = async () => {
    try {
      let isValid = await onValidate();
      if (isValid) {
        showLoading()
        const rs = await onCreate();
        if (rs.status) {
          const newData = new ProjectRealEstateModel()
          Object.assign(data, {...newData, ...rs?.data?.data})
          setCreateOrUpdateDetail(true)
        } else {
          Toast(rs.message || "", "error")
        }
        hideLoading()
      }

    } catch (error) {
      console.log(error)
    }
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
      label={t("add_new_and_project_details") || ""}
      size='xs'
      onClick={() => handeOpenFormCreateDetail()}
      template={"ActionBlueOutline"}
      iconLeft='arrowright'
      className="rounded-sm h-[30px]"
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
