import { Dropdown } from "antd";
import { ProjectRealEstateModelDetail } from "core-model";
import { CreateMiningApprosalProvider } from "core-modules";
import { MODAL_PROJECT_NAME_TYPE } from "core-server";
import { observer } from "mobx-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ModalHistoryPerson } from "src/modules/real-estate/containers/modal-history-person/modal-history-person";
import { ModalMiningProposalContainer } from "src/modules/real-estate/containers/modal-mining-proposal/modal-mining-proposal-container";
import { ModalRecallPerson } from "src/modules/real-estate/containers/modal-recall-person/modal-recall-person";
import { ButtonIcon } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { ModalAddNewPerson } from "../../containers/modal-add-new-person/modal-add-new-person";

interface IProps {
  isOpen: boolean;
  item: ProjectRealEstateModelDetail;
  setOpen: (value: boolean) => void
}

export const MoreDropdownProjectItemList = observer(({ isOpen, setOpen, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  return <>
    <Dropdown
      open={isOpen}
      trigger={['click']}
      overlay={<ContentDropDown
        isOpen={isOpen}
        item={item}
        setOpen={setOpen}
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
  item: ProjectRealEstateModelDetail;
  setOpen: (value: boolean) => void;
}

const ContentDropDown = observer(({ isOpen, setOpen, item }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenModal, setOpenModal] = React.useState<{ key?: MODAL_PROJECT_NAME_TYPE, isOpen?: boolean }>({
    key: undefined,
    isOpen: false
  })
  const navigate = useNavigate();

  const menus = [
    {
      id: 1,
      label: t('schedule_a_survey'),
      action: undefined
    },
    {
      id: 2,
      label: t('survey'),
      action: undefined
    },
    {
      id: 3,
      divider: <div className="w-full h-[1px] bg-gray-100 my-1"></div>
    },
    {
      id: 4,
      label: t('proposed_approval'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.MINING_PROPOSAL, isOpen: true })
      }
    },
    {
      id: 5,
      label: t('proposal_to_sign_a_contract'),
      action: undefined
    },
    {
      id: 6,
      divider: <div className="w-full h-[1px] bg-gray-100 my-1"></div>
    },
    {
      id: 7,
      label: t('go_to_the_market'),
      action: () => {
        navigate(`/project_real_estate/market`)
      }
    },
    {
      id: 8,
      divider: <div className="w-full h-[1px] bg-gray-100 my-1"></div>
    },
    {
      id: 9,
      label: t('add_project_user_care'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.ADD_NEW_USER_CARE, isOpen: true })
      }
    },
    {
      id: 10,
      label: t('recall_the_person_in_charge'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.RECALL, isOpen: true })
      }
    },
    {
      id: 11,
      label: t('person_in_charge_history'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.HISTORY, isOpen: true })
      }
    },
    {
      id: 12,
      divider: <div className="w-full h-[1px] bg-gray-100 my-1"></div>
    },
    {
      id: 13,
      label: t('update'),
      action: undefined
    },
    {
      id: 14,
      label: t('delete'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.DELETE, isOpen: true })
      }
    }
  ]

  return <div className="flex flex-col py-1.5 min-w-[170px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded cursor-pointer">
    {menus?.map(item => {
      return (
        <>
          {item?.label && <span
            onClick={item?.action && item?.action}
            className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-50"
          >{item?.label}</span>}
          {item?.divider && item.divider}
        </>
      )
    })}
    {<ModalRecallPerson
      item={item}
      isOpenModal={isOpenModal?.key === MODAL_PROJECT_NAME_TYPE.RECALL && isOpenModal.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...isOpenModal, isOpen: value }) }}
    />}
    {<ModalAddNewPerson
      item={item}
      isOpenModal={isOpenModal?.key === MODAL_PROJECT_NAME_TYPE.ADD_NEW_USER_CARE && isOpenModal.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...isOpenModal, isOpen: value }) }}
    />}
    {<ModalHistoryPerson
      item={item}
      isOpenModal={isOpenModal?.key === MODAL_PROJECT_NAME_TYPE.HISTORY && isOpenModal.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...isOpenModal, isOpen: value }) }}
    />}
   <CreateMiningApprosalProvider>
      {<ModalMiningProposalContainer
        item={item}
        isOpenModal={isOpenModal?.key === MODAL_PROJECT_NAME_TYPE.MINING_PROPOSAL && isOpenModal.isOpen}
        setOpenModal={(value) => { setOpenModal({ ...isOpenModal, isOpen: value }) }}
      />}
   </CreateMiningApprosalProvider>
    {
      <ModalNotiFyWarning
        icon="warning"
        onCloseModal={(value) => { setOpenModal({ ...isOpenModal, isOpen: value }) }}
        isOpenModal={isOpenModal?.key === MODAL_PROJECT_NAME_TYPE.DELETE && (isOpenModal.isOpen ?? false)}
        onCancel={() => { setOpenModal({ ...isOpenModal, isOpen: false }) }}
        onConfirm={() => { setOpenModal({ ...isOpenModal, isOpen: false }) }}
        message={t("warnning_delete_project")}
      />
    }
  </div >
})
