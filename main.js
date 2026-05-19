document.addEventListener('DOMContentLoaded', () => {
    // Input elements
    const nameInput = document.getElementById('nameInput');
    const regNumInput = document.getElementById('regNumInput');
    const batchInput = document.getElementById('batchInput');
    const imageInput = document.getElementById('imageInput');
    const downloadBtn = document.getElementById('downloadBtn');

    // Display elements
    const nameDisplay = document.getElementById('nameDisplay');
    const badgeRegNum = document.getElementById('badgeRegNum');
    const bottomRegNum = document.getElementById('bottomRegNum');
    const batchDisplay = document.getElementById('batchDisplay');
    const profilePreview = document.getElementById('profilePreview');
    const certificate = document.getElementById('certificate');

    // Numbers translation map (English to Bengali)
    const enToBnMap = {
        '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
        '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
    };

    // Helper to convert English numbers to Bengali
    function convertToBengaliNumber(str) {
        return str.replace(/[0-9]/g, match => enToBnMap[match]);
    }

    // Update Name
    nameInput.addEventListener('input', (e) => {
        nameDisplay.textContent = e.target.value || 'মোঃ আকরাম সেখ';
    });

    // Update Registration Number
    regNumInput.addEventListener('input', (e) => {
        const val = e.target.value || '২৩০';
        // Badge keeps original input style (maybe English)
        badgeRegNum.textContent = val;
        // Bottom card converts to Bengali numbers
        bottomRegNum.textContent = convertToBengaliNumber(val);
    });

    // Update Batch
    batchInput.addEventListener('input', (e) => {
        const val = e.target.value || '২০১৮';
        batchDisplay.textContent = convertToBengaliNumber(val);
    });

    // Handle Image Upload
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                const profileContainer = document.getElementById('profileContainer');
                profileContainer.style.backgroundImage = `url('${event.target.result}')`;
            }
            reader.readAsDataURL(file);
        }
    });

    // Handle Download
    downloadBtn.addEventListener('click', () => {
        // Change button text to show progress
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Generating...';
        downloadBtn.disabled = true;

        const scaler = document.querySelector('.certificate-scaler');
        let originalTransform = "";
        let originalMarginBottom = "";

        if (scaler) {
            // Store active scaling styles
            originalTransform = scaler.style.transform;
            originalMarginBottom = scaler.style.marginBottom;

            // Reset scale temporarily so html2canvas renders at full 100% resolution
            scaler.style.transform = 'none';
            scaler.style.marginBottom = '0';
        }

        // Small delay to let browser reflow lay out the full size element
        setTimeout(() => {
            html2canvas(certificate, {
                scale: 2, // High resolution
                useCORS: true,
                backgroundColor: null,
                logging: false,
                windowWidth: 600,  // consistent layout window size
                windowHeight: 657
            }).then(canvas => {
                // Create a temporary link element
                const link = document.createElement('a');
                link.download = `Certificate_${nameInput.value || 'User'}.png`;
                link.href = canvas.toDataURL('image/png');

                // Trigger download
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Restore scaling styles
                if (scaler) {
                    scaler.style.transform = originalTransform;
                    scaler.style.marginBottom = originalMarginBottom;
                }

                // Reset button
                downloadBtn.textContent = originalText;
                downloadBtn.disabled = false;
            }).catch(err => {
                console.error('Error generating image:', err);
                alert('Failed to generate image. Please try again.');

                // Restore scaling styles in case of error
                if (scaler) {
                    scaler.style.transform = originalTransform;
                    scaler.style.marginBottom = originalMarginBottom;
                }

                downloadBtn.textContent = originalText;
                downloadBtn.disabled = false;
            });
        }, 100);
    });
});
