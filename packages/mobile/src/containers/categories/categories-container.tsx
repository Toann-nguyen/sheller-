import { Colors } from "app-assets";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Text } from 'native-base';
import * as React from 'react';
import { FlatList, ScrollView, TouchableOpacity, View } from "react-native";
import { ImageView } from "../../components";
import styles from "./styles/caetgories-container";

interface IProps {
    navigation: any;
    onNavigate: (value) => void;
}
export const CategoriesContainer = observer(({ navigation, onNavigate }: IProps) => {
    const { cacheStore } = useCoreStores();
    const [cateActive, setCateActive] = React.useState<any>(cacheStore.categories[0]);
    return (
        <View style={styles.container}>
            <FlatList
                style={styles.listMenu}
                showsVerticalScrollIndicator={false}
                data={cacheStore.categories}
                renderItem={({ item }) =>
                    <TouchableOpacity onPress={() => { setCateActive(item) }}
                        style={[styles.itemMenu, cateActive?.id === item.id && { backgroundColor: Colors.primary[2] }]}
                    >
                        <Text style={[styles.txtItemMenu,
                        cateActive?.id === item.id && {
                            color: Colors.primary[1],
                            fontWeight: '700'
                        }]}>{item.name}</Text>
                    </TouchableOpacity>
                }
            />
            <ScrollView style={styles.subMenu} showsVerticalScrollIndicator={false}>
                {cateActive?.children && cateActive?.children.map((item, index) =>
                    <View key={index} style={styles.itemSubMenu}>
                        <Text style={styles.txtSubMenu}>{item.name}</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                            {item?.children && item?.children.map((obj, index2) =>
                                <View style={{ width: '33%' }}>
                                    <TouchableOpacity key={index2} style={styles.itemSubMenu1} onPress={() => onNavigate(obj.name)}>
                                        <ImageView id={obj.image_ids[0]}
                                            style={styles.imgSubMenu}
                                        />
                                        <Text style={styles.txtSubMenu1}>{obj.name}</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    </View>
                )}
            </ScrollView>
        </View>
    );
})