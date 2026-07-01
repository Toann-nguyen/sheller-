import { StatusWarehouse } from "core-assets";
import { AddressType, TypeAddressMeetup } from "core-model";
import { ListAddressMeetupContext, ListAddressMeetupContextType, ListAddressMeetupsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { FillterDefaultAddressMeetup } from "../detail-meetup/modal-list-address/filter-default-address-meetup";
import { ItemAddress } from "./item-address";
interface IProps {
    type: TypeAddressMeetup;
    lead_id?: number;
    setVisible: (value: boolean) => void;
    onCloseModal: (value: boolean) => void;
    customer_id?: number;

}

export const ListAddressMeetup = observer(({ type, lead_id, setVisible, onCloseModal, customer_id }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const dataSort = [
        {
            key: '+' + StatusWarehouse.name,
            label: t('nameAZ') || ''
        },
        {
            key: '-' + StatusWarehouse.name,
            label: t('nameZA') || ''
        }
    ];

    console.log('type', type)
    return <ListAddressMeetupsProvider
        type={type}
        lead_id={lead_id}
        customer_id={customer_id}>
        <BaseList2<AddressType, ListAddressMeetupContextType>
            filterDefault={<FillterDefaultAddressMeetup />}
            renderItem={(item, index) =>
                <ItemAddress setVisible={setVisible} onCloseModal={onCloseModal} key={index} item={item} />}
            context={ListAddressMeetupContext}
            label={t('location') || ''}
            dataSort={dataSort}
        />
    </ListAddressMeetupsProvider>
})

