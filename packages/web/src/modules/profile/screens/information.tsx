import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Modal } from "antd";
import { IsDefined, IsEmail, IsNotEmpty, IsNumber, IsPhoneNumber, IsString } from "class-validator";
import { Controller, useForm } from "core-common";
import { UploadFileCase } from "core-modules";
import { UserAPI } from "core-server";
import { IProfile, useCoreStores } from "core-store";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { UploadAvatar } from "src/based/components/custom/upload-avatar";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { hideLoading, showLoading, uploadProcessService } from "web-common";
import { ButtonBase, DateLabel, IconBase, InputLabel, RadioGroup, Toast } from "web-components";
import { ChangePasswordProfileModal } from "../containers/change-password-profile/changes-password-profile-modal/change-password-profile-modal";
class InformationObject {
    @IsDefined()
    avatar?: any;
    @IsString()
    @IsNotEmpty({ message: 'err_fullname' })
    fullname?: string;
    @IsString()
    username?: string;
    @IsNumber()
    @IsNotEmpty({ message: 'err_gender' })
    gender?: number;
    @IsString()
    @IsNotEmpty({ message: 'err_dob' })
    dob?: string;
    @IsEmail({}, { message: 'err_email' })
    email?: string;
    @IsPhoneNumber("VN", { message: "err_phone" })
    phone_number?: string;
    @IsString()
    @IsNotEmpty({ message: 'err_address' })
    address?: string;
}

const resolver = classValidatorResolver(InformationObject)

