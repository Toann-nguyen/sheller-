import { Colors } from "app-assets";
import { DV_WIDTH } from "app-common";
import { Default, Hr } from "app-component";
import { observer } from "mobx-react";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/promo";

interface IProps {
    navigation: any;
    route: any;
}
export const PromoScreen = observer(({ navigation, route }: IProps) => {
    const [input, setInput] = React.useState<string>("")
    return (
        <View style={styles.container}>
            <Default leftButton title="Khuyến mãi của ORes" />
            <Stack style={styles.viewInput}>
                <Input style={styles.inputPromo} width={(DV_WIDTH - 36) * 5 / 6} value={input} onChangeText={(value) => setInput(value)}
                    placeholder="Nhập mã khuyến mãi" placeholderTextColor={Colors.neutral[2]}
                />
                <TouchableOpacity style={[styles.btnApply, { backgroundColor: input.trim().length > 0 ? Colors.primary[1] : Colors.neutral[3] }]}>
                    <Text style={styles.txtApply}>Áp dụng</Text >
                </TouchableOpacity>
            </Stack>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 70 }}>
                <Hr style={{ height: 8, backgroundColor: Colors.background2[1] }} />
                <Stack padding={3} space={3}>
                    <Stack style={styles.viewTitle}>
                        <Text style={styles.txtTitle}>Mã giảm giá</Text>
                        <Text style={styles.txtTitleSub}>Áp dụng tối đa: 1</Text>
                    </Stack>
                    {[1, 2, 3, 4, 5, 6].map((item, index) =>
                        <Stack style={styles.item}>
                            <View style={styles.viewItemLeft}>
                                <Text style={styles.txtApply}>ORes</Text>
                            </View>
                            <View style={{ borderWidth: 1, height: '100%', borderStyle: 'dashed', borderColor: Colors.background2[3] }} />
                            <Stack justifyContent={"space-between"} margin={3} flex={1}>
                                <View>
                                    <Text style={styles.txtTitle}>Mã ABC1 - Giảm 100k</Text>
                                    <Text style={styles.txtSub}>Cho đơn từ 1tr</Text>
                                </View>
                                <Text style={styles.txtSub}>HSD: 30/10/2022</Text>
                            </Stack>
                            <Icon name="ellipse-outline" size={20} color={Colors.neutral[2]} />
                        </Stack>
                    )}
                </Stack>
                <Stack padding={3} space={3}>
                    <Stack style={styles.viewTitle}>
                        <Text style={styles.txtTitle}>Mã giảm giá</Text>
                        <Text style={styles.txtTitleSub}>Áp dụng tối đa: 1</Text>
                    </Stack>
                    {[1, 2, 3, 4, 5, 6].map((item, index) =>
                        <Stack style={styles.item} key={index}>
                            <View style={styles.viewItemLeft}>
                                <Text style={styles.txtApply}>ORes</Text>
                            </View>
                            <View style={{ borderWidth: 1, height: '100%', borderStyle: 'dashed', borderColor: Colors.background2[3] }} />

                            <Stack justifyContent={"space-between"} margin={3} flex={1}>
                                <View>
                                    <Text style={styles.txtTitle}>Mã ABC1 - Giảm 100k</Text>
                                    <Text style={styles.txtSub}>Cho đơn từ 1tr</Text>
                                </View>
                                <Text style={styles.txtSub}>HSD: 30/10/2022</Text>
                            </Stack>
                            <Icon name="ellipse-outline" size={20} color={Colors.neutral[2]} />
                        </Stack>
                    )}
                </Stack>
            </ScrollView>
            <View style={styles.viewBottom}>
                <TouchableOpacity onPress={() => { }}
                    style={styles.btnSubmit}>
                    <Text style={styles.txtSubmit}>Đồng ý</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
})