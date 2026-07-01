import { Modal, Radio } from 'antd';
import { GroupKPISaleModel } from 'core-model';
import { GroupKPISalesContext, GroupKPISalesContextType } from 'core-modules';
import { KPI_API } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { forwardRef, useContext, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import "./modal-move-user-to-group.css";

interface IProps {
}
export const ModalMoveUserToGroup = observer(forwardRef(({ }: IProps, ref) => {
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const [isOpen, setOpen] = useState(false);
    const [groups, setGroups] = useState<GroupKPISaleModel[]>([])
    const [group, setGroup] = useState<GroupKPISaleModel>()
    const { onRefreshUser, userSelected } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;
    const close = () => {
        setOpen(false);
        setGroup(undefined);
    }
    const open = () => {
        getGroups();
        setOpen(true);
    }

    useImperativeHandle(ref, () => ({
        close,
        open
    }));

    const onSubmit = async () => {
        if (!group) {
            Toast(t('please_select_group'), "error")
            return;
        }
        showLoading();
        let res = await KPI_API.addMultiUserGroup(group?.id, { user_ids: userSelected.map(x => x.id) })
        hideLoading();
        if (res.Status) {
            close();
            onRefreshUser();
            Toast(t('add_users_to_group_success'), "success")
        } else {
            Toast(res.Message, "error")
        }
    }

    const getGroups = async () => {
        KPI_API.getGroupKPIs().then((res) => {
            if (res.Status)
                setGroups(res.Data.data.sort((a, b) => a.id - b.id))
        });
    }

    return (
        <Modal
            open={isOpen}
            footer={null}
            closable={false}
            className='modal-move-user-to-group'
        >
            <div className='flex flex-col relative w-[900px] h-[600px] rounded'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('title_move_to_group')}</span>
                        <button onClick={close}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='w-full h-full flex flex-col pb-0 overflow-y-auto'>
                    {groups.map((item, index) =>
                        <div key={index} className='flex flex-row items-start border-b py-2 px-3'>
                            <Radio checked={group?.id == item.id} onChange={() => setGroup(item)} />
                            <div className='flex flex-col space-y-1'>
                                <span className='text-llg font-medium'>{item.name}</span>
                                <span>{t("leader")}: {String(item.leader) === "0" ? "---" : item.leader}</span>
                                <span>{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                            </div>
                            <div className='flex flex-col space-y-1'>
                                <span className='text-llg font-medium'></span>
                            </div>
                        </div>
                    )}
                </div>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                        <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => close()} />
                        <ButtonBase
                            template='ActionBlue'
                            size='xs'
                            iconLeft='complete'
                            label={t('button_confirm') || ''}
                            onClick={onSubmit}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
}));
