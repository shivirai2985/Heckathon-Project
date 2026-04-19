let prompt = document.querySelector("#prompt")
let chatContainer = document.querySelector(".chat-container")

// function sendMessage() {
//     let input = document.getElementById("input").value;
//     let prompt = document.getElementById("prompt");

//     if (input.trim() === "") return;

//     prompt.innerHTML += `<p><b>AI:</b> $ {reply}</p>`;

//     document.getElementById("input").value = "";

//     prompt.scrollTop = prompt.scrollHeight;
// }


function createChatBox(html, classes) {

    let div = document.createElement("div")
    div.innerHTML = html
    div.classList.add(classes)
    return div
}



function handlechatResponse(message) {

    let html = `<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmg2HnWEdJ-YPa3LJxZuHE3Lcg8ww4RkaonA&s" alt="" 
    id="userImage" width="50">
     <div class="user-chat-area">

               ${message}
            </div>`

    prompt.value = ""
    let userChatBox = createChatBox(html, "user-chat-box")
    chatContainer.appendChild(userChatBox)

    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" })

    setTimeout(() => {

        let html = `<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcoHETwQ-rRhIui45TComWFfZW8815d3B0Fg&s" alt="" id="aiImage" 
             width="60">
                 <div class="ai-chat-area">
             Hello ! How Can I Help You Today?

 <img src="C:/Users/verma/OneDrive/Desktop/PROJECT/Heckathon-Project/images/download.png" alt="" class="load" width="50px">
                     </div>`



        let aiChatBox = createChatBox(html, "ai-chat-box")
        chatContainer.appendChild(aiChatBox)
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" })



    }, 600)
}


prompt.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        handlechatResponse(prompt.value)
    }

})