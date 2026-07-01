import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalAddProposeProjectDetail } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/modal-add-propose/modal-add-propose";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";

export const TabPolicyInteractProfessionProjectDetail = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [isOpenModalPropose, setOpenModalPropose] = useState(false)
  const renderStatus = (status) => {
    switch (status) {
      case 1:
        return <div className="flex-none px-2 py-1 rounded-full text-yellow-400 bg-yellow-100">{t('new')}</div>
      case 2:
        return <div className="flex-none px-2 py-1 rounded-full text-red-300 bg-red-50">{t('refuse')}</div>
      case 3:
        return <div className="flex-none px-2 py-1 rounded-full text-blue-600 bg-blue-50">{t('agree')}</div>
      default:
        return undefined;
    }
  }

  return <div className="text-lmd text-gray-700">
    <div className="h-10 pl-3 pr-1 flex items-center justify-between bg-gray-50">
      <span className="text-llg text-gray-900 font-medium">
        {t('current_policy')}
      </span>
      <ButtonIcon
        size="xxs"
        icon={"history-outline"}
        iconSize="16px"
        color="text-gray-500"
      />
    </div>
    <div className="flex">
      <div className="w-3/5 h-[102px] p-3 flex flex-col gap-1 border-b border-r border-gray-100">
        <span className="font-medium text-gray-900">#KT002 - Chính sách khai thác dự án (DIM_5134) 43 Thạch Mỹ Lợi</span>
        <div className="flex gap-[36px] mt-0.5">
          <div className="flex gap-1">
            <IconBase icon="diamond-outline" size={16} color={Colors.gray[500]} />
            <span>{"Khai thác lần 02"}</span>
          </div>
          <div className="flex gap-1">
            <IconBase icon="detail-3" size={16} color="currentColor" />
            <span>{t('effect')}:</span>
            <span>{`01/08/2024 - 31/12/2024`}</span>
          </div>
        </div>
        <div className="flex gap-1 justify-between">
          <div className="w-1/2 flex items-center gap-1">
            <IconBase icon="approved-outline" size={16} color="currentColor" />
            <span>{t('effective_date')}: 28/07/2024</span>
          </div>
          <div className="w-1/2 flex justify-end text-gray-500">
            {t('last_update')}: 10/10/2024
          </div>
        </div>
        <div className="flex gap-1 justify-between">
          <div className="w-1/2 flex items-center gap-1">
            <IconBase icon="profile-outline" size={16} color="currentColor" />
            <span>{t('signer')}: Nguyễn Văn Nghĩa</span>
          </div>
          <div className="w-1/2 flex justify-end text-gray-500">
            {t('change_time')}: 02
          </div>
        </div>
      </div>
      <div className="w-2/5 flex">
        <div className="w-1/3 flex flex-col">
          <div className="w-full h-[48px] flex items-center justify-center font-medium border-b border-r border-gray-100">
            {t("contract")}
          </div>
          <div className="w-full h-[54px] flex flex-col gap-1 items-center justify-center border-b border-r border-gray-100">
            <span>3 tháng</span>
            <span>2 tháng</span>
          </div>
        </div>
        <div className="w-full flex flex-col">
          <div className="h-6 flex items-center justify-center border-b border-gray-100 font-medium">{t('commission')}</div>
          <div className="flex w-full">
            <div className="w-1/2 flex flex-col">
              <div className="h-6 flex items-center justify-center border-b border-r border-gray-100 font-medium">{t('success')}</div>
              <div className="w-full h-[54px] flex flex-col gap-1 items-center justify-center border-b border-r border-gray-100">
                <span>3%</span>
                <span>5%</span>
              </div>
            </div>
            <div className="w-1/2 flex flex-col">
              <div className="h-6 flex items-center justify-center border-b border-gray-100 font-medium">{t('cancel_deposit')}</div>
              <div className="w-full h-[54px] flex flex-col gap-1 items-center justify-center border-b border-gray-100">
                <span>50%</span>
                <span>35%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="h-[56px] flex items-center justify-between">
      <div className={'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '}>
        <IconBase icon='search-outline' size={'16px'} />
        <input
          className='w-full text-md placeholder:text-gray-500 ml-2 bg-transparent outline-none border-0'
          placeholder={t("search")!}
        />
      </div>
      <ButtonBase
        iconLeft="add-outline"
        size="xs"
        className="rounded-sm mx-3"
        template="ActionBlueOutline"
        label={t('propose')!}
        onClick={() => setOpenModalPropose(true)}
      />
    </div>
    <div className="text-lmd text-gray-700">
      <div className="w-full h-8 flex items-center px-3 bg-gray-50">
        <span className="font-medium">Ngày 21/07</span>
      </div>
      {[1, 2, 3]?.map(item => (
        <div className="h-[84px] flex items-center border-b border-gray-100">
          <div className="w-full flex flex-col gap-1 p-3">
            <span className="font-medium">Đề xuất xin giảm giá cho khách từ 6.000.000 {"->"} 5.000.000</span>
            <span className="text-gray-500">{t('reason')}: Phòng ẩm, tối</span>
            <span className="text-gray-500">{t('last_update')}: 21/07</span>
          </div>
          <div className="flex min-w-[120px] w-[20%] flex-none p-3">
            Nguyễn Văn Nghĩa
          </div>
          <div className="flex min-w-[100px] w-[12%] flex-none p-3">{renderStatus(3)}</div>

          <div className="flex min-w-[100px] w-[12%] flex-none p-3 justify-end">
            Cập nhật
          </div>
        </div>
      ))}
    </div>

    <ModalAddProposeProjectDetail
      isOpenModal={isOpenModalPropose}
      setOpenModal={setOpenModalPropose}
    />
  </div>
})

const EmptyPolicy = () => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="h-[60px] w-full flex items-center justify-center text-lmd text-gray-500">
    {t('no_policy')}
  </div>
}
