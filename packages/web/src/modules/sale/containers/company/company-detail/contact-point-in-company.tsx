import { CompanyDetailContactPointContext, CompanyDetailContactPointContextType, CompanyDetailContactPointFilterType, CompanyDetailContactPointProvider, useCompanyDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemContactCompanyDetail } from "src/modules/sale/components/company/company-detail/item-contact-company";
import { TitleListContactCompanyDetail } from "src/modules/sale/components/company/company-detail/title-contact-company";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

const EmptyContactPointInCompany = observer(() => {
  const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
        <IconBase icon="profile-outline" color={Colors.gray[300]} className="w-[60px] h-[60px]" />
        <span className="text-lmd text-gray-500">{t('there_are_no_contact_point_yet')}</span>
        {/* <ButtonBase
          label={t('add_contact_point')!}
          size='xs'
          type='button'
          template='ActionBlueOutline'
          onClick={() => setOpenModal(true)}
          className="rounded-none"
        /> */}
      </div>
      {/* {
        openModal &&
        <ModalConfirmationDelete
          setOpen={setOpenModal}
          openModal={openModal}
          modalLabel={t('notification')}
          modalTitle={t('note2')}
          modalContent={t('are_you_sure_you_want_to_delete_this_clue')}
          modalCancel={t('cancel')}
          modalSave={t('confirm')}

        />
      } */}
    </>
  )

})
export const ContactPointInCompany = observer(({ }) => {
  const { companyId } = useCompanyDetailContext();
  const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

  return (
    <div className="w-full h-full">
      <CompanyDetailContactPointProvider object_id={Number(companyId)} object_type={2}>
        <BaseList2<CompanyDetailContactPointFilterType, CompanyDetailContactPointContextType>
          renderItem={(item, index) => <ItemContactCompanyDetail item={item} index={index} />}
          context={CompanyDetailContactPointContext}
          label={t('contact_point')?.toLocaleLowerCase() || ''}
          advanceHeader={<div></div>}
          renderTitle={<TitleListContactCompanyDetail />}
          renderEmpty={<EmptyContactPointInCompany />}
        />
      </CompanyDetailContactPointProvider>
    </div>
  );
})
