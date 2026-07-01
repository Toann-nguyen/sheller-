import { Modal } from "antd";
import { getColorFromId } from "core-common";
import { MiningApprosalModel } from "core-model";
import { APPROVAL_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import './modal-detail-approval.css';

interface IProps {
  isOpenModal?: boolean;
  item?: MiningApprosalModel
  setOpenModal: (value: boolean) => void;
}

export const ModalDetailApproval = observer(({ isOpenModal, setOpenModal, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const renderState = (st) => {
    switch (st) {
      case APPROVAL_STATUS.APPROVED:
        return <span className="font-medium text-green-500">{t('agree')}</span>
      case APPROVAL_STATUS.REFUSE:
        return <span className="font-medium text-red-300">{t('refuse')}</span>
      default:
        return <span className="font-medium text-gray-700">{t('undetermined')}</span>
    }
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-detail-approval-propose'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('detail_approval')} {" "}
            #{item?.code}
          </span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-[496px] flex flex-col text-lmd text-gray-900 overflow-y-auto">
        {item?.approvals?.map(item =>
        (<div className="group2 hover:shadow-md flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center">
          <div className="flex-[1] flex items-center gap-2 text-gray-700 text-lmd">
            <div style={{ backgroundColor: getColorFromId(item.id || 1) }} className="h-10 w-10 flex-none flex items-center justify-center rounded-full text-[28px] leading-[36px] font-medium text-white">
              {item.fullname?.charAt(0)?.toUpperCase()}
            </div>
            <div className='flex flex-col gap-1'>
              <span className="font-medium">{item.fullname}</span>
              <div className="text-gray-500">{item.roles}</div>
            </div>
            <div className="flex-[0.5] flex justify-end">
              {renderState(item.approval_status)}
            </div>
          </div>
          {/* <div className="flex-1">
            {item.c}
          </div> */}
        </div>)
        )}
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


