import { Dropdown } from "antd";
import { MODAL_PROJECT_NAME_TYPE } from "core-server";
import { observer } from "mobx-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";

interface IProps {
  isOpen: boolean;
  setOpen: (value: boolean) => void
}

export const MoreDropdownApprovalProjectItem = observer(({ isOpen, setOpen }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  return <>
    <Dropdown
      open={isOpen}
      trigger={['click']}
      overlay={<ContentDropDown
        isOpen={isOpen}
        setOpen={setOpen}
      />}
      onOpenChange={value => setOpen(!value)}
    >
      <ButtonIcon
        size="xxs"
        icon="more-2"
        color="currentColor"
        iconSize="16"
        onClick={() => setOpen(!isOpen)}
      />
    </Dropdown >
  </>
})

interface IProps2 {
  isOpen?: boolean;
  setOpen: (value: boolean) => void;
}

const ContentDropDown = observer(({ isOpen, setOpen }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenModal, setOpenModal] = React.useState<{ key?: MODAL_PROJECT_NAME_TYPE, isOpen?: boolean }>({
    key: undefined,
    isOpen: false
  })
  const menus = [
    {
      id: 1,
      label: t('agree_approval'),
      action: undefined
    },
    {
      id: 2,
      label: t('refuse_approval'),
      action: undefined
    },
    {
      id: 4,
      label: t('cancel_project'),
      action: () => {
        setOpen(false)
        setOpenModal({ key: MODAL_PROJECT_NAME_TYPE.MINING_PROPOSAL, isOpen: true })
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
        </>
      )
    })}
  </div >
})
