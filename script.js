let currentTab = "all";
const tabActive = ["bg-blue-400","text-white"]
const tabInactive = ["bg-white", "text-black"]

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("reject-container");
const emptyStat = document.getElementById("empty-state");


function toggleTab(tab){
    currentTab = tab;
    
    const tabs = ["all","interview","rejected"];

    for (const t of tabs) {
        const tabName = document.getElementById("tab-"+t);

        if(tab === t){
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);
        }
        else{
            tabName.classList.add(...tabInactive);
            tabName.classList.remove(...tabActive);
        }
        
    }

    const pages = [allContainer,interviewContainer,rejectedContainer];
    for (const section of pages) {
        section.classList.add("hidden");
    }

    emptyStat.classList.add("hidden");

    if(tab === "all"){
        allContainer.classList.remove("hidden");
    }
    else if(tab === "interview"){
        interviewContainer.classList.remove("hidden");
    }
    else if(tab === "rejected"){
        rejectedContainer.classList.remove("hidden");
    }
    updateStat()

}

const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectStat = document.getElementById("stat-reject");
const availableStat = document.getElementById("available");

document.getElementById("jobs-container").addEventListener("click",function(event){
    const clickedElement = event.target;
    const card = clickedElement.closest(".card")
    const parent = card.parentNode;

    const status = card.querySelector(".status");

    if(clickedElement.classList.contains("interview")){
        status.innerText = "Interviewed";
        interviewContainer.appendChild(card);
    }
    else if(clickedElement.classList.contains("rejected")){
        status.innerText = "Rejected";
        rejectedContainer.appendChild(card);
    }
    else if(clickedElement.classList.contains("delete")){
        parent.removeChild(card);
    }
    updateStat();
})


function updateStat(){
    
    const counts ={
        all: allContainer.children.length,
        interview: interviewContainer.children.length,
        rejected : rejectedContainer.children.length,
    };
    
    totalStat.innerText = counts["all"];
    interviewStat.innerText = counts["interview"];
    rejectStat.innerText = counts["rejected"];

    availableStat.innerText = counts[currentTab];
    if(counts[currentTab]<1){
        emptyStat.classList.remove("hidden");
    }
    else{
        emptyStat.classList.add("hidden");
    }
}

updateStat();