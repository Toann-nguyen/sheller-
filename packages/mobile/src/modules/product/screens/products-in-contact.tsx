import { Colors } from "app-assets";
import { BaseList, Default, IconBase, Search2 } from "app-component";
import { ContactModel, CustomerModel } from "core-model";
import { ListProductProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { Menu, Pressable } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemProductHome } from "../../../components/item-list";
import { BagItemContainer } from "../../../containers/products/bag-item-container";
import { SelectPricingOptionContainer } from "../../../containers/products/select-pricing-option";
import styles from "./styles/products";
interface IProps {
    navigation: any;
    route: any;
}
export const ProductsInContactScreen = observer(({ navigation, route }: IProps) => {
    let keywordParam = route.params?.keyword;

    const infoContact: ContactModel = route.params?.detail;
    const customer: CustomerModel = route.params?.customer;

    const [selectPriceOption, setSelectPricingOption] = React.useState(false)
    const [keyword, setKeyword] = React.useState(keywordParam);
    let provider = React.useMemo(() => {
        let p = new ListProductProvider(null);
        p.setFilter({
            ...p.filter,
            include: "children",
            is_not_variant: 1,
            is_active: 1,
            has_price: 1,
        })
        if (keywordParam) {
            p.filter.query = keywordParam;
        }
        return p;
    }, [keywordParam])

    const onSearch = debounce((value) => {
        setKeyword(value)
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    const onNavigate = (item) => {
        navigation.navigate('ProductDetailScreen', { item: item, infoContact: infoContact, customer: customer })
    }

    const renderRightMenu = () => {
        return <Menu
            backgroundColor={'#393C41'}
            p={1}
            trigger={triggerProps => {
                return <Pressable style={{ marginLeft: 12 }} accessibilityLabel="More options menu" {...triggerProps}>
                    <Icon name='ios-ellipsis-horizontal' size={24} />
                </Pressable>
            }}>
            <Menu.Item flexDirection={'row'} borderBottomWidth="1" marginX={2} borderColor="white"
                onPress={() => navigation.navigate('DetailContactScreen')}
            >
                <IconBase name="listcontact-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Trở về danh sách contact</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} marginX={2}>
                <IconBase name="share-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Chia sẻ</Text>
            </Menu.Item>
        </Menu>
    }

    const priceOption = () => {
        return <TouchableOpacity onPress={() => setSelectPricingOption(true)}>
            <IconBase name="pricing-outline" size={24} color={Colors.primary[1]} />
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <Default title={customer ? `${customer.fullname}` : `${infoContact?.fullname}`} priceOption={priceOption} leftButton rightButton={renderRightMenu} />
            <KeyboardAwareScrollView bounces={false} contentContainerStyle={{
                flex: 1,
                width: '100%',
                height: '100%',
            }}>
                <Search2 onChange={(value) => onSearch(value)} keywordSearch={keyword} showScan />
                {/* <SortProductContainer /> */}
                <BaseList dataProvider={provider}
                    renderItem={({ item }) =>
                        <ItemProductHome item={item}
                            contact={infoContact}
                            customer={customer}
                            onNavigate={() => onNavigate(item)}
                            navigation={navigation}

                        />
                    }
                />
                {selectPriceOption &&
                    <SelectPricingOptionContainer isVisible={selectPriceOption} onClose={() => setSelectPricingOption(false)} contact={infoContact} customer={customer} />
                }
            </KeyboardAwareScrollView>
            <BagItemContainer data={infoContact} navigation={navigation} customer={customer} />
        </View>
    );
})