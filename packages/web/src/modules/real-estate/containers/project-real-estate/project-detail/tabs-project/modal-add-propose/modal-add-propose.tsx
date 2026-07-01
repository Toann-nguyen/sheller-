import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ModalAddProposeContent } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/modal-add-propose/modal-add-propose-content";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import './modal-add-propose.css';

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
}

export const ModalAddProposeProjectDetail = observer(({ isOpenModal, setOpenModal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-add-propose'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('add_propose')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-[496px] flex flex-col text-lmd text-gray-900 overflow-y-auto">
        <ModalAddProposeContent
        />
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={() => setOpenModal(false)}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('confirm') || ''}
          iconLeft="complete"
        />
      </div>
    </div>

  </Modal>
})


