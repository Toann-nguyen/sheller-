import { useCreateAgencyDistributionContext, useManagementAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react";
import { FooterCreateAgencyDistribution } from "../../../components/agency-distribution/create-agency-distribution/footer-create-agency-distribution";
import { HeaderCreateAgencyDistribution } from "../../../components/agency-distribution/create-agency-distribution/header-create-agency-distribution";
import { ContentAgencyDistributionContainer } from "./create-agency-step-1/create-agency-distribution-step-1";
import { ContentAgencyDistributionContainerStep2 } from "./create-agency-step-2/create-agency-distribution-step-2";
import { ContentAgencyDistributionContainerStep3 } from "./create-agency-step-3/create-agency-step-3";
import { Modal } from "antd";
import { useTranslation } from "react-i18next";
import { IconBase, Toast } from "web-components";
import { Colors } from "web-assets";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";

interface IProps {

}

export const CreateAgencyDistribution = observer((props: IProps) => {
    const { step, setStep, setCreateOrUpdate } = useManagementAgencyDistributionContext();
    const { isModalOpen, setIsModalOpen, setIsChooseAgency, clearData } = useCreateAgencyDistributionContext();
    const [t] = useTranslation('distribution-agency');
    const handleOk = () => {
        clearData();
        setIsModalOpen(false);
        setCreateOrUpdate(false);
        setIsChooseAgency(false);
        setStep(1);
        Toast("Đã hủy bỏ mời làm đại lý/phân phối", 'success')

    };
    const handleCancel = () => {
        setIsModalOpen(false);
        
    };

    return <div className="flex flex-col min-h-[440px]">
        <HeaderCreateAgencyDistribution />
        {step == 1 && <ContentAgencyDistributionContainer step={step} setStep={setStep} />}
        {step == 2 && <ContentAgencyDistributionContainerStep2 step={Number(step)} setStep={setStep} />}
        {step == 3 && <ContentAgencyDistributionContainerStep3 step={Number(step)} setStep={setStep} />}
        <FooterCreateAgencyDistribution />

        {isModalOpen && <ModalConfirmationDelete
            openModal={isModalOpen}
            setOpen={setIsModalOpen}
            modalLabel={t('notification')}
            modalTitle={t('note')}
            modalContent={t('content')}
            modalCancel={t('cancel')}
            modalSave={t('ok')}
            onClickSave={handleOk}
            onRefresh={handleCancel}
        />
        }
    </div>


});