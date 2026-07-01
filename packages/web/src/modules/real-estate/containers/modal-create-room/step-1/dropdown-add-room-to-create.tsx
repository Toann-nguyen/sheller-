import { Dropdown } from "antd";
import { useCreateProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
  isOpen: boolean;
  setOpen: (value: boolean) => void
}

export const mockRoomTypes = [
  {
    id: 1,
    name: 'studio',
    code: 'studio',
    create_by_id: 101,
  },
  {
    id: 2,
    name: 'studio_special',
    code: 'studio_special',
    create_by_id: 102,
  },
  {
    id: 3,
    name: 'standard',
    code: 'standard',
    create_by_id: 103,
  },
  {
    id: 4,
    name: 'superior',
    code: 'superior',
    create_by_id: 104,
  },
  {
    id: 5,
    name: 'deluxe',
    code: 'deluxe',
    create_by_id: 105,
  },
  {
    id: 6,
    name: 'suite_studio',
    code: 'suite_studio',
    create_by_id: 106,
  },
  {
    id: 7,
    name: 'suite_1',
    code: 'suite_1',
    create_by_id: 107,
  },
  {
    id: 8,
    name: 'suite_2',
    code: 'suite_2',
    create_by_id: 108,
  },
  {
    id: 9,
    name: 'suite_3',
    code: 'suite_3',
    create_by_id: 109,
  },
  {
    id: 10,
    name: 'suite_4',
    code: 'suite_4',
    create_by_id: 110,
  },
  {
    id: 11,
    name: 'officetel',
    code: 'officetel',
    create_by_id: 111,
  },
  {
    id: 12,
    name: 'duplex',
    code: 'duplex',
    create_by_id: 112,
  },
  {
    id: 13,
    name: 'penhouse',
    code: 'penhouse',
    create_by_id: 113,
  },
  {
    id: 14,
    name: 'office',
    code: 'office',
    create_by_id: 114,
  },
  {
    id: 15,
    name: 'shop_house',
    code: 'shop_house',
    create_by_id: 115,
  },
  {
    id: 16,
    name: 'whole_house',
    code: 'whole_house',
    create_by_id: 116,
  },
  {
    id: 17,
    name: 'sleep_box',
    code: 'sleep_box',
    create_by_id: 117,
  },
];

export const DropdownAddRoomToCreate = observer(({ isOpen, setOpen }: IProps) => {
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
      />}
      onOpenChange={value => setOpen(false)}
    >
      <div
        className="flex items-center gap-2 text-blue-400 text-lmd cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <IconBase icon="add-outline" size={12} color={"currentColor"} />
        <span>{t('add')}</span>
      </div>
    </Dropdown >
  </>
})

interface IProps2 {
  isOpen?: boolean;
  setOpen: (value: boolean) => void;
}

const ContentDropDown = observer(({ isOpen, setOpen }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });


  return <div className="flex flex-col py-1.5 w-[180px] h-[300px] overflow-y-auto border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 bg-white rounded-sm cursor-pointer">
    {mockRoomTypes?.map(item => {
      return (
        <div className="flex-none h-[36px] py-2 px-3 flex items-center justify-between text-gray-700 hover:bg-gray-50">
          <span
            className="text-lmd line-clamp-1"
          >{t(item?.name)}</span>
          <IconBase icon="done-outline" size={16} color={Colors.blue[600]} />
        </div>
      )
    })}

  </div >
})
