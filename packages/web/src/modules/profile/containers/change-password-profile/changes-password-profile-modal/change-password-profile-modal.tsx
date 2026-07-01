import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import './change-password-profile-modal.css';
import { InfoChangePassWord } from './info-change-password';

interface IModalProps {
    onClose: () => void
}
export const ChangePasswordProfileModal = ({ onClose }: IModalProps) => {
    const [t, i18n, ready] = useTranslation('profile', { keyPrefix: "update_information" });
    return (
        <div className='w-full ant-change-password'>
            <div className='w-full px-4 py-4 flex justify-between items-center border-b'>
                <span className='font-medium text-llg'>{t("change_password")}</span>
                <button onClick={onClose}><IconBase icon="close-outline" size={20} /></button>
            </div>
            <div className='w-full flex flex-col'>
                <InfoChangePassWord onClose={onClose} />
            </div>
        </div>
    )
}