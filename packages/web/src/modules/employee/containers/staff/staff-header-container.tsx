import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { StaffContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any;
}

export const StaffHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('staff');
    const { setCreate } = useContext(props.context) as StaffContextType;
    return (
        <div className='w-full flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center '>
            <span className='font-medium text-llg'>{t('staff_list')}</span>
            {checkPermission(GroupCodeKey.user)?.find(x => x === PermissionShortKey.add) &&
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new')!}
                    size='xs'
                    type='button'
                    template='ActionBlueOutline'
                    onClick={() => setCreate(true)}
                />
            }
        </div>
    );
});
