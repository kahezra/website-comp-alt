let loginText = document.getElementById('logintext') as HTMLSpanElement;

if(loginText) {
    fetch('https://localhost:3001/login', {
        method: "GET",
        credentials: "include",
    })
    .then((res)=>res.json())
    .then((data) => {
        console.log(data)
        if(data.loggedin === true) {
            loginText.innerHTML = "You're logged in as " + data.username + "! <a id='logoutlink' href=''>Logout</a>"
        }else {
            loginText.innerHTML = "You're not logged in. <a id='loginlink' href='https://localhost/website-comp-alt/login'>Login here!</a>"
        }
    })
}

let logoutLink = document.getElementById('logoutlink') as HTMLAnchorElement;

if(logoutLink) {
    logoutLink.addEventListener('click', async (ev) => {
        ev.preventDefault();

        const res = await fetch("https://localhost:3001/logout", {
            method: "POST",
            credentials: "include",
            headers: {
                "Text-Content": "application/json"
            },
            body: JSON.stringify({})
        });

        const data = await res.json();

        if(data) {
            window.location.reload()
        }
        
    })
}