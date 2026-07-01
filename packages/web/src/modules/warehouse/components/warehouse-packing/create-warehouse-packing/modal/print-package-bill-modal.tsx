import { Modal } from 'antd';
import { PackingPackageModel } from 'core-server';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import "./print-package-bill-modal.css";

interface IProps {
    packages?: PackingPackageModel[];
}

export const PrintPackageBillModal = observer(forwardRef(({ packages }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_package_bill_modal' });
    const [isOpen, setOpen] = useState<boolean>();

    const open = () => {
        setOpen(true)
    }

    useImperativeHandle(ref, () => ({
        open
    }));

    return (
        <Modal className='print-package-bill-modal' footer={null} open={isOpen} width={900} maskClosable={false} closable={false}>
            <div className='w-full'>

            </div>
        </Modal >
    );
}))

