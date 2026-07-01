import { Dropdown } from 'antd';
import classNames from 'classnames';
import { CreateRoleContextType, CreateRoleProvider, ManageRoleContextType, useCreateRoleContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase, InputLabel, RadioGroup, Toast } from 'web-components';
import { ManageRoleTab } from './manage-role-tab';
interface IProps {
    context: any;
}
export const RoleCreateContainer = observer((props: IProps) => {
    return (
        <CreateRoleProvider context={props.context}>
            <ManageRoleCreate context={props.context} />
        </CreateRoleProvider>
    );
});
const ManageRoleCreate = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('manage-role');
    const { setCreate, dataUpdate, setDataUpdate, onRefresh } = useContext(props.context) as ManageRoleContextType;
    const { data, onSubmit, onUpdate, clearData } = useCreateRoleContext() as CreateRoleContextType;
    const onAddNew = async () => {
        let res = await onSubmit();
        if (res) {
            Toast(t("create_success"), 'success');
            setCreate(false);
            onRefresh();
        }
    };
    const _onUpdate = async () => {
        let res = await onUpdate();
        if (res) {
            Toast(t("update_success"), 'success');
            setCreate(false);
            onRefresh();
        }
    };

    const onClose = () => {
        setCreate(false);
        if (dataUpdate) setDataUpdate && setDataUpdate(undefined);
        clearData();
    }

    return (
        <div className='w-full flex flex-col justify-between py-2 border-b border-gray-100 items-center '>
            <div className='flex-none px-3 py-2 w-full border-b-[1px] border-gray-100'>
                <span className='text-llg font-medium text-black'>
                    {dataUpdate ? t('title_edit') : t('title_create')}
                </span>
            </div>
            <div className='flex flex-col pb-4 h-full w-full'>
                <div className='flex flex-col w-full py-3 mb-1'>
                    <div className='w-1/3'>
                        <InputLabel
                            label={t('name')}
                            placeholder={t('enter_name')}
                            size='large'
                            value={data.name}
                            onChange={(name) => (data.name = name!)}
                            error={data.err_name == '' ? '' : t(data.err_name!)!}
                        />
                        <div className='flex flex-row items-center space-x-2'>
                            <div className='flex-none w-[130px] text-right text-black '>{t('group')}:</div>
                            <div className='flex flex-col w-full'>
                                <Dropdown
                                    menu={{
                                        items: [
                                            {
                                                key: "staff",
                                                label: t('staff')
                                            },
                                            {
                                                key: "manager",
                                                label: t('manage')
                                            }

                                        ],
                                        onClick: (({ key }) => {
                                            data.group = key as any;
                                        }),
                                        selectedKeys: [data.group],
                                    }}

                                    placement='bottom'
                                    trigger={['click']}
                                >
                                    <div
                                        className={classNames(
                                            'flex flex-row items-center text-md w-full h-full justify-between border-b-[1px] border-gray-100 rounded ',
                                            { 'text-black': data.group },
                                            { 'text-gray-500': !data.group }
                                        )}
                                    >
                                        {data.group ? t(data.group) : t('dropdown_placeholder')}
                                        <IconBase icon='arrowdown' />
                                    </div>
                                </Dropdown>
                                {data.err_group && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.err_group)}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-row items-center space-x-2'>
                        <div className='flex-none w-[130px] text-right text-black '>{t('status')}:</div>
                        <div className='flex flex-col w-full'>
                            <RadioGroup
                                data={[
                                    {
                                        label: t('active'),
                                        value: 'active'
                                    },
                                    {
                                        label: t('stop_active'),
                                        value: 'stop_active'
                                    }
                                ]}
                                value={data.status}
                                className='text-2lmd'
                                onChange={(value) => {
                                    data.status = value;
                                }}
                            />
                        </div>
                    </div>
                </div>
                <ManageRoleTab />
            </div>
            <div className='flex-none h-[52px] border-t-[1px] border-b-[1px] border-gray-100 w-full'>
                <div className='flex flex-row h-full w-full items-center justify-end px-3 space-x-1'>
                    <ButtonBase
                        size='small'
                        label={t('button_cancel') || ''}
                        onClick={onClose}
                    />
                    <ButtonBase
                        template='ActionBlue'
                        iconLeft='save-outline'
                        size='small'
                        label={(dataUpdate ? t('edit') : t('create_new')) || ''}
                        onClick={() => {
                            if (dataUpdate) _onUpdate();
                            else onAddNew();
                        }}
                    />
                </div>
            </div>
        </div>
    );
});
