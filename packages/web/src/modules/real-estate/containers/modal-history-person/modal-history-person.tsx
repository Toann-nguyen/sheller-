import { Modal } from "antd";
import { ProjectRealEstateModelDetail } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ModalHistoryPersonContent } from "src/modules/real-estate/containers/modal-history-person/modal-history-person-content";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import './modal-history-person.css';

interface IProps {
  isOpenModal?: boolean;
  item: ProjectRealEstateModelDetail
  setOpenModal: (value: boolean) => void;
}

export const ModalHistoryPerson = observer(({ isOpenModal, setOpenModal, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-history-person'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('person_in_charge_history_of_the_project')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-[496px] flex flex-col text-lmd text-gray-900 overflow-y-auto">
        <ModalHistoryPersonContent
        item={item}
        />
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={() => setOpenModal(false)}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('close') || ''}
          iconLeft="complete"
        />
      </div>
    </div>

  </Modal>
})


