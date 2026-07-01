import { getColorFromId } from 'core-common';
import { useRequestCareOfflinesContext } from 'core-modules';
import { CustomerCareOfflineExtendModel } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DatePickerAnt, IconBase } from 'web-components';

interface IProps {
}
export const ListSaleCareCustomer = observer(({ }: IProps) => {
    const { data } = useRequestCareOfflinesContext();
    return (
        <div className='flex-none h-[400px] w-full overflow-y-auto'>
            {data?.sales.map((item, index) =>
                <ItemSaleCare item={item} key={index} />
            )}
            <ItemContactNotAssign />
        </div>
    );
});

const ItemContactNotAssign = observer(({ }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_request_care_offline' });
    const { data } = useRequestCareOfflinesContext();
    let dataCustomer = data?.customers.filter(x => !x.assign_to_id);
    const renderSale = () => {
        return <div className=''>
            {dataCustomer?.map((obj, i) =>
                <ItemCustomer obj={obj} key={i} disabled />
            )}
        </div>
    }
    if (dataCustomer?.length === 0) return <div />
    return <div className=''>
        <div className=''>
            <div className='h-[56px] bg-gray-100 flex-none flex flex-row space-x-2 px-3 py-2 items-center'>
                <span className='text-lmd font-medium'>{t("contact_not_assign")}</span>
            </div>
        </div>
        {renderSale()}
    </div>
})

const ItemSaleCare = observer(({ item }) => {
    const { data } = useRequestCareOfflinesContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_request_care_offline' });

    let dataCustomer = data?.customers.filter(x => x.assign_to_id === item.id);
    const renderSale = () => {
        return <div className=''>
            {dataCustomer?.map((obj, i) =>
                <ItemCustomer obj={obj} key={i} />

            )}
        </div>
    }

    return <div>
        <div className=''>
            <div className='h-[56px] bg-gray-100 flex-none flex flex-row space-x-2 px-3 py-2 items-center'>
                <div style={{ backgroundColor: getColorFromId(item.id!) }}
                    className='w-10 h-10 text-white flex-none rounded-full justify-center items-center flex'>
                    <span className='text-[28px]'>{item.fullname.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <span className='text-llg font-medium'>{item.fullname} {item.username ? `(${item.username})` : ""}</span>
            </div>
        </div>
        {renderSale()}
    </div>
})

const ItemCustomer = observer(({ obj, disabled }: { obj: CustomerCareOfflineExtendModel, disabled?: boolean }) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_request_care_offline' });
    return <div className='h-[60px] border-b px-3 py-2 flex flex-row justify-between'>
        <div className='w-2/5 flex flex-col'>
            <div className='space-x-2'>
                <span className='font-medium'>{obj.fullname}</span>
                <span className=''>({moment(obj.created_at, "YYYY/MM/DD HH:mm:ss").format('DD/MM/YYYY')})</span>
            </div>
            <div className='flex flex-row space-x-5 items-center'>
                {obj.phone_number &&
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='call-outline' size={12} color={Colors.gray[700]} />
                        <span className='text-gray-700'>{obj.phone_number}</span>
                    </div>
                }
                {obj.email &&
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='mail-outline' size={12} color={Colors.gray[700]} />
                        <span className='text-gray-700'>{obj.email}</span>
                    </div>
                }
            </div>
        </div>
        {!disabled &&
            <div className='w-3/5 flex space-x-6 flex-row items-center'>
                <div className='flex flex-row w-[200px] flex-none'>
                    <DatePickerAnt format={'HH:mm DD/MM'}
                        clearIcon={false}
                        value={obj.startTime}
                        onChange={(date) => { obj.startTime = moment(date) }}
                    />
                    <span>-</span>
                    <DatePickerAnt format={'HH:mm DD/MM'}
                        clearIcon={false}
                        value={obj.endTime}
                        onChange={(date) => { obj.endTime = moment(date) }}
                    />
                </div>
                <input placeholder={t("purpose")!}
                    className='focus:outline-none border-b bg-transparent w-full'
                    value={obj.purpose}
                    onChange={(e) => { obj.purpose = e.target.value }}
                />
                <button>
                    <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                </button>
            </div>
        }
    </div >
})