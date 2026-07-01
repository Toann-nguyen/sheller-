import { Workbook } from 'exceljs';
// import { saveAs } from 'file-saver-es';
import { jsPDF as JsPdf } from 'jspdf';
import { useCallback, useEffect, useRef, useState } from 'react';

import DataGrid, {
    Column,
    ColumnChooser,
    DataGridTypes,
    Export,
    HeaderFilter,
    LoadPanel,
    Scrolling, SearchPanel,
    Selection,
    Sorting
} from 'devextreme-react/data-grid';
import { DropDownButtonTypes } from 'devextreme-react/drop-down-button';
import SelectBox from 'devextreme-react/select-box';
import TextBox from 'devextreme-react/text-box';
import "./overview-import.css";

import { exportDataGrid as exportDataGridToXLSX } from 'devextreme/excel_exporter';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';

// import { Contact, ContactStatus as ContactStatusType } from '../../types/crm-contact';

// import { ContactNewForm, ContactPanel, ContactStatus, FormPopup } from '../../components';

import DataSource from 'devextreme/data/data_source';
import notify from 'devextreme/ui/notify';
import { observer } from 'mobx-react';
import { CreateProductModel, ImportProductModel } from '../../../../../../core/src/based/servers/params';
// import { CONTACT_STATUS_LIST, newContact } from '../../shared/constants';

type FilterContactStatus = 'All';

const filterStatusList = ['All'];

const cellAvatarRender = (cell: DataGridTypes.ColumnCellTemplateData) => {
    console.log('cell', cell)
    return (
        <div className='name-template'>
            <img src={cell.data?.file ? URL.createObjectURL(cell.data.file) : "/images/app/product-image-default.png"} className='w-[100px] h-[50px] object-contain' />
        </div>
    )
}

const cellNameRender = (cell: DataGridTypes.ColumnCellTemplateData) => (
    <div className='name-template'>
        <div>{cell.data.name}</div>
    </div>
);

const editCellStatusRender = () => (
    <SelectBox className='cell-info' fieldRender={fieldRender} />
);

const cellPhoneRender = (cell: DataGridTypes.ColumnCellTemplateData) => (
    String(cell.data.phone).replace(/(\d{3})(\d{3})(\d{4})/, '+1($1)$2-$3')
);

const fieldRender = (text: string) => (
    <>
        {/* <ContactStatus text={text} /> */}
        <TextBox readOnly />
    </>
);

const onExporting = (e: DataGridTypes.ExportingEvent) => {
    if (e.format === 'pdf') {
        const doc = new JsPdf();
        exportDataGridToPdf({
            jsPDFDocument: doc,
            component: e.component,
        }).then(() => {
            doc.save('Contacts.pdf');
        });
    } else {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet('Product');

        exportDataGridToXLSX({
            component: e.component,
            worksheet,
            autoFilterEnabled: true,
        }).then(() => {
            workbook.xlsx.writeBuffer().then((buffer) => {
                // saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts.xlsx');
            });
        });
        e.cancel = true;
    }
};

const dropDownOptions = { width: 'auto' };
const exportFormats = ['xlsx', 'pdf'];

