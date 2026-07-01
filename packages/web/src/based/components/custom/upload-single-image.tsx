import classNames from 'classnames';
import { SelectFileCase } from 'core-modules';
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from '../common';
import { ImageView } from './ImageView';

interface IProps {
    className?: string;
    image?: File;
    width?: number;
    height?: number;
    imageSizeLabel?: string;
    onChangeImage: (image) => void;
    disable?: boolean;
    id?: string | number;
    src?: string;
}
export const UploadSingleImage = ({
    className,
    image,
    width,
    height,
    id,
    src,
    imageSizeLabel,
    onChangeImage,
    disable
}: IProps) => {
    const [imageFile, setImageFile] = useState<File>();
    const [_disable, setDisable] = useState<boolean>(disable ? disable : false);
    const [tCommon] = useTranslation('common', { keyPrefix: 'upload' });
    let width_img = width || 400;
    let height_img = height || 400;

    const onDrop = useCallback(async (acceptedFiles) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            setImageFile(acceptedFiles[0]);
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
        setImageFile(files[0]);
    };
    useEffect(() => {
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
                    <span className='mt-3'>
                        {tCommon('drag_image_upload')}
                        {imageSizeLabel}
                    </span>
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
                        className + ' relative rounded bg-baseGray-40 overflow-hidden flex justify-center items-center',
                        { 'opacity-50': isDragActive }
                    )}
                >
                    {imageFile || id ? (
                        <>
                            <ImageView
                                file={imageFile}
                                className={classNames(className, 'group-2')}
                                id={id}
                                src={src}
                            // height={height_img}
                            // isFetchNew
                            />
                            <div className={classNames("group2-hover:visible  invisible w-full h-full z-50 flex flex-row items-center justify-center left-0 right-0 bottom-0 absolute ",
                            )}>
                                <button className=" flex justify-center p-2 rounded-full bg-white self-center"
                                >

                                    <IconBase icon="upload-outline" color={Colors.gray[600]} />
                                </button>
                            </div>
                        </>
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
