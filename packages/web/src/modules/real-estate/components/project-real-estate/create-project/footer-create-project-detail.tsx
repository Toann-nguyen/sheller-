import { useCreateProjectRealEstateContext, useManagementProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

interface IProps {
  step: number;
  setStep: (value: number) => void;
}

export const FooterCreateProjectDetail = observer(({ step, setStep }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" })

  const { onRefresh, isCreateOrUpdate, setCreateOrUpdate, setCreateOrUpdateDetail, setItemUpdate } = useManagementProjectRealEstateContext()
  const { onClear, onUpdate } = useCreateProjectRealEstateContext()
  const handleStep = (step) => {
    if (step === 3) {
      onClose()
    } else if (step === 2) {
      handleUpdateProjectDetail()
    } else {
      setStep(step + 1)
    }
  }

  const handleUpdateProjectDetail = async () => {
    try {
      showLoading()
      const rs = await onUpdate();
      if (rs.status) {
        Toast(rs.message || "", "success")
        setStep(step + 1);
      } else {
        Toast(rs.message || "", "error")
      }
      hideLoading()

    } catch (error) {
      console.log(error)
    }
  }

  const isLastStep = () => {
    if (step === 3) return true;
    return false;
  }

  const onClose = () => {
    onClear();
    onRefresh();
    setCreateOrUpdate(false);
    setCreateOrUpdateDetail(false)
  }

  return <div className="h-[52px] w-full px-3 flex items-center justify-end gap-2 bg-white border-y border-gray-100">
    {!isLastStep() &&
      <ButtonBase
        label={t('cancel') || ''}
        size='xs'
        onClick={() => onClose()}
        template='ActionBase'
        className="rounded-sm"
      />
    }
    <ButtonBase
      label={isLastStep() ? t("close")! : t("continue")!}
      size='xs'
      onClick={() => handleStep(step)}
      template={"ActionBlue"}
      iconLeft={isLastStep() ? 'close-outline' : 'arrowright'}
      className="rounded-sm"
    />
  </div>
})
