document.addEventListener('DOMContentLoaded', () => {
    let gas = 'EXEC_URL_TO_YOUR_GOOGLE_APPSCRIPT'
    document.querySelector('form').addEventListener('submit', async e => {
        try {
            e.preventDefault();
            document.querySelector('p').innerHTML = '';
            document.querySelector('button').style.display = 'none';
            const body = new URLSearchParams(new FormData(e.target));
            body.append('lang', navigator.language.split("-")[0]);
            const response = await fetch(gas, { method: 'post', body });
            const json = await response.json()
            console.log(json)
            document.querySelector('p').innerHTML = json.error ?? json;
        } catch (error) {
            console.warn(error);
            document.querySelector('p').innerHTML = error;
        } finally {
            document.querySelector('button').style.display = 'block';
        }
    })
})