import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { PackagingTemplateManagementContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';


interface IProps {
    context: any;
}

export const PackagingManagementHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'packaging_management' });
    const { setCreate } = useContext(props.context) as PackagingTemplateManagementContextType;
    return (
        <div className='flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center'>
            <span className='font-medium text-llg'>{t('packaging_management')}</span>
            {checkPermission(GroupCodeKey.package_template)?.find(x => x === PermissionShortKey.add) &&
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('create_new_type')!}
                    type='button'
                    template='ActionBlueOutline'
                    size='xs'
                    onClick={() => setCreate(true)}
                />
            }
        </div>
    );
});
