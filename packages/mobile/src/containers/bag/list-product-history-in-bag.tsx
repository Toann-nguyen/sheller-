import { BaseList } from "app-component";
import { ContactModel, CustomerModel } from "core-model";
import { ListHistoryProductOrderProvider } from "core-modules";
import { observer } from "mobx-react";
import * as React from 'react';
import { View } from "react-native";
import { ItemProductHome } from "../../components/item-list";
import styles from "./styles/list-product-history-in-bag";
interface IProps {
    navigation: any;
    infoContact: ContactModel;
    customer?: CustomerModel;
}
export const ListHistoryProductOrder = observer(({ navigation, infoContact, customer }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListHistoryProductOrderProvider();
        if (infoContact) {
            p.setFilter({ lead_id: infoContact?.id })
        } else {
            p.setFilter({ customer_id: customer?.id })
        }
        return p;
    }, [infoContact, customer])

    const onNavigate = (item) => {
        navigation.navigate('ProductDetailScreen', { item: item, infoContact, customer })
    }

    return (
        <View style={styles.container}>
            <BaseList dataProvider={provider}
                contentContainerStyle={{ paddingBottom: 200 }}
                titleNotData="Bạn không có sản phẩm mua gần đây"
                renderItem={({ item }) =>
                    <ItemProductHome item={item}
                        onNavigate={() => onNavigate(item)}
                        navigation={navigation}
                        contact={infoContact}
                    />
                }
            />
        </View>
    );
})
