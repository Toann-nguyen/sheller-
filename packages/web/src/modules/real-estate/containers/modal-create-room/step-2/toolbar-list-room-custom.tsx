import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";

interface IProps {
  count?: number;

}

export const ToolbarListRoomCustom = observer(({ count }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  return (
    <div className='h-8 min-w-[440px] flex-none px-1.5 flex justify-between items-center bg-gray-50 border-b border-gray-100 text-gray-700'>
      <div className='w-full flex flex-row items-center justify-end'>
        <span className='text-xs mr-2 text-gray-800'>
          1-{count} {t('of')} {count} {t('room')}
        </span>
        <ButtonIcon
          icon='arrowleft'
          size='xs'
          className='bg-gray-50'
          color={Colors.gray[500]}
        />
        <ButtonIcon
          icon='arrowright'
          size='xs'
          className='bg-gray-50'
          color={Colors.gray[500]}
        />
      </div>
    </div>
  );
})
