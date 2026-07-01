import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { ModalUpdateFromProjectSurveyContent } from "./modal-update-from-project-survey-content";
import './modal-update-from-project-survey.css';
import { StepTrackbarUpdateFromProjectSurvey } from "./step-trackbar-update-from-project-survey";

interface IProps {
    isOpenModal?: boolean;
    setOpenModal: (value: boolean) => void;
}

export const ModalUpdateFromProjectSurvey = observer(({ isOpenModal, setOpenModal }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "list" });

    return <Modal
        closable={false}
        open={isOpenModal}
        footer={null}
        onCancel={() => {
            setOpenModal(false);
        }}
        className='modal-update-from-project-survey'
    >
        <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('recall_the_person_in_charge_of_the_project')}</span>
                    <button onClick={() => setOpenModal(false)}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full h-[496px] flex flex-col text-lmd text-gray-700 overflow-y-auto">
                <StepTrackbarUpdateFromProjectSurvey step={1} />
                <ModalUpdateFromProjectSurveyContent />
            </div>

            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase
                    label={t('cancel') || ''}
                    size='xs'
                    onClick={() => setOpenModal(false)}
                    className="rounded-sm"
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('continue') || ''}
                    iconLeft="complete"
                    className="rounded-sm"
                />
            </div>
        </div>

    </Modal>
})


