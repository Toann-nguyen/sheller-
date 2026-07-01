import { mdiEyeOffOutline, mdiEyeOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from "classnames";
import { UserAPI } from 'core-server';
import { IProfile, useCoreStores } from 'core-store';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from 'web-components';
interface IModalProps {
    onClose: () => void
}
export const InfoChangePassWord = ({ onClose }: IModalProps) => {
    const [t, i18n, ready] = useTranslation('profile', { keyPrefix: "update_information" });
    const [passwordVisibility, setPasswordVisibility] = useState<"password" | "text">("password");
    const [passwordVisibility1, setPasswordVisibility1] = useState<"password" | "text">("password");
    const [passwordVisibility2, setPasswordVisibility2] = useState<"password" | "text">("password");
    const { sessionStore } = useCoreStores();
    const [profile, setProfile] = useState<IProfile | undefined>(sessionStore.profile);
    const [passwordNew, setPasswordNew] = useState<string>()
    const [passwordOld, setPasswordOld] = useState<string>()
    const [passwordConfirmation, setPasswordConfirmation] = useState<string>();
    const [errPassOld, setErrPassOld] = useState<string>();
    const [errPassNew, setErrPassNew] = useState<string>();
    const [errPassConfirm, setErrPassConfirm] = useState<string>();
    const validateForm = () => {
        let isValid = true;
        if (!passwordOld) {
            setErrPassOld("err_pass_old");
            isValid = false;
        } else {
            setErrPassOld("");
        }

        if (passwordNew !== passwordConfirmation) {
            setErrPassConfirm("err_pass_confirm");
            isValid = false;
        } else {
            setErrPassConfirm("");
        }
        if (passwordNew && passwordNew.length < 8) {
            setErrPassNew("err_pass_new_length");
            isValid = false;
        } else {
            setErrPassNew("");
        }

        return isValid;
    };
    const onSave = async () => {
        if (!validateForm()) {
            return
        }
        let param = {
            old_password: passwordOld,
            password: passwordNew,
            password_confirmation: passwordConfirmation
        }

        const res = await UserAPI.updatePassswordV2(profile!.id, param);
        if (res.Status) {
            onClose();
            clearData();
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }

    };
    const clearData = () => {
        setPasswordOld('');
        setPasswordNew('');
        setPasswordConfirmation('');
        setErrPassOld('');
        setErrPassNew('');
        setErrPassConfirm('');
        setPasswordVisibility("password");
        setPasswordVisibility1("password");
        setPasswordVisibility2("password")
        onClose();
    };

    return (
        <div className="w-full flex flex-col bg-white relative">
            <div className="w-full flex flex-col px-3 py-3 space-y-1">
                <div className='w-full flex space-x-2'>
                    <span className='w-1/4 text-end'>{t("account")}: </span>
                    <span>{profile?.username}</span>
                </div>
                <div className='w-full flex space-x-2'>
                    <span className='w-1/4 text-end'>{t("password_old")}: </span>
                    <div className={classNames(
                        "w-3/4 text-lmd border-b-[1px] flex flex-row justify-between space-x-1")}>
                        <input
                            value={passwordOld}
                            onChange={(e) => { setPasswordOld(e.target.value) }}
                            className='text-lmd outline-none w-full'
                            type={passwordVisibility}
                            placeholder={t("enter_password_old") || ""} />
                        {passwordVisibility == "password" ?
                            <a onClick={() => setPasswordVisibility("text")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOffOutline} size={"16px"} /> </a> :
                            <a onClick={() => setPasswordVisibility("password")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOutline} size={"16px"} /></a>}
                    </div>
                </div>
                {errPassOld && <span className='text-red-400 text-lxs pl-36'>{t(errPassOld)} </span>}
                <div className='w-full flex space-x-2'>
                    <span className='w-1/4 text-end'>{t("password_new")}: </span>
                    <div className={classNames(
                        "w-3/4 text-lmd border-b-[1px] flex flex-row justify-between space-x-1")}>
                        <input
                            value={passwordNew}
                            onChange={(e) => { setPasswordNew(e.target.value) }}
                            className='text-lmd outline-none w-full'
                            type={passwordVisibility1}
                            placeholder={t("enter_password_new") || ""} />
                        {passwordVisibility1 == "password" ?
                            <a onClick={() => setPasswordVisibility1("text")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOffOutline} size={"16px"} /> </a> :
                            <a onClick={() => setPasswordVisibility1("password")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOutline} size={"16px"} /></a>}
                    </div>
                </div>
                {errPassNew && <span className='text-red-400 text-lxs pl-36'>{t(errPassNew)} </span>}
                <div className='w-full flex space-x-2'>
                    <span className='w-1/4 text-end'>{t("try_password_new")}: </span>
                    <div className={classNames(
                        "w-3/4 text-lmd border-b-[1px] flex flex-row justify-between space-x-1")}>
                        <input
                            value={passwordConfirmation}
                            onChange={(e) => { setPasswordConfirmation(e.target.value) }}
                            className='text-lmd outline-none w-full'
                            type={passwordVisibility2}
                            placeholder={t("try_password_new") || ""} />
                        {passwordVisibility2 == "password" ?
                            <a onClick={() => setPasswordVisibility2("text")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOffOutline} size={"16px"} /> </a> :
                            <a onClick={() => setPasswordVisibility2("password")}><Icon className='cursor-pointer text-gray-400' path={mdiEyeOutline} size={"16px"} /></a>}
                    </div>
                </div>
                {errPassConfirm && <span className='text-red-400 text-lxs pl-36'>{t(errPassConfirm)} </span>}

            </div>
            <div className='py-4 px-4 w-full flex flex-col'>
                <div className='space-x-1'>
                    <span className='font-medium'>{t("note")}</span>
                    <span>{t("info_note")}</span>
                </div>
                <span>{t('note1')} </span>
                <span>{t('note2')} </span>
            </div>
            <div className='w-full flex justify-end items-center px-2 py-2 space-x-2 border-t'>
                <ButtonBase label={t("cancel")!} size='xs' onClick={clearData} />
                <ButtonBase label={t("update")!} size='xs' template='ActionBlue' iconLeft='save' onClick={() => onSave()} />
            </div>
        </div>
    )
}