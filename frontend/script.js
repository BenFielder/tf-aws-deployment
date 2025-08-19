// Replace this with your actual API Gateway URL after deployment
const API_ENDPOINT = 'YOUR_API_GATEWAY_URL_HERE';

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectButton = document.getElementById('selectButton');
const preview = document.getElementById('preview');
const previewImage = document.getElementById('previewImage');
const fileName = document.getElementById('fileName');
const uploadButton = document.getElementById('uploadButton');
const status = document.getElementById('status');

let selectedFile = null;

// Event listeners
selectButton.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);
uploadButton.addEventListener('click', uploadFile);

// Drag and drop functionality
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

uploadArea.addEventListener('click', () => fileInput.click());

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showStatus('Please select an image file', 'error');
        return;
    }

    selectedFile = file;
    fileName.textContent = file.name;

    const reader = new FileReader();
    reader.onload = (e) => {
        previewImage.src = e.target.result;
        uploadArea.hidden = true;
        preview.hidden = false;
    };
    reader.readAsDataURL(file);
}

async function uploadFile() {
    if (!selectedFile) return;

    showStatus('Uploading...', 'loading');

    try {
        const base64 = await fileToBase64(selectedFile);
        
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                file: base64.split(',')[1], // Remove data:image/jpeg;base64, prefix
                fileName: selectedFile.name,
                contentType: selectedFile.type
            })
        });

        const result = await response.json();

        if (response.ok) {
            showStatus(`✅ Photo uploaded successfully as ${result.fileName}`, 'success');
            resetForm();
        } else {
            throw new Error(result.error || 'Upload failed');
        }
    } catch (error) {
        showStatus(`❌ Upload failed: ${error.message}`, 'error');
    }
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

function showStatus(message, type) {
    status.textContent = message;
    status.className = `status ${type}`;
}

function resetForm() {
    setTimeout(() => {
        selectedFile = null;
        fileInput.value = '';
        uploadArea.hidden = false;
        preview.hidden = true;
        status.textContent = '';
        status.className = 'status';
    }, 3000);
}