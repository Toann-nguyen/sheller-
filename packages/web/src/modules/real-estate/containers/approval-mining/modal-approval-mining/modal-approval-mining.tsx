import { Modal } from "antd";
import { MiningApprosalModel } from "core-model";
import { useApprovalMiningContext } from "core-modules";
import { APPROVAL_STATUS, RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemDetailProject } from "src/modules/real-estate/components/mining-approsal/common/item-detail-project";
import { TabsApprovalMiningContent } from "src/modules/real-estate/containers/approval-mining/modal-approval-mining/tabs-approval-mining-content";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";
import './modal-approval-mining.css';
const { confirm } = Modal

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  data?: MiningApprosalModel
}

export const ModalApprovalMiningContainer = observer(({ isOpenModal, setOpenModal, data }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { onRefresh } = useApprovalMiningContext()

  const onAgreee = async () => {
    try {
      showLoading()
      let param = {
        approval_status: APPROVAL_STATUS.APPROVED
      }
      let res = await RealEstateAPI.updateExploidationProposal(data?.id!, param)
      if (res.Status) {
        Toast(res.Message || "", "success")
        setOpenModal(false)
        onRefresh()
      } else {
        Toast(res.Message || "", "error")
      }
      hideLoading()
    } catch (error) {
      console.log(error)
      hideLoading()
    }
  }

  const onReject = async () => {
    try {
      showLoading()
      let param = {
        approval_status: APPROVAL_STATUS.REFUSE
      }
      let res = await RealEstateAPI.updateExploidationProposal(data?.id!, param)
      if (res.Status) {
        Toast(res.Message || "", "success")
        setOpenModal(false)
        onRefresh()
      } else {
        Toast(res.Message || "", "error")
      }
      hideLoading()
    } catch (error) {
      console.log(error)
      hideLoading()
    }
  }

  const onAskToAgree = () => {
    confirm({
      title: t('warnning'),
      content: t('confirm_agree'),
      onOk() {
        onAgreee()
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  }

  const onAskToReject = () => {
    confirm({
      title: t('warnning'),
      content: t('confirm_reject'),
      onOk() {
        onReject()
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  }



  const renderCat = (idCat) => {
    switch (idCat) {
      case 1:
        return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
          <IconBase icon="penthouse-outline" size={16} color="currentColor" />
          <span>{t('penhouse')}</span>
        </div>
      case 2:
        return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
          <IconBase icon="penthouse-outline" size={16} color="currentColor" />
          <span>{t('penhouse')}</span>
        </div>
      default:
        return undefined
    }
  }


  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-approval-mining'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('mining_proposal')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full flex-none p-3 flex gap-3 text-lmd text-gray-700">
        <ItemDetailProject approsalObject={data} project_id={data?.project_id} />
      </div>
      <div className="w-full h-full flex flex-col text-lmd overflow-y-auto">
        <TabsApprovalMiningContent data={data} />
      </div>
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('close') || ''}
          size='xs'
          onClick={() => setOpenModal(false)}
        />
        <ButtonAdd
          menus={[
            {
              key: '1',
              label: <div className="flex items-center gap-2 text-red-300">
                <IconBase icon="close-outline" size={16} color={"currentColor"} />
                <span>{t('refuse')}</span>
              </div>,
              onClick: (e) => {
                onAskToReject()
              },
              className: 'w-[100px]'
            }
          ]}
          onClick={() => {
            onAskToAgree()
          }}
          label={t('agree')!}
          template="ActionBlue"
          iconLeft="stamp-outline"
          size="xs"
          className="rounded-sm"
        />
      </div>
    </div>

  </Modal>
})


