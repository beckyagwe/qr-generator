document.addEventListener('DOMContentLoaded', function() {
    const qrInput = document.getElementById('qr-input');
    const generateBtn = document.getElementById('generate-btn');
    const qrContainer = document.getElementById('qr-container');
    const qrCode = document.getElementById('qr-code');
    const downloadBtn = document.getElementById('download-btn');
    const errorMessage = document.getElementById('error-message');

    function generateQRCode() {
        const inputText = qrInput.value.trim();

        if (!inputText) {
            errorMessage.style.display = 'block';
            qrContainer.style.display = 'none';
            return;
        }

        errorMessage.style.display = 'none';
        qrCode.innerHTML = '';

        try {
            new QRCode(qrCode, {
                text: inputText,
                width: 200,
                height: 200,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });

            qrContainer.style.display = 'block';
        } catch (error) {
            console.error('Error generating QR code:', error);
            errorMessage.textContent = 'Error generating QR code';
            errorMessage.style.display = 'block';
        }
    }

    generateBtn.addEventListener('click', generateQRCode);

    qrInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') generateQRCode();
    });

    downloadBtn.addEventListener('click', function() {
        const canvas = qrCode.querySelector('canvas');
        if (canvas) {
            const link = document.createElement('a');
            link.download = 'qr-code.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    });
});
