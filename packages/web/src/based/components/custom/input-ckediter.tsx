import HtmlEditor, {
    Item,
    MediaResizing,
    Mention,
    TableContextMenu,
    TableResizing,
    Toolbar
} from 'devextreme-react/html-editor';
import 'devextreme/ui/html_editor/converters/markdown';
import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalVariableContract } from './modal-variable-contract-tempalte/modal-variable';
import "./styles/input-ckeditor.css";

const sizeValues = ['8pt', '10pt', '12pt', '14pt', '18pt', '24pt', '36pt'];
const fontValues = [
    'Arial',
    'Courier New',
    'Georgia',
    'Impact',
    'Lucida Console',
    'Tahoma',
    'Times New Roman',
    'Verdana',
];
const headerValues = [false, 1, 2, 3, 4, 5];
const fontSizeOptions = {
    inputAttr: {
        'aria-label': 'Font size',
    },
};
const fontFamilyOptions = {
    inputAttr: {
        'aria-label': 'Font family',
    },
};
const headerOptions = {
    inputAttr: {
        'aria-label': 'Font family',
    },
};

interface IProps {
    showToobar?: boolean
    onChange: (value) => void,
    placeholder?: string;
    value?: string;
    onBlur?: () => void
    mentionsConfig?: any[]
    showKeyWord?: boolean
    keyVariable?: any[]
    className?: string
}

export const InputCKediter = memo(forwardRef(({ placeholder, onChange, value, className, mentionsConfig, showToobar, showKeyWord = false, keyVariable }: IProps, ref) => {
    const [popupVisible, setPopupVisible] = useState(false);
    const [tCommon] = useTranslation('common')
    const htmlref = useRef<any>(null)

    const customButtonClick = useCallback(() => {
        setPopupVisible(true);
    }, [setPopupVisible]);

    const getToolbarButtonOptions = useMemo(() => ({
        text: tCommon("keyword"),
        elementAttr: {
            id: 'ToolbarAddNewButton'
        },
        stylingMode: 'text',
        onClick: customButtonClick
    }), [customButtonClick]);

    const popupHiding = useCallback(() => {
        setPopupVisible(false);
    }, [setPopupVisible]);

    useImperativeHandle(ref, () => ({
        htmlref
    }))

    const valueChanged = useCallback((e: { value?: string; }) => {
        onChange(e.value);
    }, [onChange]);

    useEffect(() => {
        if (htmlref.current) {
            htmlref.current?.instance?.option('value', value)
        }
    }, [value])

    return (
        <>
            <HtmlEditor
                ref={htmlref}
                defaultValue={value}
                mentions={mentionsConfig || undefined}
                onValueChanged={valueChanged}
                // value={value || ""}
                className={`inputckeditor w-full h-full ${className}`}
                placeholder={placeholder || "Enter...."}
            >
                <Mention 
                dataSource={mentionsConfig}
                />
                <MediaResizing enabled={true} />
                <TableContextMenu
                    enabled={true}
                />
                <TableResizing
                    enabled={true}
                />
                <Toolbar
                    multiline={false}>
                    <Item widget="dxButton" visible={showKeyWord} options={getToolbarButtonOptions} />
                    <Item name="undo" />
                    <Item name="redo" />
                    <Item name="separator" />
                    <Item name="size" acceptedValues={sizeValues} options={fontSizeOptions} />
                    <Item name="font" acceptedValues={fontValues} options={fontFamilyOptions} />
                    <Item name="separator" />
                    <Item name="bold" />
                    <Item name="italic" />
                    <Item name="strike" />
                    <Item name="underline" />
                    <Item name="separator" />
                    <Item name="alignLeft" />
                    <Item name="alignCenter" />
                    <Item name="alignRight" />
                    <Item name="alignJustify" />
                    <Item name="separator" />
                    <Item name="orderedList" />
                    <Item name="bulletList" />
                    <Item name="separator" />
                    <Item name="header" acceptedValues={headerValues} options={headerOptions} />
                    <Item name="separator" />
                    <Item name="color" />
                    <Item name="background" />
                    <Item name="separator" />
                    <Item name="link" />
                    <Item name="image" />
                    <Item name="separator" />
                    <Item name="clear" />
                    <Item name="codeBlock" />
                    <Item name="blockquote" />
                    <Item name="separator" />
                    <Item name="insertTable" />
                    <Item name="deleteTable" />
                    <Item name="insertRowAbove" />
                    <Item name="insertRowBelow" />
                    <Item name="deleteRow" />
                    <Item name="insertColumnLeft" />
                    <Item name="insertColumnRight" />
                    <Item name="deleteColumn" />
                </Toolbar>
                <ModalVariableContract
                    keyVariable={keyVariable}
                    openModal={popupVisible}
                    onCloseModal={popupHiding}
                />
            </HtmlEditor>

        </>
    )

}))