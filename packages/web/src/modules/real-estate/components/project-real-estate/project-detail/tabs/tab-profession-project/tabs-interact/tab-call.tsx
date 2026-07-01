import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonIcon, IconBase } from "web-components";

export const TabCallInteractProfessionProjectDetail = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataSuggest = [
    {
      id: 1,
      label: t('call_to_schedule_a_survey')
    },
    {
      id: 2,
      label: t('policy_exchange_call')
    },
    {
      id: 3,
      label: t('notice_of_debt')
    },
    {
      id: 4,
      label: t('call_to_sign_a_contract')
    },
    {
      id: 5,
      label: t('call_notifying_customer_check_in')
    },
  ]

  return <div className="">
    <div className="flex flex-col gap-2 p-3 text-lmd text-gray-700 bg-gray-50">
      <span className="text-gray-900 font-medium">{t('purpose')}</span>
      <textarea
        placeholder={t('enter_the_purpose_of_the_call')!}
        rows={4}
        className="w-full outline-none focus:border-blue-200 px-3 py-2.5 border border-gray-100 rounded-sm"
      />
      <div className="flex gap-3 py-1">
        <span className="flex-none font-medium">{t('suggest')}:</span>
        <div className="flex items-center gap-x-4 gap-y-2.5 flex-wrap">
          {dataSuggest?.map(item => {
            return <div className="flex-none flex items-center gap-1">
              <IconBase icon="tag-outline" size={"16"} color="curretColor" />
              <span>{item?.label}</span>
            </div>
          })}
        </div>
      </div>

    </div>
    <div className="h-[52px] flex items-center justify-between px-3 py-2 border-t border-gray-100">
      <div className="flex items-center gap-1">
        <span>{t('call_from')}:</span>
        <div className="flex items-center gap-1">
          <span>033456512214</span>
          <ButtonIcon
            icon="arrowdown"
            iconSize="16"
            size="xxs"
            className="text-gray-500"
          />
        </div>
      </div>
      <ButtonAdd
        menus={[
          {
            key: '1',
            label: '0334689521',
            onClick: (e) => {

            },
            className: 'w-[150px]'
          },
          {
            key: '2',
            label: '0289532226',
            onClick: (e) => {
            },
            className: 'w-[150px]'
          },

        ]} onClick={() => {

        }}
        label={"982137278"} template="ActionBlue"
        iconLeft="call-outline" size="xs"
        className="rounded-sm"
      />
    </div>
  </div>
})
