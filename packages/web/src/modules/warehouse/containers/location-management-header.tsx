import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { LocationManagementContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any;
}

export const LocationManagementHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    const { setCreate } = useContext(props.context) as LocationManagementContextType;
    return (
        <div className='flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center'>
            <span className='font-medium text-llg'>{t('location_management')}</span>
            {checkPermission(GroupCodeKey.warehouseBlock)?.find(x => x === PermissionShortKey.add) &&
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new')!}
                    type='button'
                    template='ActionBlueOutline'
                    size='xs'
                    onClick={() => setCreate(true)}
                />
            }
        </div>
    );
});
