import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Colors, Fonts } from "app-assets";
import { isNullOrEmpty } from "app-common";
import { Default, TextError } from "app-component";
import { useStores } from "app-store";
import { IsEmail, IsOptional, isPhoneNumber, IsPhoneNumber, IsString, MinLength } from "class-validator";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Radio, Stack, Toast } from "native-base";
import * as React from 'react';
import { Controller, useForm } from "react-hook-form";
import { DeviceEventEmitter, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import styles from "./styles/detail-contact-update-info";

const data_gender = [
    { value: 1, label: 'Nam' },
    { value: 0, label: 'Nữ' },
    { value: 2, label: 'Khác' }
]

const data_languages = [
    { value: 0, label: 'Tiếng Việt' },
    { value: 1, label: 'English' },
    { value: 2, label: 'Japanese' },
    { value: 3, label: 'Khác' }
]


class UpdateInfo {
    id?: number;
    @MinLength(1, { message: 'Vui lòng nhập họ tên' })
    firstname!: string;
    @IsString()
    @IsEmail({ message: 'Vui lòng nhập đúng định dạng email' })
    @MinLength(1, { message: 'Vui lòng nhập email' })
    email?: string = '';
    // @ValidateIf((o, value) => o.email !== value && !o.email2)
    @IsOptional()
    // @IsEmail({ message: 'Vui lòng nhập đúng định dạng email' })
    email2?: string = '';
    @IsOptional()
    // @IsEmail({ message: 'Vui lòng nhập đúng định dạng email' })
    // @MinLength(0, { message: 'Vui lòng nhập email' })
    // @ValidateIf(e => e.email3 !== '')
    email3?: string = '';
    email4?: string;
    email5?: string;
    gender: number = 0;
    // @IsPhoneNumber("VN", { message: 'Vui lòng nhập đúng số điện thoại' })
    @MinLength(1, { message: 'Vui lòng nhập số điện thoại' })
    phone_number!: string;
    @IsPhoneNumber("VN", { message: 'Vui lòng nhập đúng số điện thoại' })
    @IsOptional()
    phone_number2?: string;
    @IsPhoneNumber("VN", { message: 'Vui lòng nhập đúng số điện thoại' })
    @IsOptional()
    phone_number3?: string;
    phone_number4?: string;
    phone_number5?: string;
    dob?: string;
    age_group?: string;
    address?: string;
    province?: string;
    source?: any;
    interested_products?: any;
    product_name?: string;
    state?: number;
    language?: number;
    company?: string;
    position?: string;
    note?: string;
    callback_at?: any;
    imported_at?: string;
    order_qty?: string;
    created_at?: string;
}
const resolver = classValidatorResolver(UpdateInfo)

interface IProps {
    navigation: any;
    route: any;
}
export const DetailContactUpdateInfoScreen = observer(({ navigation, route }: IProps) => {
    let data: UpdateInfo = route.params?.infoContact;
    const { control, handleSubmit, formState: { errors } } = useForm<UpdateInfo>({
        resolver, defaultValues: { ...data }

    });
    const { uiStore } = useStores();

    const onSave = async (inputData: UpdateInfo) => {
        if (inputData.phone_number.length > 3 && !isPhoneNumber(inputData.phone_number, "VN")) {
            // errors.phone_number!.message = 'Vui lòng nhập đúng số điện thoại';
            Toast.show({ title: "Vui lòng nhập đúng số điện thoại", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return;
        }
        if (inputData.email?.toLocaleLowerCase().trim() === inputData.email2?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Email 1 và email 2 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })

            return
        }
        if (inputData.email?.toLocaleLowerCase().trim() === inputData.email3?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Email 1 và email 3 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return
        }

        if (inputData.email2 && inputData.email3 && inputData.email2?.toLocaleLowerCase().trim() === inputData.email3?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Email 2 và email 3 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return
        }

        if (inputData.phone_number?.toLocaleLowerCase().trim() === inputData.phone_number2?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Sđt 1 và sđt 2 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return
        }
        if (inputData.phone_number2?.toLocaleLowerCase().trim() === inputData.phone_number?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Sđt 1 và sđt 3 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return
        }

        if (inputData.phone_number2 && inputData.phone_number3 && inputData.phone_number2?.toLocaleLowerCase().trim() === inputData.phone_number3?.toLocaleLowerCase().trim()) {
            Toast.show({ title: "Sđt 2 và sđt 3 không được trùng nhau", placement: "top", backgroundColor: "red.500", duration: 3000 })
            return
        }

        let param = {
            ...inputData
        }
        uiStore.showLoading()
        const res = await ContactAPI.updateContact(data.id!, param);
        uiStore.hideLoading()
        if (res.Status) {
            Toast.show({ title: "Cập nhật thông tin thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshDetail')
            navigation.goBack();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: "red.500", duration: 3000 })
        }
    }

    return (
        <View style={styles.container}>
            <Default title="Cập nhật thông tin contact" leftButton 
            // rightButton={RenderRightButton}
            />
            <KeyboardAwareScrollView

                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 100
                }}
            >
                <Stack space={4} padding={4}>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Tên(*):</Text>
                        <Controller
                            control={control}
                            name='firstname'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập tên"
                                    variant={'underlined'}
                                    borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                        <TextError message={errors.firstname?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Email 1(Mặc định*):</Text>
                        <Controller
                            control={control}
                            name='email'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập email"
                                    variant={'underlined'}
                                    borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="email-address"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                        <TextError message={errors.email?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Email 2:</Text>
                        <Controller
                            control={control}
                            name='email2'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input
                                    defaultValue={value}
                                    placeholder="Nhập email"
                                    variant={'underlined'}
                                    placeholderTextColor={Colors.neutral[3]}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="email-address"
                                    style={styles.input}
                                />
                            }
                        />
                        <TextError message={errors.email2?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Email 3:</Text>
                        <Controller
                            control={control}
                            name='email3'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập email"
                                    variant={'underlined'}
                                    placeholderTextColor={Colors.neutral[3]}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    style={styles.input}
                                />
                            }
                        />
                        <TextError message={errors.email3?.message} />
                    </Stack>

                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Số điện thoại 1(Mặc định*):</Text>
                        <Controller
                            control={control}
                            name='phone_number'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập sđt"
                                    variant={'underlined'}
                                    borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                        <TextError message={errors.phone_number?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Số điện thoại 2:</Text>
                        <Controller
                            control={control}
                            name='phone_number2'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập sđt"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                        <TextError message={errors.phone_number2?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Số điện thoại 3:</Text>
                        <Controller
                            control={control}
                            name='phone_number3'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập sđt"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                        <TextError message={errors.phone_number3?.message} />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Địa chỉ:</Text>
                        <Controller
                            control={control}
                            name='address'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập địa chỉ"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Công ty:</Text>
                        <Controller
                            control={control}
                            name='company'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập công ty"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Chức vụ:</Text>
                        <Controller
                            control={control}
                            name='position'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập chức vụ"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Tuổi:</Text>
                        <Controller
                            control={control}
                            name='age_group'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập tuổi"
                                    variant={'underlined'}
                                    // borderColor={isNullOrEmpty(value) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    keyboardType="number-pad"
                                    style={styles.input}
                                    placeholderTextColor={Colors.neutral[3]}
                                />
                            }
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Giới tính:</Text>
                        <Controller
                            control={control}
                            name='gender'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Radio.Group name="gender" defaultValue={String(value)} onChange={(value) => {
                                    onChange(value)
                                }}>
                                    <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"}>
                                        {data_gender.map((item) =>
                                            <Radio value={String(item.value)} size="sm" colorScheme="green">
                                                <Text style={[styles.input, { marginRight: 16, }]}>{item.label}</Text>
                                            </Radio>
                                        )}
                                    </Stack>
                                </Radio.Group>
                            } />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Ngôn ngữ:</Text>
                        <Controller
                            control={control}
                            name='language'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Radio.Group name="language" onChange={(value) => onChange(Number(value))}>
                                    <Stack flexDirection={'row'} flexWrap="wrap">
                                        {data_languages.map((item) =>
                                            <Radio value={String(item.value)} size="sm" marginTop={2} colorScheme="green">
                                                <Text style={[styles.input, { marginRight: 16, marginTop: 8 }]}>{item.label}</Text>
                                            </Radio>
                                        )}
                                    </Stack>
                                </Radio.Group>
                            } />
                    </Stack>
                    <Stack space={2}>
                        <Text style={styles.txtLabel}>Ghi chú:</Text>
                        <Controller
                            control={control}
                            name='note'
                            render={({ field: { onChange, onBlur, value } }) =>
                                <Input defaultValue={value} placeholder="Nhập ghi chú"
                                    variant={'underlined'}
                                    placeholderTextColor={Colors.neutral[3]}
                                    // borderColor={isNullOrEmpty(contact?.address) ? "red.500" : 'gray.400'}
                                    onChangeText={(value) => onChange(value)}
                                    style={styles.input}
                                />

                            } />
                    </Stack>
                </Stack>
            </KeyboardAwareScrollView>
            <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12, backgroundColor: '#fff', paddingBottom: 20 }}>
                <TouchableOpacity onPress={handleSubmit(onSave)}
                    style={{ width: '100%', height: 48, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1], borderRadius: 4 }}>
                    <Text style={{ fontFamily: Fonts.family.SFProDisplay, fontSize: 16, fontWeight: '600', color: '#fff' }}>Cập nhật</Text>
                </TouchableOpacity>
            </View>
        </View >
    );
})