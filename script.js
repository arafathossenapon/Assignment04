let currentTab = "all";
const tabActive = ["bg-blue-400","text-white"]
const tabInactive = ["bg-white", "text-black"]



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

}