import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CheckBox, InputEditing } from "web-components";

export const ModalAddProposeContentTypeException = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return (
    <>
      <div className="">
        <div className="flex items-center gap-5">
          <div className="flex items-center">
            <span className="flex-none min-w-[60px] text-end"></span>
            <CheckBox
              label={t('adjust_room_price')}
              size="md"
            />
          </div>
          <div className="flex items-center gap-7">
            <div className="w-[120px] flex-none">{t('room')}</div>
            <div className="w-[120px] flex-none">{t('old_price')}</div>
            <div className="w-[120px] flex-none">{t('propose_price')}</div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center">
            <span className="flex-none min-w-[60px] text-end"></span>
            <CheckBox
              label={t('adjust_room_price')}
              size="md"
              className="invisible"
            />
          </div>
          <div className="flex items-center gap-7">
            <div className="w-[120px] flex-none">
              Chọn phòng
            </div>
            <div className="w-[120px] flex-none">
              <InputEditing
                className="w-full placeholder:text-gray-500 focus:border-blue-600 text-end"
                value="0"
              />
            </div>
            <div className="w-[120px] flex-none">
              <InputEditing
                className="w-full placeholder:text-gray-500 focus:border-blue-600 text-end"
                value="0"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center">
            <span className="flex-none min-w-[60px] text-end"></span>
            <CheckBox
              label={t('adjust_room_price')}
              size="md"
              className="invisible"
            />
          </div>
          <ButtonIcon
            size="xxs"
            icon="add-outline"
            color={Colors.blue[400]}
            iconSize="16"
          />
        </div>
        <div className="flex items-center">
          <span className="flex-none min-w-[60px] text-end"></span>
          <CheckBox
            label={t('adjust_commission')}
            size="md"
          />
        </div>
        <div className="flex items-center">
          <span className="flex-none min-w-[60px] text-end"></span>
          <CheckBox
            label={t('other')}
            size="md"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-medium px-3">{t('detail_propose')}:</span>
        <textarea
          rows={8}
          placeholder={t('detailed_reasons_for_proposal')!}
          className="border border-gray-100 outline-none w-full flex-none h-full px-3 py-2.5 rounded-sm focus:border-blue-200"
        />
      </div>
    </>
  )
})
