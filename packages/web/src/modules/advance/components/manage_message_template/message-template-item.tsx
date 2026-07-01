import { Modal } from 'antd';
import classNames from 'classnames';
import { ManageMessagTemplateModel } from 'core-model';
import { ManageMessagTemplateContextType, useCreateMessagTemplateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
const { confirm } = Modal

interface IProps {
    item: ManageMessagTemplateModel;
    context?: any;
}

export const MessagTemplateItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: 'manage_message_template' });
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(context) as ManageMessagTemplateContextType;
    const { onDelete } = useCreateMessagTemplateContext()

    const onMessagTemplateUpdate = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const handleConfirmAskDelete = () => {
        confirm({
            title: t("are_you_sure") || "",
            content: t("delete_messag_template") || "",
            onOk() {
                handleDelete()
            },
            onCancel() {
                console.log('Cancel');
            },
        })
    }

    const handleDelete = async () => {
        let res = await onDelete(item)
        if (res.status) {
            Toast(res.message, 'success');
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item) })}>
            <div className='flex-[1] flex flex-col space-y-1'>
                <div className='flex flex-row items-center space-x-2'>
                    <div className='bg-blue-100  text-blue-600 px-1 py-0 rounded'>
                        <span>{item?.tag}</span>
                    </div>
                    <span className='text-llg font-medium '>{item?.name}</span>
                </div>
                <span className='line-clamp-1'>{item.content}</span>
            </div>
            <div className='flex flex-row space-x-10 items-center'>
                <ButtonBase
                    label={t("update") || ""}
                    type="button"
                    size='xs'
                    onClick={() => {
                        onMessagTemplateUpdate()
                    }}
                    template='ActionBlueOutline'
                />
                <ButtonIcon
                    icon='delete-outline'
                    size='small'
                    onClick={() => {
                        handleConfirmAskDelete()
                    }}
                />
            </div>
        </div >
    );
});
