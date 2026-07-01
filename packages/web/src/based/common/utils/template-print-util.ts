import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

// export const downloadPdf = async (component: HTMLElement, fileName: string) => {
//     try {
//         const element = component as HTMLElement;
//         if (element) {
//             // Increase the scale for higher resolution
//             const canvas = await html2canvas(element, {
//                 scale: 2, // Increase the scale for better quality
//                 useCORS: true // Enable cross-origin resource sharing if needed
//             });

//             const imgData = canvas.toDataURL('image/jpeg', 2); // Use JPEG for better compression
//             const pdf = new jsPDF('p', 'px', 'a4');
//             const pageWidth = pdf.internal.pageSize.getWidth();
//             const pageHeight = pdf.internal.pageSize.getHeight();

//             // Calculate the aspect ratio and fit the image within A4 dimensions
//             const imgWidth = canvas.width;
//             const imgHeight = canvas.height;
//             const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
//             const newWidth = imgWidth * ratio;
//             const newHeight = imgHeight * ratio;
//             pdf.addImage(imgData, 'JPEG', 0, 0, newWidth, newHeight);
//             pdf.save(`${fileName}.pdf`);
//         }
//     } catch (error) {
//         console.warn(error);
//     }
// };

export const downloadPdf = async (context?: HTMLElement, footer?: HTMLElement, header?: HTMLElement, fileName?: string) => {
    try {
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Capture header and footer as images with higher quality JPEG
        const headerCanvas = await html2canvas(header!, { scale: 2, useCORS: true, logging: false });
        const headerImgData = headerCanvas.toDataURL('image/jpeg', 0.9); // Reduce JPEG quality to reduce file size

        const footerCanvas = await html2canvas(footer!, { scale: 2, useCORS: true, logging: false });
        const footerImgData = footerCanvas.toDataURL('image/jpeg', 0.9); // Reduce JPEG quality to reduce file size

        // Capture content element as image with higher quality JPEG
        const contentCanvas = await html2canvas(context!, { scale: 2, useCORS: true, logging: false });
        const imgData = contentCanvas.toDataURL('image/jpeg', 0.9); // Reduce JPEG quality to reduce file size

        // Calculate aspect ratio for header, footer, and content to fit within A4 dimensions
        const headerRatio = headerCanvas.width / pageWidth;
        const headerHeight = headerCanvas.height / headerRatio;

        const footerRatio = footerCanvas.width / pageWidth;
        const footerHeight = footerCanvas.height / footerRatio;

        const contentRatio = contentCanvas.width / pageWidth;
        const newContentHeight = contentCanvas.height / contentRatio;

        const contentHeight = pageHeight - headerHeight - footerHeight;

        // Add content, header, and footer to PDF
        let yOffset = 0;
        let remainingHeight = newContentHeight;

        // Add pages until all content is included
        while (remainingHeight > 0) {
            if (remainingHeight < contentHeight) {
                // Add the last chunk of content
                pdf.addImage(imgData, 'JPEG', 0, headerHeight + yOffset, pageWidth, remainingHeight);
            } else {
                // Add a full page of content
                pdf.addImage(imgData, 'JPEG', 0, headerHeight + yOffset, pageWidth, contentHeight);
            }

            // Add header at the top
            pdf.addImage(headerImgData, 'JPEG', 0, 0, pageWidth, headerHeight);

            // Add footer at the bottom
            pdf.addImage(footerImgData, 'JPEG', 0, pageHeight - footerHeight, pageWidth, footerHeight);

            if (remainingHeight > contentHeight) {
                pdf.addPage(); // Add a new page for more content
            }

            yOffset -= contentHeight; // Move to the next section of content
            remainingHeight -= contentHeight; // Decrease remaining content height
        }

        // Save PDF
        pdf.save(fileName);
    } catch (error) {
        console.warn(error);
    }
};





