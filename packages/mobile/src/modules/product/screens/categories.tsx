import { Colors } from "app-assets";
import { Default, IconBase, Search2 } from "app-component";
import { observer } from "mobx-react";
import { Menu, Pressable } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { ModalMultiBag } from "../../../containers/bag/modal-multi-bag";
import { CategoriesContainer } from "../../../containers/categories/categories-container";
import styles from "./styles/categories";
interface IProps {
    navigation: any,
    route: any
}
export const CategoriesScreen = observer(({ navigation, route }: IProps) => {
    const [keyword, setKeyword] = React.useState();
    const refBag = React.useRef<any>(null);

    const onNavigate = (keyword) => {
        navigation.navigate('ProductsScreen', { keyword: keyword })
    }

    const onSearch = () => {
        navigation.navigate('ProductsScreen', { keyword: keyword })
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
            // onPress={() => navigation.navigate('DetailContactScreen')}
            >
                <IconBase name="listcontact-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Trở về danh sách</Text>
            </Menu.Item>
            <Menu.Item flexDirection={'row'} marginX={2}>
                <IconBase name="share-outline" size={16} color="#fff" />
                <Text style={{ fontSize: 12, marginLeft: 8, color: '#fff' }}>Chia sẻ</Text>
            </Menu.Item>
        </Menu>
    }

    const priceOption = () => {
        return <TouchableOpacity onPress={() => refBag.current.open()}>
            <IconBase name="multicart-outline" size={24} color={Colors.primary[1]} />
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <Default title="Mua hàng" priceOption={priceOption}
            // rightButton={renderRightMenu} 
            />
            <KeyboardAwareScrollView
                bounces={false}
                contentContainerStyle={{
                    flex: 1,
                    width: '100%',
                    height: '100%',
                }}
            >
                <Search2 onChange={(value) => { setKeyword(value) }} onSearch={onSearch} showScan />
                <CategoriesContainer navigation={navigation} onNavigate={onNavigate} />
            </KeyboardAwareScrollView>
            <ModalMultiBag ref={refBag} />
        </View>
    );
})