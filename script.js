function sendMail(event){﻿
    event.preventDefault();
    const data = new FormData(event.target);

    fetch("https://formspree.io/f/xqaqnpdy", {
        method: "POST",
        body: new FormData(event.target),
        headers: {
            'Accept': 'application/json'
        }
    }).then(() => {
        window.location.href = "./send_mail_index.html";
    }).catch((error) => {
        console.log(error);
    });
}

  document.getElementById("contactformular").addEventListener("submit", reset);


    function reset(){
    document.getElementById("name_reset").value = "";
    document.getElementById("email_reset").value = "";
    document.getElementById("message_reset").value = "";}
