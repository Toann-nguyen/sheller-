import { useCallback, useEffect, useRef } from "react";
import { IconBase } from "web-components";
interface IProps {
    title?: string,
    placeholder?: string,
    suggest?: string,
    dataPurpose?: any;
    value: string;
    setValue: (value) => void;
}

export const PurposeCallContact = ({ title, placeholder, suggest, dataPurpose, value, setValue }: IProps) => {
    const purposeRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (purposeRef.current) {
            purposeRef.current.focus();
        }
    }, [])

    const onAddTag = useCallback((name: string) => {
        let newText: string = '';
        if (!value) {
            newText = name;
        } else {
            newText = value + ', ' + name;
        }
        setValue(newText);
    }, [value])

    const onChangeText = (e) => {
        setValue(e.target.value)
    }

    return (
        <div className="w-ful px-3">
            <div className="w-ful">
                <span className="font-medium text-gray-900">{title}</span>
                <textarea className="w-full h-[120px] mt-1 px-3 py-2 placeholder:text-gray-500 focus:outline-none focus:border rounded focus:border-blue-600"
                    style={{ resize: 'none' }}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChangeText}
                    ref={purposeRef}
                ></textarea>
            </div>
            <div className="w-full flex flex-row mt-1">
                <div className="w-12 mr-1">
                    <span className="font-normal text-gray-500">{suggest}:</span>
                </div>
                <div className="w-full flex flex-wrap gap-x-3">
                    {dataPurpose.map((item, index) =>
                        <div key={index} className='flex flex-row items-center mb-1'>
                            <button className="space-x-1 items-center text-gray-500"
                                onClick={() => { onAddTag(item.name) }}
                            >
                                <IconBase icon="tag-outline" size="16px" color={"currentColor"} />
                                <span className='font-normal text-lmd'>{item.name}</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}