
import classNames from 'classnames';
import { ImportProductModel } from 'core-server';
import { Button, ButtonTypes } from 'devextreme-react/button';
import Form, { Item as FormItem, GroupItem } from 'devextreme-react/form';
import ScrollView from 'devextreme-react/scroll-view';
import Toolbar, { Item as ToolbarItem } from 'devextreme-react/toolbar';
import ValidationGroup from 'devextreme-react/validation-group';
import { observer } from 'mobx-react';
import { useCallback, useEffect, useState } from 'react';
import { FormTextbox } from 'src/modules/product/components/import-product/form-text-box/form-text-box';

export const ProductPanelDetails = observer(({ product, isOpened, changePanelOpened, onDataChanged, changePanelPinned }: { product: ImportProductModel, isOpened: boolean, changePanelOpened: (value: boolean) => void, onDataChanged: (data) => void, changePanelPinned: () => void }) => {
    const [isPinned, setIsPinned] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const updateField = (field: string) => (value) => {
        onDataChanged({ ...product, ...{ [field]: value } });
    };

    useEffect(() => {
        changePanelPinned();
    }, [isPinned]);

    const onPinClick = useCallback(() => {
        setIsPinned(!isPinned);
    }, [isPinned]);

    const onClosePanelClick = useCallback(() => {
        setIsPinned(false);
        changePanelOpened(false);
    }, []);

    const toggleEditHandler = useCallback(() => {
        setIsEditing(!isEditing);
    }, [isEditing]);

    const onSaveClick = useCallback(({ validationGroup }: ButtonTypes.ClickEvent) => {
        // if (!validationGroup.validate().isValid) return;
        setIsEditing(!isEditing);
    }, []);
    
    return (
        <div id='contact-panel' className={classNames({ 'panel': true, 'open': isOpened, 'pin': isPinned })}>
            <Toolbar className='panel-toolbar border'>
                <ToolbarItem location='before'>
                    <span className='p-3 font-medium'>{product.name}</span>
                </ToolbarItem>
                <ToolbarItem location='after'>
                    <Button
                        icon='close'
                        stylingMode='text'
                        onClick={onClosePanelClick}
                    />
                </ToolbarItem>
            </Toolbar>
            <ScrollView className='panel-scroll'>
                <ValidationGroup>
                    <div className='min-h-[350px] w-[500px] p-2 border'>
                        <div className='data-part'>
                            <Form
                                className={classNames({ 'plain-styled-form': true, 'view-mode': !isEditing })}
                            >
                                <GroupItem cssClass='photo-row'>
                                    {/* <ColCountByScreen xs={2} /> */}
                                    {/* <FormItem cssClass='photo-box'>
                                        <FormPhoto size={124} editable={isEditing}
                                            changeValue={(file) => {
                                                product.file = file;
                                            }}
                                            file={product.file}
                                        />
                                    </FormItem> */}
                                    <GroupItem>
                                        <FormItem cssClass='accent' isRequired>
                                            <FormTextbox
                                                label='Name'
                                                value={product.name || ""}
                                                isEditing={!isEditing}
                                                onValueChange={updateField('name')}
                                            />
                                        </FormItem>
                                        <FormItem isRequired>
                                            <FormTextbox
                                                label='SKU'
                                                value={product.sku || ""}
                                                isEditing={!isEditing}
                                                onValueChange={updateField('sku')}
                                            />
                                        </FormItem>
                                        <FormItem cssClass='accent'>
                                            {/* <FormTextbox
                                                label='Assigned to'
                                                value={contact.manager}
                                                isEditing={!isEditing}
                                                onValueChange={updateField('manager')}
                                            /> */}
                                        </FormItem>
                                    </GroupItem>
                                </GroupItem>

                                {/* <GroupItem cssClass='contact-fields-group'> */}
                                <FormItem isRequired={false}>
                                    <FormTextbox
                                        label='Barcode'
                                        value={product.barcode || ""}
                                        isEditing={!isEditing}
                                        onValueChange={updateField('barcode')}
                                    />
                                </FormItem>
                                <FormItem isRequired={false}>
                                    <FormTextbox
                                        label='IMEI'
                                        value={product.imei || ""}
                                        isEditing={!isEditing}
                                        onValueChange={updateField('imei')}
                                    />
                                </FormItem>
                                <FormItem isRequired={false}>
                                    <FormTextbox
                                        label='Description'
                                        value={product.description || ""}
                                        isEditing={!isEditing}
                                        onValueChange={updateField('description')}
                                    />
                                </FormItem>
                                {/* </GroupItem> */}
                            </Form>
                        </div>
                    </div>
                    <div className='flex flex-row p-2 items-center justify-end border'>
                        <Toolbar className='flex flex-row justify-end'>
                            <ToolbarItem location='before' visible={!isEditing}>
                                <Button icon='edit' text='Edit' stylingMode='outlined' type='default' onClick={toggleEditHandler} />
                            </ToolbarItem>
                            {/* <ToolbarItem location='before' visible={!isEditing}>
                                    <Button text='Details' stylingMode='outlined' type='default' onClick={navigateToDetails} />
                                </ToolbarItem> */}
                            <ToolbarItem location='before' visible={isEditing}>
                                <Button text='Save' icon='save' stylingMode='outlined' type='default' onClick={onSaveClick} />
                            </ToolbarItem>
                            <ToolbarItem location='before' visible={isEditing}>
                                <Button text='Cancel' stylingMode='text' onClick={toggleEditHandler} />
                            </ToolbarItem>
                            {/* <ToolbarItem location='after'>
                                    <DropDownButton text='Actions' width={120} stylingMode='contained' items={['Call', 'Send Fax', 'Send Email', 'Make a Meeting']} />
                                </ToolbarItem> */}
                        </Toolbar>
                    </div>
                </ValidationGroup>
            </ScrollView>

        </div>
    );
})