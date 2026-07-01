import { useCreateAgencyDistributionContext, useManagementAgencyDistributionContext } from "core-modules"
import { useTranslation } from "react-i18next"
import { ButtonBase, Toast } from "src/based/components/common"

export const FooterCreateAgencyDistribution = () => {
  const [t] = useTranslation('distribution-agency')

  const { isCreateOrUpdate, setCreateOrUpdate, setItemUpdate, onRefresh, step, setStep } = useManagementAgencyDistributionContext()
  const { isChooseAgency, setIsChooseAgency, isModalOpen, setIsModalOpen } = useCreateAgencyDistributionContext()

  const onClose = () => {
    // onClear()
    // setCreateOrUpdate(false)
    setIsModalOpen(true);
    // onRefresh()
  }

  const handleContinue = async () => {
    if (step === 1) {
      setStep(2)
    }

    if (step === 2) {
      setStep(3)
    }
    if (step === 3) {
      // Toast("Đã hủy bỏ mời làm đại lý/phân phối", 'success')
    }
  }

  return <div className="h-[52px] w-full px-3 flex justify-between items-center 
  gap-2 bg-white border-y border-gray-100">

    <div className="">
      {step && step > 1 && (<ButtonBase
        label={t('return') || ''}
        size='xs'
        template='ActionBase'
        className="rounded-sm text-gray-700 !font-normal"
        iconLeft='arrowleft'
        onClick={() => {
          setStep(step - 1)
        }}
      />)
      }
    </div>

    <div className="flex">
      <ButtonBase
        label={t('cancel') || ''}
        size='xs'
        onClick={() => onClose()}
        template='ActionBase'
        className="rounded-sm text-gray-700"
      />

      { isChooseAgency &&
        <ButtonBase
          label={step && step == 3  ? t('complete') || '' : t('continue') || ''}
          size='xs'
          template='ActionBlue'
          className="rounded-sm"
          iconLeft={step && step == 3 ? 'complete' : 'arrowright'}

          onClick={() => handleContinue()}
        />

      }

    </div>


  </div>
}