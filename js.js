const lists=document.querySelectorAll(".list")
const cards=document.querySelectorAll(".card")



cards.forEach((card)=>{
    card.addEventListener("dragstart",(e)=>{
        e.dataTransfer.setData("text",card.id)
    })
})

lists.forEach((list)=>{
    list.addEventListener("dragover",(e)=>{
        e.preventDefault();
        list.classList.add("over")
    })
    list.addEventListener("dragleave",(e)=>{
        list.classList.remove("over")
    })
    list.addEventListener("drop",(e)=>{
        const id=e.dataTransfer.getData("text")
        const card=document.getElementById(id)
        list.appendChild(card);
        list.classList.remove("over")
    })
})

