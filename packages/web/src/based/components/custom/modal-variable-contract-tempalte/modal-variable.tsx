import { Modal } from 'antd';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ButtonIcon } from '../../common';
import "../styles/modal-variable.css";

interface IProps<T, F> {
    openModal?: boolean
    onCloseModal: (value: boolean) => void;
    keyVariable?: any[]
}

export const ModalVariableContract = observer(<T, F>(props: IProps<T, F>) => {
    const [tCommon] = useTranslation('common')

    return (
        <Modal
            className='modal-variable-contract'
            style={{ top: "5vh", padding: 0, paddingLeft: "22%", paddingRight: "20%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            onCancel={() => props.onCloseModal(false)}
            open={props.openModal} >
            <div className='w-full h-full flex flex-col'>
                <div className='w-full flex flex-row items-center justify-between border-b border-gray-100 p-2'>
                    <span className='font-medium'>
                        {tCommon("explain_keyowrd")}
                    </span>
                    <ButtonIcon
                        icon='close-outline'
                        size='xs'
                        onClick={() => props.onCloseModal(false)}
                    />
                </div>
                <div className='overflow-y-auto'>
                    <div className='flex w-full flex-row bg-gray-100 p-2 font-medium space-x-10'>
                        <span className='w-[210px]'>{"Từ khóa"}</span>
                        <span className='w-[70%]'>{"Ý Nghĩa"}</span>
                    </div>
                    <div className='flex flex-col'>
                        {props.keyVariable?.map((item, index) =>
                            <div key={index} className='flex w-full space-x-10 flex-row border-b border-gray-100 p-2'>
                                <div className='w-[210px]'>{item?.key_name}</div>
                                <div className='w-[70%]'>{item?.description}</div>
                            </div>
                        )}
                    </div>
                </div>
                <div className='border-t border-gray-100 p-2 flex justify-end'>
                    <ButtonBase
                        size='small'
                        label={tCommon("close") || ""}
                        onClick={() => props.onCloseModal(false)}
                        template='ActionBlue'
                    />
                </div>
            </div>
        </Modal >
    )
});
