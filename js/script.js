let dltText = document.getElementById("dltText")
let dltInput = document.getElementById("dltInput")
let dltBtn = document.getElementById("dltBtn")

dltInput.addEventListener("keyup", () => {
    if (dltInput.value=="Delete") {
       dltBtn.removeAttribute("disabled")
    }
    else {
      dltBtn.setAttribute("disabled", true)  
    }
})

dltBtn.addEventListener("click", ()=>{
    dltText.style.display="none"
})