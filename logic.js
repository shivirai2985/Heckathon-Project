let prompt = document.querySelector("#prompt")
let chatContainer = document.querySelector(".chat-container")


function sendMessage() {
    let input = document.getElementById("input").value;
    let prompt = document.getElementById("prompt");

    if (input.trim() === "") return;

    prompt.innerHTML += `<p><b>AI:</b> $ {reply}</p>`;

    document.getElementById("input").value = "";

    prompt.scrollTop = prompt.scrollHeight;
}


function createChatBox(html, classes) {

    let div = document.createElement("div")
    div.innerHTML = html
    div.classList.add(classes)
    return div
}



function handlechatResponse(message) {

    let html = `<img src="user.png" alt="" 
    id="userImage" width="50">
     <div class="user-chat-area">

               ${message}
            </div>`

    prompt.value = ""
    let userChatBox = createChatBox(html, "user-chat-box")
    chatContainer.appendChild(userChatBox)
    generateResponse(aiChatBox)


    setTimeout(() => {

        let html = `<img src="ai.png" alt="" id="aiImage" 
             width="70">
                 <div class="ai-chat-area">
            Hello ! How Can I Help You Today.

                 <img src="loading.webp" alt="" class="load" width="50px">
                     </div>`
        let aiChatBox = createChatBox(html, "ai-chat-box")
        chatContainer.appendChild(aiChatBox)


    }, 100)
}


prompt.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        handlechatResponse(prompt.value)
    }

})