var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let loginText = document.getElementById('logintext');
if (loginText) {
    fetch('https://localhost:3001/login', {
        method: "GET",
        credentials: "include",
    })
        .then((res) => res.json())
        .then((data) => {
        console.log(data);
        if (data.loggedin === true) {
            loginText.innerHTML = "You're logged in as " + data.username + "! <a id='logoutlink' href=''>Logout</a>";
        }
        else {
            loginText.innerHTML = "You're not logged in. <a id='loginlink' href='https://localhost/website-comp-alt/login'>Login here!</a>";
        }
    });
}
let logoutLink = document.getElementById('logoutlink');
if (logoutLink) {
    logoutLink.addEventListener('click', (ev) => __awaiter(void 0, void 0, void 0, function* () {
        ev.preventDefault();
        const res = yield fetch("https://localhost:3001/logout", {
            method: "POST",
            credentials: "include",
            headers: {
                "Text-Content": "application/json"
            },
            body: JSON.stringify({})
        });
        const data = yield res.json();
        if (data) {
            window.location.reload();
        }
    }));
}
export {};
//# sourceMappingURL=forum.js.map