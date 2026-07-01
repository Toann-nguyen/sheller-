import classNames from "classnames";
import { dataSocialTranslate } from "core-assets";
import { CARE_TYPE } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, InputEditing } from "web-components";

interface IProps {
    confirmCareType?: CARE_TYPE;
    setCareType: (value: CARE_TYPE) => void;
    careTypeOther?: string;
    setCareTypeOther: (value: string) => void;
}

export const SocialLinkContact = ({ confirmCareType, setCareType, careTypeOther, setCareTypeOther }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_social_contact' });
    const [other, setOther] = useState<boolean>(false);

    const onChangeCareType = (value: CARE_TYPE) => {
        setCareType(value);

        if (value === 17) {
            setOther(true);
        } else {
            setOther(false);
        }
    }

    return (
        <div className="w-full mb-3">
            <div className="w-full px-3 mb-3">
                <div className="w-ful mb-3">
                    <span className="font-medium text-black">{t('social')}: </span>
                </div>
                <div className='w-full flex flex-wrap gap-x-3 space-b-1 items-center'>
                    {dataSocialTranslate.map((item, index) =>
                        <button key={index}
                            onClick={() => { onChangeCareType(item.type) }}
                            className={classNames('flex flex-row space-x-[2px] hover:border-blue-600 px-2 items-center border border-gray-100 rounded bg-white',
                                { "bg-blue-50 text-blue-600": item.type === confirmCareType }
                            )}>
                            <IconBase icon={item.icon} size={"16px"} color="currentColor" />
                            <span className='font-normal text-lmd'>{t(item.label)}</span>
                        </button>
                    )}
                </div>
                {other ? (
                    <div className="w-full mt-3">
                        <InputEditing
                            autoFocus
                            onChange={(name) => { setCareTypeOther(name!) }}
                            placeholder={t('enter_call_other')!}
                        />
                    </div>
                ) : ''}
            </div>

            <div className="w-full px-3">
                <div className="w-ful mb-1">
                    <span className="font-medium text-black">{t('user_link')}: </span>
                </div>
                <div className="w-full">
                    <InputEditing
                        isLink
                        autoFocus
                        onChange={() => { }}
                        placeholder={t('user_link_placeholder')!}
                        className="border-0 text-blue-300 text-md"
                    />
                </div>
            </div>
        </div>
    );
}