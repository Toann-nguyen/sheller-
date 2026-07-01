import { Modal } from 'antd';
import { AddressType, TypeAddressMeetup } from 'core-model';
import { CreateAddressMeetupProvider, useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase, Toast } from 'web-components';
import { ModalMeetupAddAddress } from '../detail-meetup/modal-meetup-add-address/modal-meetup-add-address';
import { ModalListAddress } from './modal-list-address';

interface IProps {
    customer_id?: number,
    lead_id?: number,
    isVisible: boolean,
    setVisible: (value) => void;
}

export const MeetupSelectAddress = observer(forwardRef(({ customer_id, lead_id, isVisible, setVisible }: IProps, ref) => {
    const { data, setItemUpdateAddress, itemUpdateAddress, refreshDataAddress } = useCreateMeetupContext();
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const [showList, setShowList] = useState(false)

    const openList = () => {
        setShowList(true)
    }
    useImperativeHandle(ref, () => ({
        openList,
    }));



    const onUpdate = (item) => {
        setItemUpdateAddress(item)
        setVisible(true)
    }

    const onSetAddress = async (item: AddressType) => {
        data!.address_meetup = {
            address_name: item.address_name,
            address_type: item.type,
            address_specific: item.address,
            province: item.province,
            province_gso_id: item.province_gso_id,
            district: item.district,
            district_gso_id: item.district_gso_id,
            ward: item.ward,
            ward_gso_id: item.ward_gso_id,
            address: item.address,
            lat: item.lat,
            lng: item.lng
        };
    }


    return (
        <div className="mt-3 pb-20 space-y-2">
            <div className="flex flex-row items-center space-x-1">
                <span className="font-medium text-llg text-gray-900">{t("suggest_address")}</span>
                {data?.list_address && data?.list_address!.length > 3 &&
                    <button
                        onClick={() => {

                            if (!data.contact || data.customer) {
                                Toast(t("please_select_contact_or_customer")!, "error");
                                return;
                            }
                            setShowList(true);
                        }}
                        className=' py-5 text-llg text-blue-400'>({t("address_other")})
                    </button>
                }
            </div>
            <div>
                {data?.list_address && data.list_address!.slice(0, 3).map((item, index) =>
                    <div
                        className=' w-full group2  flex flex-row justify-between items-center py-2 border-b'
                        key={index}>
                        <div className=' w-1/3 flex flex-col items-start'>
                            <span className='font-medium text-gray-900 mb-2'>{item.address_name}</span>
                            <span className='text-gray-700 mb-1'>{item.address && item.address}</span>
                            <span className='text-gray-700'>{item.ward && item.ward}, {item.district && item.district}, {item.province && item.province}</span>
                        </div>
                        <div className=' self-start '>
                            <div className=' border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
                                <IconBase icon='company-outline' size={16} color={"currentColor"} />
                                <span className=''>
                                    {item.type === TypeAddressMeetup.OFFICE && t("office")}
                                    {item.type === TypeAddressMeetup.HOME && t("home")}
                                    {item.type === TypeAddressMeetup.OTHER && t("other")}
                                    {item.type === TypeAddressMeetup.COFFEE_RESTAURANT && t("coffee_restaurant")}
                                </span>
                            </div>
                        </div>

                        <div className='w-1/5 justify-center group2-hover:visible group2-focus-within:visible invisible flex flex-row gap-x-7'>
                            <button
                                onClick={() => { onSetAddress(item) }}
                                className=' self-start hover:bg-blue-600 hover:text-white rounded text-blue-600 py-2 px-3 border border-blue-600'>{t("meet_here")}</button>
                            <button
                                onClick={() => { onUpdate(item) }}
                                className=' text-blue-400 text-end'>{t("update")}</button>

                        </div>
                    </div>
                )}
                {data?.list_address && data.list_address!.length > 3 &&
                    <button
                        onClick={() => {
                            if (!data.contact || data.customer) {
                                Toast(t("please_select_contact_or_customer")!, "error");
                                return;
                            }
                            setShowList(true);
                        }}
                        className=' py-5 text-llg text-blue-400'>{t("address_other")}
                    </button>
                }
            </div>
            {isVisible &&
                <Modal open={isVisible}
                    className='ant-meetup-add-address'
                    footer={null}
                    closeIcon={false}
                    closable={false}
                >
                    <CreateAddressMeetupProvider itemUpdateAddress={itemUpdateAddress}>
                        <ModalMeetupAddAddress
                            onCloseModal={() => { setVisible(false); }}
                            customer_id={customer_id}
                            lead_id={lead_id}
                            itemUpdateAddress={itemUpdateAddress}
                            setItemUpdateAddress={setItemUpdateAddress}
                            fetchData={() => { refreshDataAddress() }} />
                    </CreateAddressMeetupProvider>
                </Modal>
            }
            {showList &&
                <Modal open={showList}
                    className='ant-list-address'
                    footer={null}
                    closeIcon={false}
                    closable={false}
                >
                    <ModalListAddress
                        lead_id={lead_id}
                        customer_id={customer_id}
                        setVisible={setVisible}
                        onCloseModal={setShowList} />
                </Modal>}

        </div>
    );
}));