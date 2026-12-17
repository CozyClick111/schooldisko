function showToast(text) {
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

function copyTextFallback(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(successMsg);
        } catch (err) {
            showToast("Номер: " + text);
        }
        document.body.removeChild(textArea);
    }
}

function copyPhone() {
    copyTextFallback("+79196209064", "Номер +7 919 620 90 64 скопирован!");
}

function copyWithComment(comment) {
    copyTextFallback("+79196209064", "Номер скопирован! Подпись: " + comment);
}
