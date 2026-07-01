import classNames from 'classnames';
import { SelectFileCase } from 'core-modules';
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import { IconBase } from '../common';
import { ImageStorageV2 } from './ImageStorage-v2';

interface IProps {
    className?: string;
    image?: string;
    width?: number;
    height?: number;
    onChangeImage: (image: string) => void;
    disable?: boolean;
    id?: string | number;
}
export const UploadAvatar = ({
    className,
    image,
    width,
    height,
    onChangeImage,
    disable,
    id,
}: IProps) => {
    const [imageFile, setImageFile] = useState<string>();
    const [_disable, setDisable] = useState<boolean>(disable ? disable : false);
    const [tCommon] = useTranslation('common', { keyPrefix: 'upload' });

    const getBase64 = (file): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
        });
    }

    const onDrop = useCallback(async (acceptedFiles) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            let base64 = await getBase64(acceptedFiles[0]);
            setImageFile(base64);
        }
    }, []);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: false });

    useEffect(() => {
        if (disable) setDisable(disable);
    }, [disable]);

    useEffect(() => {
        if (image) setImageFile(image);
    }, [image]);

    const onChange = async (e) => {
        setImageFile(e.target.files);
    };
    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase('image', false);
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        let base64 = await getBase64(files[0]);
        setImageFile(base64);
    };
    useEffect(() => {
        if (imageFile)
            onChangeImage(imageFile);
    }, [imageFile]);
    const renderUploadNotItem = () => {
        return (
            <div className='w-full h-full justify-center items-center flex'>
                <button
                    className={classNames(
                        'left-0 right-0 flex w-full flex-col justify-center items-center  overflow-hidden'
                    )}
                >
                    <IconBase icon='upload-outline' size={'16px'} />
                    <span className='text-blue-400'>{tCommon('choose_image')}</span>
                </button>
            </div>
        );
    };
    return (
        <div {...getRootProps()} className={className + ' bg-gray-50'} onClick={onUploadFormLocal}>
            <label htmlFor='myInput'>
                <button
                    className={classNames(
                        className + ' relative rounded flex-none bg-baseGray-40 overflow-hidden flex justify-center items-center',
                        { 'opacity-50': isDragActive }
                    )}
                >
                    {imageFile || id ? (
                        <ImageStorageV2
                            id={id}
                            // file={imageFile}
                            file={typeof imageFile !== 'string' ? imageFile : undefined}
                            src={typeof imageFile === 'string' ? imageFile : undefined}
                            className={className}

                        />
                    ) : (
                        <>{renderUploadNotItem()}</>
                    )}
                </button>
            </label>
            <input
                {...getInputProps()}
                accept='image/png, image/jpg, image/jpeg'
                onChange={onChange}
                multiple={false}
            />
        </div>
    );
};