export const InformationScreen = () => {
    const [t, i18n, ready] = useTranslation('profile', { keyPrefix: "update_information" });
    const { sessionStore } = useCoreStores();
    const [profile, setProfile] = useState<IProfile | undefined>(sessionStore.profile);
    const [isOpen, setOpen] = useState(false)
    const { control, check, formState: { errors }, clearError } = useForm<InformationObject>({
        defaultData: profile,
        validateOnBlur: true,
        resolver
    })

    function dataURLtoFile(dataurl, filename) {
        var arr = dataurl.split(','),
            mime = arr[0].match(/:(.*?);/)[1],
            bstr = atob(arr[arr.length - 1]),
            n = bstr.length,
            u8arr = new Uint8Array(n);
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new File([u8arr], filename, { type: mime });
    }

    const readFile = async (file) => {
        if (file) {
            let uc = new UploadFileCase(file, file.name);
            let res = await uploadProcessService.doJob(uc, true)
            return res;
        }
    }

    const onSave = async () => {
        try {
            let isCheck = await check()
            if (!isCheck) {
                return;
            }
            let avatar: any = profile?.avatar;
            showLoading()
            let avatar_image_id = profile?.avatar_image_id;
            if (avatar?.startsWith("data:")) {
                avatar = await dataURLtoFile(profile?.avatar, v4());
                let resAvatar = await readFile(avatar)
                if (resAvatar) {
                    avatar_image_id = resAvatar.id;
                }
            }

            const res = await UserAPI.updateProfile({ ...profile, avatar_image_id: avatar_image_id });
            hideLoading()
            if (res.Status) {
                sessionStore.profile = res.Data.data;
                Toast(t("update_profile_sucess"), 'success',);
            } else {
                Toast(res.Message, 'error');
            }
        } catch (e) {
            console.log("e", e)
        }
    }

    return (<>
        <div className="w-full h-full p-3 relative">
            <div className="flex flex-col space-y-3 overflow-y-auto">
                <div className="border p-3 rounded space-y-2">
                    <span className="font-medium text-black text-llg">{t("information")}</span>
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-col space-y-2">
                            <Controller
                                control={control}
                                name="fullname"
                                render={({ field: { onChange, value } }) => {
                                    return <InputLabel
                                        value={value}
                                        label={t("fullname")}
                                        placeholder={""}
                                        onChange={onChange}
                                        error={errors.fullname ? t(errors.fullname.message)! : undefined}
                                    />
                                }}
                            />
                            <Controller
                                control={control}
                                name="username"
                                render={({ field: { onChange, value } }) => {
                                    return <InputLabel
                                        value={value}
                                        label={t("username")}
                                        placeholder={""}
                                        onChange={onChange}
                                        error={errors.username ? t(errors.username.message)! : undefined}
                                        disabled
                                    />
                                }}
                            />
                            <Controller
                                control={control}
                                name="gender"
                                render={({ field: { onChange, value } }) => {
                                    return <div className="flex flex-row items-center">
                                        <div className='w-[130px] flex-none flex flex-row justify-end '>
                                            <span>{t("gender")}:</span>
                                        </div>
                                        <RadioGroup
                                            data={[{
                                                label: t("male"),
                                                value: 1
                                            },
                                            {
                                                label: t("female"),
                                                value: 2
                                            },
                                            {
                                                label: t("other"),
                                                value: 3
                                            }
                                            ]}
                                            value={value}
                                            onChange={(value) => {
                                                onChange(value)
                                            }}
                                        />
                                    </div>
                                }}
                            />
                            <Controller
                                control={control}
                                name="dob"
                                render={({ field: { onChange, value } }) => {
                                    return <DateLabel
                                        value={value ? moment(value) : undefined}
                                        label={t("birthday")}
                                        placeholder={t("select_birthday")}
                                        onChange={onChange}
                                        error={errors.dob ? t(errors.dob.message)! : undefined}
                                        maximumDate={moment()}
                                    />
                                }}
                            />
                            <button
                                onClick={() => {
                                    setOpen(true)
                                }}
                                className="text-blue-400 text-start pl-14"> {t("change_password")}</button>
                        </div>
                        <div className="pr-10">
                            <Controller
                                control={control}
                                name="avatar"
                                render={({ field: { onChange, value } }) => {
                                    return <div className="relative">
                                        <UploadAvatar
                                            id={profile?.avatar_image_id}
                                            image={value}
                                            onChangeImage={(image) => (onChange(image))}
                                            width={100}
                                            height={100}
                                            className='w-[80px] h-[80px] text-lsm rounded-full border'
                                        />
                                        <div className="flex justify-center items-center bg-white absolute bottom-0 right-0 border h-6 w-6 rounded-full">
                                            <IconBase icon="camera-outline" size={14} color={Colors.gray[700]} />
                                        </div>
                                    </div>
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div className="border p-3 rounded space-y-2">
                    <span className="font-medium text-black text-llg">{t("contact_information")}</span>
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                value={value}
                                label={t("email")}
                                placeholder={""}
                                onChange={onChange}
                                error={errors.fullname ? t(errors.fullname.message)! : undefined}
                            />
                        }}
                    />
                    <Controller
                        control={control}
                        name="phone_number"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                value={value}
                                label={t("phone")}
                                placeholder={""}
                                onChange={onChange}
                                error={errors.phone_number ? t(errors.phone_number.message)! : undefined}
                            />
                        }}
                    />
                    <Controller
                        control={control}
                        name="address"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                value={value}
                                label={t("address")}
                                placeholder={""}
                                onChange={onChange}
                                error={errors.username ? t(errors.username.message)! : undefined}
                            />
                        }}
                    />
                </div>
                <div className="border p-3 rounded space-y-2">
                    <span className="font-medium text-black text-llg">{t("working_address")}</span>
                    <div className="flex flex-row items-center space-x-2">
                        <div className='w-[130px] flex-none flex flex-row justify-end '>
                            <span>{t("warehouse")}:</span>
                        </div>
                        {sessionStore.warehouse_working &&
                            <div className="flex flex-row space-x-4">
                                <span className="font-medium">{sessionStore.warehouse_working?.name}</span>
                                <span>-</span>
                                <span>{sessionStore.warehouse_working?.address}</span>
                            </div>
                        }
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <div className='w-[130px] flex-none flex flex-row justify-end '>
                            <span>{t("store")}:</span>
                        </div>
                        {sessionStore.posAddress &&
                            <div className="flex flex-row space-x-4">
                                <span className="font-medium">{sessionStore.posAddress?.name}</span>
                                <span>-</span>
                                <span>{sessionStore.posAddress?.address}</span>
                            </div>
                        }
                    </div>
                </div>
            </div>
            <div className="absolute left-0 bottom-0 right-0 border-t flex flex-row justify-between items-center px-3 py-2">
                <div />
                <ButtonBase onClick={() => onSave()}
                    iconLeft="edit-outline" size="xs" label={t("update")!} template="ActionBlue" />
            </div>
        </div>
        <Modal className="change-password-modal ant-detail-product" centered open={isOpen} footer={null} title={null} closable={false} onCancel={() => setOpen(false)}>
            <div className="w-full h-full flex flex-col ">
                <ChangePasswordProfileModal onClose={() => setOpen(false)} />
            </div>
        </Modal>
    </>

    );
}