import { BaseList } from "app-component";
import { ContactModel, CustomerModel } from "core-model";
import { ListWishlishProductProvider } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import * as React from 'react';
import { DeviceEventEmitter, View } from "react-native";
import { ItemProductHome } from "../../components/item-list";
import styles from "./styles/list-favouries-in-bag";
interface IProps {
    navigation: any;
    infoContact: ContactModel;
    customer?: CustomerModel;
}
export const ListFavouriesProductOrder = observer(({ navigation, customer, infoContact }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListWishlishProductProvider();
        // if (infoContact) {
        //     p.setFilter({ lead_id: infoContact?.id })
        // } else {
        //     p.setFilter({ customer_id: customer?.id })
        // }
        return p;
    }, [])

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshWishList", ({ type, id }) => {
            if (type === 'REMOVE') {
                provider.data = provider.data.filter(x => x.id !== id);
            } else {
                provider.refreshData()
            }

        })
        return () => {
            eventRefresh.remove()
        }
    }, [])

    React.useMemo(async () => {
        const { userStore } = useCoreStores()

        if (infoContact) {
            provider.setFilter({ lead_id: infoContact?.id, is_get_all: 1 })
        } else {
            provider.setFilter({ customer_id: customer?.id, is_get_all: 1 })
        }
        await provider.refreshData();
        if (provider.data.length > 0) {
            if (customer) {
                userStore.users_customer_products_wishlist.set(customer?.id!, provider.data.map(x => x.id))
            }
            if (infoContact) {
                userStore.users_products_wishlist.set(infoContact?.id!, provider.data.map(x => x.id))
            }
        }
    }, [customer, infoContact, provider])

    const onNavigate = (item) => {
        navigation.navigate('ProductDetailScreen', { item: item, customer, infoContact })
    }

    return (
        <View style={styles.container}>
            <BaseList dataProvider={provider}
                contentContainerStyle={{ paddingBottom: 200 }}
                titleNotData="Bạn không có sản phẩm quan tâm"
                renderItem={({ item }) =>
                    <ItemProductHome item={item}
                        onNavigate={() => onNavigate(item)}
                        navigation={navigation}
                        contact={infoContact}
                        customer={customer}
                    />
                }
            />
        </View>
    );
})
