import { toast } from 'react-toastify';

export const Toast = (content: string, type?: "warning" | "info" | "success" | "error" | "default" | "loading") => {
    if (!type) type = 'info'
    switch (type) {
        case 'default':
            toast.info(content)
            break
        case 'info':
            toast.info(content)
            break
        case 'error':
            toast.error(content)
            break
        case 'success':
            toast.success(content)
            break
        case 'loading':
            toast.loading(content)
            break
        case 'warning':
            toast.warning(content)
            break
    }
}
