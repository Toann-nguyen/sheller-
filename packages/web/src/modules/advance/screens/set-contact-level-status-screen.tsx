
import { StatusAdvance } from 'core-assets';
import { LeadLevelSetModel } from 'core-model';
import { ContactLevelStatusContextType, ContactStatusLevelContext, ContactStatusLevelProvider, CreateContactStatusLevelSetProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { StatusLevelSetItem } from '../components/contact-status-level/status-level-set-item';
import { CreateNewContactStatusLevelSet } from '../containers/contact-status-level/create-new-level-set';
import { ContactLevelFilterDefualt } from '../containers/contact-status-level/filter-default';
import { ContactStatusLevelHeader } from '../containers/contact-status-level/header';


export const SetContactLevelStatusScreen = observer(() => {
  const [t, i18n, ready] = useTranslation('contact-status-level');
  const dataSort = [
    {
      key: '-' + StatusAdvance.created_at,
      label: t('created_at_new') || ''
    },
    {
      key: '+' + StatusAdvance.created_at,
      label: t('created_at_old') || ''
    }
  ];
  return (
    <ContactStatusLevelProvider>
      <CreateContactStatusLevelSetProvider context={ContactStatusLevelContext}>
        <BaseList2<LeadLevelSetModel, ContactLevelStatusContextType>
          filterDefault={<ContactLevelFilterDefualt context={ContactStatusLevelContext} />}
          header={<ContactStatusLevelHeader context={ContactStatusLevelContext} />}
          create={
            <CreateNewContactStatusLevelSet context={ContactStatusLevelContext} />
          }
          renderItem={(item, index) => <StatusLevelSetItem item={item} key={index} context={ContactStatusLevelContext} />}
          context={ContactStatusLevelContext}
          label={t('status') || ''}
          dataSort={dataSort}
        />
      </CreateContactStatusLevelSetProvider>
    </ContactStatusLevelProvider>

  )
});
