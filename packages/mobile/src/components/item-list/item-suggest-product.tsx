import { Colors, Fonts } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY } from "core-assets";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
const width = Dimensions.get('window').width;

interface IProps {
}
export const ItemSuggestProduct = observer(({ }: IProps) => {
    return (
        <View style={styles.container}>
            <Image style={styles.image}
                source={{ uri: 'https://mshoagiaotiep.com/uploads/images/userfiles/2020/08/lotrinhkhtructuyen.png' }} />
            <View style={styles.viewContent}>
                <Text numberOfLines={2} style={styles.txtName}>Khoá học tiếng Anh cho người mất gốc</Text>
                <Text style={styles.txtPrice}>{currencyFormat(1000000)} {CURRENCY_MONEY.VND}</Text>
            </View>
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        width: 90,
        marginRight: 12,
    },
    viewContent: {
        flex: 1,
        marginTop: 4,
    },
    txtName: {
        fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500'
    },
    image: {
        width: 90,
        height: 90,
        resizeMode: 'cover',
        borderRadius: 4,
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    txtPrice: {
        fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1]
    }
})