import { StatusAdvance } from 'core-assets';
import { CreateSwitchboardProvider, SwitchboardContext, SwitchboardContextType, SwitchboardProvider } from 'core-modules';
import { ISwitchboardCreate } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemSwitchboard } from '../components/switchboard/item';
import { CreateSwitchboard } from '../containers/switchboard/create-switchboard/create-switchboard';
import { SwitchboardHeaderContainer } from '../containers/switchboard/header';

export const SwitchboardScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('switchboard');
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        }
    ];

    return (
        <SwitchboardProvider>
            <CreateSwitchboardProvider>
                <BaseList2<ISwitchboardCreate, SwitchboardContextType>
                    header={<SwitchboardHeaderContainer context={SwitchboardContext} />}
                    create={<CreateSwitchboard context={SwitchboardContext} />}
                    renderItem={(item, index) => <ItemSwitchboard key={index} item={item} context={SwitchboardContext} />}
                    context={SwitchboardContext}
                    label={t('header') || ''}
                    dataSort={dataSort}
                />
            </CreateSwitchboardProvider>
        </SwitchboardProvider>
    );
});
