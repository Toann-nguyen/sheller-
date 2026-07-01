import { Dropdown } from "antd";
import classNames from "classnames";
import { useCreateProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  isOpen: boolean;
  setOpen: (value: boolean) => void;
  value: any;
  listData: any[]
  onSelect: (value: any) => void;
}

export const DropdownSelectToQuickName = observer(({ isOpen, setOpen, value, listData, onSelect }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { dataRoomTypes } = useCreateProjectSurveyContext()

  return <>
    <Dropdown
      open={isOpen}
      trigger={['click']}
      placement="bottomRight"
      overlay={<ContentDropDown
        isOpen={isOpen}
        setOpen={setOpen}
        listData={listData}
        onSelect={onSelect}
        value={value}
      />}
      onOpenChange={value => setOpen(false)}
    >
      <div
        className={classNames(`flex items-center justify-between gap-0.5 text-md cursor-pointer ${value?.color}`,
          { "border-b border-blue-600": isOpen },
          { "border-b border-gray-100": !isOpen },
        )}
        onClick={() => setOpen(true)}
      >
        <span className="line-clamp-1">{value?.label}</span>
        <button
          className="rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
          <IconBase icon="arrowdown" size={16} color={"currentColor"} />
        </button>
      </div>
    </Dropdown >
  </>
})

interface IProps2 {
  isOpen?: boolean;
  setOpen: (value: boolean) => void;
  listData: any[];
  onSelect: (value: any) => void;
  value: any;
}

const ContentDropDown = observer(({ isOpen, setOpen, listData, onSelect, value }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const onSelectItem = (value) => {
    console.log(value);
    onSelect(value)
    setOpen(false)
  }

  return <div className="w-full line-clamp-1 h-auto flex flex-col py-1 overflow-y-auto border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded-sm cursor-pointer">
    {listData?.map(item => {
      return (
        <div
          onClick={() => onSelectItem(item)}
          key={item?.id} className={classNames("flex-none h-[36px] py-2 px-3 flex items-center justify-between text-gray-700 hover:bg-gray-50",
            {"bg-gray-50": value?.id === item.id}
          )}>
          <span
            className="text-lmd line-clamp-1"
          >{item?.label}</span>
        </div>
      )
    })}

  </div >
})
