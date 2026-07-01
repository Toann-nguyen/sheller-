import { Dropdown } from "antd";
import { MiningApprosalModel } from "core-model";
import { useMiningApprosalContext } from "core-modules";
import { observer } from "mobx-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { ButtonIcon } from "web-components";
import { ModalMiningApprosalDetail } from "../../containers/modal-mining-approsal-detail/modal-mining-approsal-detail";

interface IProps {
  isOpen: boolean;
  setOpen: (value: boolean) => void
  item: MiningApprosalModel;
}

export const MoreDropdownMiningApprosalItemList = observer(({ isOpen, setOpen, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  return <>
    <Dropdown
      open={isOpen}
      trigger={['click']}
      overlay={<ContentDropDown
        isOpen={isOpen}
        setOpen={setOpen}
        item={item}
      />}
      onOpenChange={value => setOpen(false)}
    >
      <ButtonIcon
        size="xxs"
        icon="more-2"
        color="currentColor"
        iconSize="16"
        onClick={() => setOpen(true)}
      />
    </Dropdown >
  </>
})

interface IProps2 {
  isOpen?: boolean;
  setOpen: (value: boolean) => void;
  item: MiningApprosalModel;
}

const ContentDropDown = observer(({ isOpen, setOpen, item }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenModal, setOpenModal] = React.useState<{ key?: "MINING_APPROSAL_DETAIL" | "CANCEL_MINING_APPROSAL", isOpen?: boolean }>({
    key: undefined,
    isOpen: false
  })
  const { cancelMining, onRefresh, getDetail } = useMiningApprosalContext()

  const openModalDetail = () => {
    setOpen(false)
    setOpenModal({ key: "MINING_APPROSAL_DETAIL", isOpen: true })
    getDetail(Number(item.id))
  }


  const menus = [
    {
      id: 1,
      label: t('show_detail'),
      action: () => openModalDetail()
    },
    {
      id: 2,
      label: t('cancel'),
      action: () => {
        setOpen(false)
        setOpenModal({
          key: "CANCEL_MINING_APPROSAL", isOpen: true
        })
      }
    }
  ]

  return <div className="flex flex-col py-1.5 min-w-[120px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded cursor-pointer">
    {menus?.map(item => {
      return (
        <>
          {item?.label && <span
            onClick={item?.action && item?.action}
            className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50"
          >{item?.label}</span>}
        </>
      )
    })}
    <ModalMiningApprosalDetail
      isOpenModal={isOpenModal.isOpen && isOpenModal.key === "MINING_APPROSAL_DETAIL"}
      setOpenModal={value => setOpenModal({ ...isOpenModal, isOpen: value })}
    />
    {!!isOpenModal.isOpen && isOpenModal.key === "CANCEL_MINING_APPROSAL" && <ModalConfirmationDelete
      setOpen={value => setOpenModal({ ...isOpenModal, isOpen: value })}
      openModal={!!isOpenModal.isOpen && isOpenModal.key === "CANCEL_MINING_APPROSAL"}
      modalLabel={t('notification')}
      modalTitle={t('note2')}
      modalContent={t('are_you_sure_you_want_to_cancel_the_mining_proposal', { code: item.code })}
      modalCancel={t('cancel')}
      modalSave={t('confirm')}
      onClickSave={async () => await cancelMining(Number(item.id))}
      onRefresh={onRefresh}
    />}
  </div >
})
