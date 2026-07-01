import { Dropdown, Modal } from "antd";
import { ContactModel, CustomerModel } from "core-model";
import { CreateMeetupProvider, ListMeetupContext, ListMeetupContextType } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import { IItemSort } from "web-container";
import "./create-meetup-modal.css";
import { CreateMeetupPopup } from "./create-meetup-popup";
interface Iprops {
    dataSort: IItemSort[]
    context: any;
    contact?: ContactModel;
    customer?: CustomerModel;
}

export const SearchingMeetup = observer(({ dataSort, contact, customer }: Iprops) => {
    const { filter, onRefresh, isShowFilter, setShowFilter } = useContext(ListMeetupContext) as ListMeetupContextType;
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const [isAdd, setAdd] = useState(false);
    return (
        <div className='w-full h-auto flex-none flex flex-row space-x-1 justify-between'>
            <div className="flex flex-row items-center space-x-2">
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={'Tìm kiếm'}
                        onChange={debounce((value) => {
                            if (value.target.value.length > 2) {
                                filter.query = value.target.value;
                                onRefresh()
                            }
                            if (!value.target.value) {
                                filter.query = undefined
                                onRefresh()
                            }
                        }, 1000)}
                    />
                </div>
                <ButtonBase
                    size="xs"
                    onClick={() => setAdd(true)}
                    label={t("add")!}
                    template="ActionBlueOutline"
                />
            </div>
            <div className='flex flex-row items-center'>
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
                        <button className='space-x-1 flex flex-row items-center'>
                            <ButtonIcon icon='sort-outline' size='small' />
                            <span className='text-lmd font-medium'>
                                {dataSort?.find((x) => x.key === filter.sort)?.label}
                            </span>
                            <IconBase icon='arrowdown' size={'16px'} />
                        </button>
                    </Dropdown>
                )}
                <ButtonIcon
                    icon={isShowFilter ? 'filter' : 'filter-outline'}
                    size='small'
                    onClick={() => {
                        setShowFilter(!isShowFilter);
                    }}
                />
            </div>
            <Modal open={isAdd}
                className="create-meetup-modal"
                footer={null}
            >
                <CreateMeetupProvider contact={contact} customer={customer}>
                    <CreateMeetupPopup onClose={() => setAdd(false)} />
                </CreateMeetupProvider>
            </Modal>
        </div >
    )
})