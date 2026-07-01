
import { StatusAdvance } from 'core-assets';
import { AutomaticOrderModel } from 'core-model';
import { AutomaticOrderContext, AutomaticOrderContextProvider, AutomaticOrderContextType, CreateAutomaticOrderProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { AutomaticOrderFilterDefault } from '../components/automatic-order/filter-default-automatic-order';
import { ItemAutomaticOrder } from '../components/automatic-order/item-automatic-order';
import { AutomaticOrderHeader } from '../containers/automatic-order/automatic-order-header';
import { CreateAutomaticOrder } from '../containers/automatic-order/create/create-automatic-order';

export const AutomaticProcessOrder = observer(() => {
    const [t, i18n, ready] = useTranslation('automatic-process-order');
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
        <AutomaticOrderContextProvider>
            <CreateAutomaticOrderProvider>
                <BaseList2<AutomaticOrderModel, AutomaticOrderContextType>
                    filterDefault={<AutomaticOrderFilterDefault context={AutomaticOrderContext} />}
                    header={<AutomaticOrderHeader context={AutomaticOrderContext} />}
                    create={
                        <CreateAutomaticOrder context={AutomaticOrderContext} />
                    }
                    renderItem={(item, index) => <ItemAutomaticOrder item={item} key={index} context={AutomaticOrderContext} />}
                    context={AutomaticOrderContext}
                    label={t('autimatic') || ''}
                    dataSort={dataSort}
                />
            </CreateAutomaticOrderProvider>
        </AutomaticOrderContextProvider>

    )
});
