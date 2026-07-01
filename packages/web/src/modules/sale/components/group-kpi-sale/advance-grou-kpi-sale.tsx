import { Dropdown, Modal } from 'antd';
import { GroupKPISalesContext, GroupKPISalesContextType } from 'core-modules';
import { KPI_API } from 'core-server';
import { debounce } from 'debounce';
import { observer } from 'mobx-react';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonAdd, ButtonIcon, IconBase, Toast } from 'web-components';
import { IItemSort } from 'web-container';
import { ModalMoveUserToGroup } from '../../containers/group-kpi-sale/modal-move-user-to-group/modal-move-user-to-group';
const { confirm } = Modal;
interface IProps {
    dataSort?: IItemSort[];
}
export const ListAdvanceSort2 = observer(({ dataSort }: IProps) => {
    const { filter, onRefresh, userSelected, onRefreshUser } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;
    const [t] = useTranslation("common");
    const [t2] = useTranslation("kpi", { keyPrefix: "group_sale" });
    let moveModalRef = useRef<any>();

    const onConfirm = async () => {
        showLoading();
        let res = await KPI_API.leaveMultiUserGroup({
            user_ids: userSelected.map(x => x.id),
        });
        hideLoading();
        if (res.Status) {
            onRefreshUser();
            Toast(t2("kick_out_success"), "success");
        } else {
            Toast(res.Message || '', "error");
        }
    }

    const onLeaveGroup = () => {
        confirm({
            title: t("confirm"),
            content: t2('your_confirm_leave_user_group'),
            onOk() {
                onConfirm();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    return (
        <>
            <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t("search")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>

                <div className='flex flex-row items-center'>
                    {userSelected.length > 0 &&
                        <ButtonAdd
                            label={t2("move_to_group")!}
                            template='ActionBlueOutline'
                            size='xs'
                            onClick={() => { moveModalRef.current?.open() }}
                            menus={[
                                {
                                    label: t2("kich_out_group")!,
                                    key: 1,
                                    onClick: () => onLeaveGroup()
                                },
                            ]}
                        />

                    }
                    {dataSort && (
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    filter.sort = item.key;
                                    onRefresh();
                                }
                            }}
                        >
                            <button className='space-x-1 flex flex-row items-center flex-none px-4'>
                                <ButtonIcon icon='sort-outline' size='small' />
                                <span className='text-md '>{dataSort.find(x => x.key === filter.sort)?.label}</span>
                            </button>

                        </Dropdown>
                    )}

                </div>
            </div>
            <ModalMoveUserToGroup ref={moveModalRef} />
        </>
    );
});
