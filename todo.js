const toggle=document.getElementById("darkToggle");

/* Dark mode load */
if(localStorage.getItem("dark")==="true"){
    document.body.classList.add("dark");
    toggle.checked=true;
}

toggle.onchange=()=>{
    document.body.classList.toggle("dark");
    localStorage.setItem("dark",toggle.checked);
};

function addTodo(){
    const task=document.getElementById("taskInput").value;
    const date=document.getElementById("dateInput").value;
    if(!task||!date) return;

    const li=document.createElement("li");
    const taskDiv=document.createElement("div");
    taskDiv.className="task";
    taskDiv.innerText=task;

    const timer=document.createElement("div");
    timer.className="timer";

    const cancelBtn=document.createElement("button");
    cancelBtn.className="cancel-btn";
    cancelBtn.innerText="Cancel Alert";
    cancelBtn.style.display="none";

    const dueTime=new Date(date).getTime();
    const sound=document.getElementById("alertSound");

    const interval=setInterval(()=>{
        const diff=dueTime-Date.now();
        if(diff<=0){
            timer.innerText="⏰ Time Over!";
            li.classList.add("due");
            cancelBtn.style.display="inline-block";
            sound.play();
            clearInterval(interval);
        }else{
            const m=Math.floor(diff/60000);
            const s=Math.floor(diff/1000)%60;
            timer.innerText=`⏳ ${m}m ${s}s`;
        }
    },1000);

     cancelBtn.onclick=()=>{
        li.classList.remove("due");
        timer.innerText="⛔ Alert Cancelled";
        cancelBtn.style.display="none";
        sound.pause();
        sound.currentTime=0;
    };

    li.append(taskDiv,timer,cancelBtn);
    document.getElementById("todoList").appendChild(li);

    taskInput.value="";
    dateInput.value="";
}

/* ✨ Sparkle generator */
setInterval(()=>{
    const sparkle=document.createElement("div");
    sparkle.className="sparkle";
    sparkle.style.left=Math.random()*100+"vw";
    sparkle.style.animationDuration=(3+Math.random()*3)+"s";
    document.body.appendChild(sparkle);
    setTimeout(()=>sparkle.remove(),6000);
},300);