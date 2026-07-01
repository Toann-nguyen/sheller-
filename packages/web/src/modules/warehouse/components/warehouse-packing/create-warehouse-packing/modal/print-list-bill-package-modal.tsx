import { Modal } from 'antd';
import { CreatePrintListBillPackageModalProvider, useCreatePrintListBillPackageModalContext } from 'core-modules';
import { PackingPackageModel } from 'core-server';
import { observer } from 'mobx-react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { PrintHiddenList } from '../print-hidden/print-hidden-list';
import "./print-list-bill-package-modal.css";
import { CreatePrintListBillPackage } from './print-list-bill-package/create-print-bill-package/create-print-bill-pakage';
import { ListPrintBillPackage } from './print-list-bill-package/list-print-bill-package';
interface IProps {
    packages?: PackingPackageModel[];
}

export const PrintListBillPackageModal = observer(forwardRef(({ packages }: IProps, ref) => {
    return <CreatePrintListBillPackageModalProvider>
        <ModalPrintPacking packages={packages} ref={ref} />
    </CreatePrintListBillPackageModalProvider>

}))

const ModalPrintPacking = observer(forwardRef(({ packages }: IProps, ref) => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    const [dimensions, setDimensions] = useState({ width: 100, height: 150 });
    const printerRef = useRef<any>()

    const open = () => {
        setOpen(true)
    }

    useImperativeHandle(ref, () => ({
        open
    }));

    const close = () => {
        setOpen(false)
    }

    //     SIMPLE_72X22MM = 1,
    //     SIMPLE_74X22MM = 2,
    //     SIMPLE_50X50MM = 3,
    //     FULL_100X150MM = 4,
    //     FULL_75X100MM = 5,
    //     FULL_70X100MM = 6,

    const dataPayerSize = {
        1: { width: 72, height: 22 },
        2: { width: 74, height: 22 },
        3: { width: 50, height: 50 },
        4: { width: 100, height: 150 },
        5: { width: 75, height: 100 },
        6: { width: 70, height: 100 },
    }
    const handlePrint = useReactToPrint({
        pageStyle: `@media print {
            @page {
                size: ${dimensions.width}mm ${dimensions.height}mm;
              margin: 0;
            }
          }`,
        content: () => printerRef.current,
        onAfterPrint: () => { }
    });

    useEffect(() => {
        if (dataCreate.type_paper)
            setDimensions(dataPayerSize[dataCreate.type_paper])
    }, [dataCreate.type_paper])

    return (
        <>
            <Modal className='print-list-bill-package-modal' footer={null} open={isOpen} width={900} maskClosable={false} closable={false}>
                <div className='w-full flex h-[600px]'>
                    <ListPrintBillPackage packages={packages!} />
                    <CreatePrintListBillPackage packages={packages!} onClose={close}
                        handlePrint={handlePrint}
                    />
                </div>
            </Modal >
            <PrintHiddenList refObject={printerRef} packages={packages!} />
        </>
    );
}))