interface IProps {
    data: ImportProductModel[];
}
export const OverviewImportProductList = observer(({ data }: IProps) => {
    const [gridDataSource, setGridDataSource] = useState<DataSource<ImportProductModel[], string>>();
    const [isPanelOpened, setPanelOpened] = useState(false);
    const [product, setProduct] = useState<ImportProductModel>();
    const [popupVisible, setPopupVisible] = useState(false);
    const [formDataDefaults, setFormDataDefaults] = useState({});
    const gridRef = useRef<DataGrid>(null);

    let newProductData: CreateProductModel;

    useEffect(() => {
        setGridDataSource(new DataSource({
            key: 'id_temp',
            load: () => data as any
        }));
    }, []);

    const changePopupVisibility = useCallback((isVisble) => {
        setPopupVisible(isVisble);
    }, []);

    const changePanelOpened = useCallback(() => {
        setPanelOpened(!isPanelOpened);
        gridRef.current?.instance.option('focusedRowIndex', -1);
    }, [isPanelOpened]);

    const changePanelPinned = useCallback(() => {
        gridRef.current?.instance.updateDimensions();
    }, []);

    const onAddContactClick = useCallback(() => {
        setPopupVisible(true);
    }, []);

    const onRowClick = useCallback(({ data }: DataGridTypes.RowClickEvent) => {
        setProduct(data);
        setPanelOpened(true);
    }, []);

    const [status, setStatus] = useState(filterStatusList[0]);

    const filterByStatus = useCallback((e: DropDownButtonTypes.SelectionChangedEvent) => {
        const { item: status }: { item: FilterContactStatus } = e;
        if (status === 'All') {
            gridRef.current?.instance.clearFilter();
        } else {
            gridRef.current?.instance.filter(['status', '=', status]);
        }

        setStatus(status);
    }, []);

    const refresh = useCallback(() => {
        gridRef.current?.instance.refresh();
    }, []);

    const onDataChanged = useCallback((data) => {
        newProductData = data;
    }, []);

    const onSaveClick = useCallback(() => {
        notify({
            message: `New contact "${newProductData.name}" saved`,
            position: { at: 'bottom center', my: 'bottom center' }
        },
            'success'
        );

        setFormDataDefaults({ ...formDataDefaults });
        setPopupVisible(false);
    }, []);

    return (
        <div className='view crm-contact-list'>
            <div className='view-wrapper view-wrapper-contact-list'>
                <DataGrid
                    className='grid'
                    noDataText=''
                    keyExpr="id_temp"
                    focusedRowEnabled
                    height={500}
                    dataSource={gridDataSource}
                    onRowClick={onRowClick}
                    onExporting={onExporting}
                    allowColumnReordering
                    ref={gridRef}
                >
                    <LoadPanel showPane={false} />
                    <SearchPanel visible placeholder='Search name' />
                    <ColumnChooser enabled />
                    <Export enabled allowExportSelectedData formats={exportFormats} />
                    <Selection
                        selectAllMode='allPages'
                        showCheckBoxesMode='always'
                        mode='multiple'
                    />
                    <HeaderFilter visible />
                    <Sorting mode='multiple' />
                    <Scrolling mode='virtual' />
                    {/* <Toolbar>
                        <Item location='before'>
                            <div className='grid-header'>Product</div>
                        </Item>
                        <Item location='before' locateInMenu='auto'>
                            <DropDownButton
                                items={filterStatusList}
                                stylingMode='text'
                                text={status}
                                dropDownOptions={dropDownOptions}
                                useSelectMode
                                onSelectionChanged={filterByStatus}
                            />
                        </Item>
                        <Item location='after' locateInMenu='auto'>
                            <Button
                                icon='plus'
                                text='Add Contact'
                                type='default'
                                stylingMode='contained'
                                onClick={onAddContactClick}
                            />
                        </Item>
                        <Item
                            location='after'
                            locateInMenu='auto'
                            showText='inMenu'
                            widget='dxButton'
                        >
                            <Button
                                icon='refresh'
                                text='Refresh'
                                stylingMode='text'
                                onClick={refresh}
                            />
                        </Item>
                        <Item location='after' locateInMenu='auto'>
                            <div className='separator' />
                        </Item>
                        <Item name='exportButton' />
                        <Item location='after' locateInMenu='auto'>
                            <div className='separator' />
                        </Item>
                        <Item name='columnChooserButton' locateInMenu='auto' />
                        <Item name='searchPanel' locateInMenu='auto' />
                    </Toolbar> */}
                    {/* <Column
                        dataField='file'
                        caption='Logo'
                        sortOrder='asc'
                        hidingPriority={5}
                        minWidth={150}
                        cellRender={cellAvatarRender}
                    /> */}
                    <Column
                        dataField='name'
                        caption='Name'
                        sortOrder='asc'
                        hidingPriority={5}
                        minWidth={150}
                        cellRender={cellNameRender}
                    />
                    <Column
                        dataField='typeImport'
                        caption='Type'
                        hidingPriority={5}
                        // minWidth={10}
                        width={120}
                    />
                    <Column
                        dataField='sku'
                        caption='SKU'
                        dataType='string'
                        hidingPriority={3}
                        minWidth={100}
                        width={120}
                    />
                    <Column
                        dataField='barcode'
                        caption='Barcode'
                        hidingPriority={4}
                        width={120}
                    />
                    <Column
                        dataField='unit'
                        caption='Unit'
                        hidingPriority={2}
                        width={120}
                    // cellRender={cellPhoneRender}
                    />
                    <Column
                        dataField='price'
                        caption='Price'
                        hidingPriority={2}
                        width={120}
                        format={{ type: "currency", currency: "VND" }}


                    // cellRender={cellPhoneRender}
                    />
                    <Column
                        dataField='imei'
                        caption='Imei'
                        hidingPriority={2}
                        width={120}
                    // cellRender={cellPhoneRender}
                    />
                    <Column dataField='description' caption='Description' hidingPriority={1} />
                </DataGrid>
                {/* <ProductPanel product={product} isOpened={isPanelOpened} changePanelOpened={changePanelOpened} changePanelPinned={changePanelPinned} /> */}
                {/* <FormPopup title='New Contact' visible={popupVisible} setVisible={changePopupVisibility} onSave={onSaveClick}>
                    <ContactNewForm initData={formDataDefaults} onDataChanged={onDataChanged} />
                </FormPopup> */}
            </div>
        </div>
    );
})