import { useTranslation } from 'react-i18next'
import { IconBase } from 'web-components'
import { FormAdvise } from './form-advise'
import './modal-advise.css'

export const ModalAdvise = ({ onCloseModal }) => {
    const { t, } = useTranslation('home-public', { keyPrefix: "advise_form" })
    return <div className='w-full flex flex-row'>
        <div className=' max-md:hidden md:inline-flex pt-[60px] w-1/2 bg-green-50 pl-10 pr-[61px] flex flex-col'>
            <span className='pb-5 font-medium text-[32px]'>{t("header")}</span>
            <span className="text-llg">{t("description")}</span>
            <ul className='list-disc list-inside '>
                <li>{t("li1")}</li>
                <li>{t("li2")}</li>
                <li>{t("li3")}</li>
            </ul>
        </div>
        <div className=' w-full md:w-1/2'>
            <div className='md:hidden w-full flex justify-between px-[16px] pt-[30px] items-start '>
                <span className='font-medium text-xl'>{t("header")}</span>
                <button onClick={() => onCloseModal(false)}>
                    <IconBase icon="close-outline" size={"24px"} />
                </button>
            </div>
            <button onClick={() => onCloseModal(false)} className='max-md:hidden md:inline-flex  w-full flex justify-end px-[30px] pt-6 pb-2'>
                <IconBase icon="close-outline" size={"28px"} />
            </button>
            <FormAdvise />
        </div>

    </div>
}