import { Modal } from "antd";
import { PropsFloorModel } from "core-model";
import { useCreateProjectSurveyResultContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalCreateFloorContent } from "src/modules/real-estate/containers/modal-create-floor/content";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
import './modal-create-floor.css';

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  data: PropsFloorModel[];
}

export const ModalCreateFloorContainer = observer(({ isOpenModal, setOpenModal, data }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { onUpdate } = useCreateProjectSurveyResultContext()
  const [isValidate, setValidate] = useState<{ [key: number]: boolean }>({});



  const handleCreate = async () => {
    const hasFalseValue = Object.values(isValidate).every(vl => vl === false);
    console.log(data)
    if (hasFalseValue) {
      onClose()
    } else {
      Toast(t('intended_use_must_be_100'), "error")
    }
  }

  const onClose = () => {
    setOpenModal(false);
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-create-floor'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('add_floor')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <ModalCreateFloorContent
        setOpenModal={setOpenModal}
        data={data}
        isValidate={isValidate}
        setValidate={setValidate}
      />
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('back') || ''}
          size='xs'
          onClick={() => setOpenModal(false)}
          className="rounded-sm"

        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('confirm') || ''}
          iconLeft="complete"
          onClick={() => handleCreate()}
          className="rounded-sm"
        />
      </div>
    </div>
  </Modal>
})


