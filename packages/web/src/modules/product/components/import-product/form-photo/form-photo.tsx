
import { SelectFileCase } from 'core-modules';
import { useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { IconBase } from 'web-components';
import './form-photo.css';
interface IProps {
    link?: string;
    size: number;
    editable?: boolean;
    file?: File;
    changeValue: (value) => void
}
export const FormPhoto = ({ link, size, editable = false, changeValue, file }: IProps) => {
    const onDrop = useCallback(async (acceptedFiles) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            changeValue(acceptedFiles[0]);
        }
    }, []);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: !editable });
    let idRandom = Math.random();
    const onChange = async (e) => {
        changeValue(e.target.files);
    };
    useEffect(() => {
        if (file) {
            var preview: any = document.getElementById('imagePreview_temp' + idRandom);
            var reader = new FileReader();
            reader.onloadend = function () {
                preview.src = reader.result;
            }
            if (file) {
                reader.readAsDataURL(file);
            } else {
                preview.src = "";
            }
            return () => {
                reader.onloadend = () => { };
            }
        }
        return () => { }
    }, [file])

    const onUploadFormLocal = async () => {
        if (!editable) return;
        const select_file_case = new SelectFileCase('image', false);
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        changeValue(files[0]);
    };
    return (
        <div {...getRootProps()} className={' bg-gray-50'} onClick={onUploadFormLocal}>
            <label htmlFor='myInput'>
                <div className='relative flex flex-row justify-center items-center w-full h-full'>
                    {file ?
                        <img
                            id={"imagePreview_temp" + idRandom}
                            draggable={false}
                            className={"object-contain w-full h-full aspect-square"}
                            loading="lazy"
                        />
                        :
                        editable ?
                            <div className='w-full aspect-square bg-gray-100' />
                            :
                            <img src='/images/app/product-image-default.png' className='w-full h-full aspect-square object-contain' />

                    }
                    {editable && !file && <div className='absolute'>
                        <IconBase icon='camera-outline' size={20} />
                    </div>
                    }
                </div>

            </label>

            <input
                {...getInputProps()}
                accept='image/png, image/jpg, image/jpeg'
                onChange={onChange}
                multiple={false}
                disabled={!editable}
            />

        </div>
    );
};