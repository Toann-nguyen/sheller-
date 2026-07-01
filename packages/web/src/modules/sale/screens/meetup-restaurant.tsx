import { StatusSortContact } from "core-assets";
import { AddressType } from "core-model";
import { MeetupRestaurantContext, MeetupRestaurantContextType, MeetupRestaurantProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { CreateMeetupRestaurant } from "../containers/meetup-restaurant/create-meetup-restaurant";
import { FilterMeetupRestaurant } from "../containers/meetup-restaurant/filter";
import { MeetupRestaurantHeaderContainer } from "../containers/meetup-restaurant/header";
import { ItemMeetupRestaurant } from "../containers/meetup-restaurant/item";

export const MeetupRestaurantScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("meetup-restaurant")
    const dataSort = [
        {
            key: '-' + StatusSortContact.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortContact.created_at,
            label: t('created_at_old') || ''
        },
    ];
    return (<MeetupRestaurantProvider>
        <BaseList2<AddressType, MeetupRestaurantContextType>
            filterDefault={<FilterMeetupRestaurant />}
            header={<MeetupRestaurantHeaderContainer context={MeetupRestaurantContext} />}
            create={<CreateMeetupRestaurant context={MeetupRestaurantContext} />}
            renderItem={(item, index) => <ItemMeetupRestaurant key={index} item={item} context={MeetupRestaurantContext} />}
            context={MeetupRestaurantContext}
            dataSort={dataSort}
            label={t('label') || ''}
        />
    </MeetupRestaurantProvider>)
})