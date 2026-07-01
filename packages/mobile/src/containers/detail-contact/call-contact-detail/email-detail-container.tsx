import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Colors, Fonts, fontStyles } from "app-assets";
import { DV_WIDTH } from 'app-common';
import { useStores } from "app-store";
import { MinLength } from "class-validator";
import { dataSuggest, hitSlop } from "core-assets";
import { ContactModel, CustomerModel } from "core-model";
import { CARE_FOR_TYPE, CARE_TYPE, ContactAPI, ICare } from "core-server";
import { observer, useLocalObservable } from 'mobx-react';
import { Input, Stack, TextArea, Toast } from "native-base";
import * as React from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { Alert, LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { SelectTemplateEmailUC } from "../../selection/select-template-email";
class SendEmail {
    email?: string;
    @MinLength(1, { message: 'Vui lòng nhập tiêu đề' })
    subject!: string;
    @MinLength(1, { message: 'Vui lòng nhập nội dung' })
    content!: string;
    // @MinLength(0, { message: 'Vui lòng nhập mục đích' })
    purpose!: string;
    template_email?: number;
    template_emaill_full?: any;
}
const resolver = classValidatorResolver(SendEmail)
interface IProps {
    detail?: ContactModel | CustomerModel;
    isCustomer?: boolean;
    close: () => void;
}
const EmailDetail = ({ detail, close, isCustomer }: IProps) => {
    const { control, handleSubmit, formState: { errors } } = useForm<SendEmail>({ resolver });
    const [emailSelect, setEmailSelect] = React.useState(detail?.email);
    const [selectSuggest, setSelectSuggest] = React.useState<string[]>([])
    let create = useLocalObservable(() => ({
        data: new SendEmail(),
        setData(data: SendEmail) {
            this.data = data
        }
    }))
    const onSelectTemplate = async () => {
        const uc = new SelectTemplateEmailUC();
        const res = await uc.process();
        if (res) {
            create.setData({
                ...create.data,
                template_email: res.id,
                template_emaill_full: res,

            })
        }
    }
    const onSubmit: SubmitHandler<SendEmail> = async (data) => {
        if ((data.purpose === undefined || data.purpose === "") && selectSuggest.length === 0) {
            Alert.alert('Thông báo', 'Vui lòng chọn mục đích')
            return;
        }
        let purpose = "";
        if (selectSuggest.length > 0) {
            purpose = selectSuggest.join(', ')
        }
        if (data.purpose) {
            purpose = purpose + ", " + data.purpose
        }

        let param: ICare = new ICare();

        param.care_type_id = CARE_TYPE.SEND_EMAIL;
        param.care_data!.receivers = [emailSelect || ""]
        if (isCustomer) {
            param.care_for_type = CARE_FOR_TYPE.CUSTOMER;
            param.customer_id = detail?.id;
        } else {
            param.care_for_type = CARE_FOR_TYPE.LEAD;
            param.lead_id = detail?.id;
        }
        param.care_data!.subject = data.subject;
        param.care_data!.content = data.content;
        param.purpose = purpose;
        param.care_data!.template_email = create.data.template_email;
        param.care_data!.template_emaill_full = create.data.template_emaill_full;
        const { uiStore } = useStores()
        uiStore.showLoading()
        const res = await ContactAPI.care(param)
        uiStore.hideLoading()
        if (res.Status) {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            close();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: "red.500", duration: 3000 })

        }
    }
    return (
        <View style={{
            backgroundColor: "rgba(0,0,0,0.4)", position: 'absolute', zIndex: 9999, flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end',
            width: '100%',
            height: '100%',
            top: 0, bottom: 0, right: 0, left: 0
        }}>
            <View style={styles.container}>
                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                    <TouchableOpacity onPress={close} style={{ width: 40 }}>
                        <Icon name="close" size={20} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                    <Text style={fontStyles.titleLarge}>Chăm sóc/Email</Text>
                    <View style={{ width: 40 }} />
                </Stack>
                <KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                    <Stack space={3} paddingX={3}>
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Gửi tới:</Text>
                            <Stack alignSelf={"flex-start"}>
                                {detail?.email &&
                                    <TouchableOpacity onPress={() => setEmailSelect(detail.email)}
                                        style={[detail.email === emailSelect ? styles.btnSuggestActive : styles.btnSuggest]}>
                                        <Text style={detail.email === emailSelect ? fontStyles.primary : fontStyles.txtNeutral2}>{detail.email}</Text>
                                    </TouchableOpacity>
                                }
                                {detail?.email2 &&
                                    <TouchableOpacity onPress={() => setEmailSelect(detail.email2)}
                                        style={[detail.email2 === emailSelect ? styles.btnSuggestActive : styles.btnSuggest]}>
                                        <Text style={detail.email2 === emailSelect ? fontStyles.primary : fontStyles.txtNeutral2}>{detail.email2}</Text>
                                    </TouchableOpacity>
                                }
                                {detail?.email3 &&
                                    <TouchableOpacity onPress={() => setEmailSelect(detail.email3)}
                                        style={[detail.email3 === emailSelect ? styles.btnSuggestActive : styles.btnSuggest]}>
                                        <Text style={detail.email3 === emailSelect ? fontStyles.primary : fontStyles.txtNeutral2}>{detail.email3}</Text>
                                    </TouchableOpacity>
                                }
                            </Stack>
                        </Stack>
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Chọn mẫu</Text>
                            <TouchableOpacity onPress={onSelectTemplate} style={{ borderWidth: 1, borderColor: Colors.neutral[3], flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={[styles.input, { padding: 4, color: Colors.neutral[1] }]}>
                                    {create.data.template_emaill_full ? create.data.template_emaill_full.name : "Chọn mẫu"}
                                </Text>
                                <Icon name='chevron-down-outline' size={16} color={Colors.neutral[1]} />
                            </TouchableOpacity>
                        </Stack>
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Tiêu đề</Text>
                            <Controller control={control} name='subject'
                                rules={{
                                    required: true,
                                }}
                                render={({ field: { onChange, onBlur, value } }) =>
                                    <Input placeholder="Nhập tiêu đề"
                                        style={styles.input}
                                        onChangeText={(value) => { onChange(value) }}
                                        value={value}
                                        placeholderTextColor={Colors.neutral[3]}
                                        variant="underlined"
                                        autoCorrect={false}
                                    />
                                }
                            />
                        </Stack>
                        {errors.subject && <Text style={styles.txtError}>{errors.subject.message}</Text>}
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Nội dung</Text>
                            <Controller control={control} name='content'
                                rules={{
                                    required: true,
                                }}
                                render={({ field: { onChange, onBlur, value } }) =>
                                    <TextArea
                                        autoCompleteType={null}
                                        autoCorrect={false}
                                        placeholder="Nhập nội dung"
                                        value={value}
                                        style={styles.input}
                                        onChangeText={(value) => { onChange(value) }}
                                        placeholderTextColor={Colors.neutral[3]}
                                    />
                                }
                            />
                        </Stack>
                        {errors.content && <Text style={styles.txtError}>{errors.content.message}</Text>}
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Mục đích</Text>
                            {selectSuggest.length > 0 &&
                                <Stack flexDirection={'row'} marginTop={2} flexWrap="wrap">
                                    {selectSuggest.map((item) =>
                                        <View style={{
                                            borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, borderColor: Colors.neutral[2],
                                            marginRight: 8, marginBottom: 8,
                                        }}>
                                            <Text style={fontStyles.sub}>{item}</Text>
                                            <TouchableOpacity hitSlop={hitSlop} style={{ position: 'absolute', right: -5, top: -5 }}
                                                onPress={() => {
                                                    LayoutAnimation.easeInEaseOut();
                                                    setSelectSuggest(selectSuggest.filter(x => x !== item))
                                                }}
                                            >
                                                <Icon name="close-circle" size={14} color={Colors.semantic[1]} />
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </Stack>
                            }
                            <Controller control={control} name='purpose'
                                rules={{
                                    required: true,
                                }}
                                render={({ field: { onChange, onBlur, value } }) =>
                                    <Input placeholder="Nhập mục đích"
                                        onChangeText={(value) => { onChange(value) }}
                                        value={value}
                                        style={styles.input}
                                        placeholderTextColor={Colors.neutral[3]}
                                        variant="underlined"
                                        autoCorrect={false}
                                    />
                                }
                            />
                        </Stack>
                        {errors.purpose && <Text style={styles.txtError}>{errors.purpose.message}</Text>}
                        <View style={styles.viewSuggest}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: DV_WIDTH * 1.1, marginTop: 8, }}>
                                    {dataSuggest.map((item, index) =>
                                        <TouchableOpacity key={index} style={styles.btnSuggest} onPress={() => {
                                            if (selectSuggest.length === 0 || selectSuggest.find(x => x !== item)) {
                                                LayoutAnimation.easeInEaseOut();
                                                setSelectSuggest([...selectSuggest, item])
                                            }

                                        }}>
                                            <Text style={fontStyles.sub} key={index}>{item}</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </ScrollView>
                        </View>
                    </Stack >
                </KeyboardAwareScrollView>
                <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.btnSubmit}>
                    <Text style={styles.txtSubmit}>Gửi Email</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}


export const EmailDetailContainer = observer(EmailDetail)

const styles = StyleSheet.create({
    container: {
        height: "80%",
        backgroundColor: '#fff',
    },
    tabHeader: {
        height: 35,
        backgroundColor: Colors.background.LightGray2,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        flexDirection: 'row',

    },
    txt: {
        fontSize: 14,
        color: Colors.neutral[2]
    },
    txtSub: {
        fontSize: 14,
        color: Colors.neutral[2]
    },
    txtError: {
        fontSize: 12,
        color: 'red',
        marginTop: 4
    },
    input: {
        fontSize: 14,
        fontFamily: Fonts.family.SFProDisplay
    },
    btnSuggest: {
        backgroundColor: Colors.background2[2],
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginRight: 8,
        marginBottom: 8,
        borderRadius: 4,
    },
    btnSuggestActive: {
        backgroundColor: Colors.primary[2],
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginRight: 8,
        marginBottom: 8,
        borderRadius: 4,
    },
    viewSuggest: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        height: 48,
        left: 12, right: 12,
        bottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        borderRadius: 4,
    },
    txtSubmit: {
        color: "#fff",
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 16,
    }
})