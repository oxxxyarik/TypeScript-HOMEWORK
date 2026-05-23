import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';

const imageUpload = document.getElementById('image-upload');
const uploadButton = document.getElementById('upload-button');
const cropButton = document.getElementById('crop-button');
const downloadButton = document.getElementById('download-button');

const displayedImage = document.getElementById('displayed-image');
const imageCropped = document.getElementById('image-cropped');
const croppedContainer = document.querySelector('.cropped-container');

let cropper;

uploadButton.addEventListener('click', () => imageUpload.click());

imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            displayedImage.src = event.target.result;

            if (cropper) {
                cropper.destroy();
            }
            cropper = new Cropper(displayedImage, {
                viewMode: 1,
                autoCropArea: 1,
            });
        };
        reader.readAsDataURL(file);
    }
});

cropButton.addEventListener('click', () => {
    if (!cropper) return;

    const canvas = cropper.getCroppedCanvas();

    imageCropped.src = canvas.toDataURL();
    croppedContainer.style.display = 'flex';
});

downloadButton.addEventListener('click', () => {
    if (!cropper) return;

    const canvas = cropper.getCroppedCanvas();
    const link = document.createElement('a');

    link.download = 'cropped-image.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});