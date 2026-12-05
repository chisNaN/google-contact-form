document.addEventListener('DOMContentLoaded', () => {
    let gas = 'EXEC_URL_TO_YOUR_GOOGLE_APPSCRIPT'
    document.querySelector('form').addEventListener('submit', async e => {
        try {
            e.preventDefault();
            document.querySelector('p').innerHTML = '';
            document.querySelector('button').style.display = 'none';

            const toBase64 = (file) => new Promise((resolve, reject) => {
                const r = new FileReader();
                r.onload = () => resolve(r.result.split(',')[1]); // sans le préfixe "data:...;base64,"
                r.onerror = reject;
                r.readAsDataURL(file);
            });

            const MAX = 5 * 1024 * 1024; // 5 Mo
            const form = e.target;
            const file = form.file.files[0];

            if (file && file.size > MAX) {
                document.querySelector('p').innerHTML = 'file size exceeds 5mo!';
                return;
            }

            const body = new URLSearchParams(new FormData(form));
            body.delete('file'); // supprime le "[object File]"
            body.append('lang', navigator.language.split('-')[0]);

            if (file && file.size > 0) {
                console.log(file)
                document.querySelector('p').innerHTML = 'Your file is being uploaded...';
                body.append('fileName', file.name);
                body.append('fileType', file.type || 'application/octet-stream');
                body.append('fileData', await toBase64(file));
            }

            const response = await fetch(gas, { method: 'post', body });
            const json = await response.json();
            console.log(json)
            document.querySelector('p').innerHTML = json.message;
        } catch (error) {
            console.warn(error);
            document.querySelector('p').innerHTML = error;
        } finally {
            document.querySelector('button').style.display = 'block';
        }
    })
})