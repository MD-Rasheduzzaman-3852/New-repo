let interviewList = [];
let rejectedList = [];
let currentStatus = 'all-filter-btn';

const availableJobsText = document.getElementById("total1");
const allFilterBtn = document.getElementById("all-filter-btn");
const interviewFilterBtn = document.getElementById("interview-filter-btn");
const rejectedFilterBtn = document.getElementById("rejected-filter-btn");

let total = document.getElementById("total");
let interviewCount = document.getElementById("interviewCount");
let rejectedCount = document.getElementById("rejectedCount");

const alljobsSection = document.getElementById("alljobs");
const mainContainer = document.querySelector("main");
const filterSection = document.getElementById("filtered-section");

function calculateCount(){

    const totalJobs = document.querySelectorAll('#alljobs .card').length;

    total.innerText = totalJobs;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;

    if(currentStatus === "interview-filter-btn"){
        availableJobsText.innerText = interviewList.length + " jobs";
    }
    else if(currentStatus === "rejected-filter-btn"){
        availableJobsText.innerText = rejectedList.length + " jobs";
    }
    else{
        availableJobsText.innerText = totalJobs + " jobs";
    }
}

calculateCount();

function toggleStyle(id){

    allFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');
    interviewFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');
    rejectedFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');

    allFilterBtn.classList.add('bg-white','text-[#64748B]');
    interviewFilterBtn.classList.add('bg-white','text-[#64748B]');
    rejectedFilterBtn.classList.add('bg-white','text-[#64748B]');

    const selected = document.getElementById(id);
    selected.classList.remove('bg-white','text-[#64748B]');
    selected.classList.add('bg-[#3B82F6]','text-white','font-semibold');

    currentStatus = id;

    calculateCount();

    if(id=="interview-filter-btn"){
        alljobsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderInterview(); 
    }
    else if(id=="all-filter-btn"){
        alljobsSection.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }
    else if(id=="rejected-filter-btn"){
        alljobsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderRejected(); 
    }
}

mainContainer.addEventListener('click', function(event){

    if(event.target.classList.contains('interview-btn')){

        const parentNode = event.target.parentNode.parentNode;

        const jobName = parentNode.querySelector('.jobName').innerText;
        const role = parentNode.querySelector('.role').innerText;
        const salary = parentNode.querySelector('.salary').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        const appStatus = parentNode.querySelector('.application');
        appStatus.innerText = "Interview";
        appStatus.className = "application text-[#10B981] text-[14px] font-medium inline-block py-3 px-2 rounded-sm bg-green-200";

        const cardInfo = {
            jobName,
            role,
            salary,
            application: "Interview",
            notes
        };

        const jobExist = interviewList.find(item => item.jobName == cardInfo.jobName);

        if(!jobExist){
            interviewList.push(cardInfo);
        }

        rejectedList = rejectedList.filter(item => item.jobName != cardInfo.jobName);

        calculateCount();

        if(currentStatus=="interview-filter-btn"){
            renderInterview();
        }
        else if(currentStatus=="rejected-filter-btn"){
            renderRejected();
        }
    }

    else if(event.target.classList.contains('rejected-btn')){

        const parentNode = event.target.parentNode.parentNode;

        const jobName = parentNode.querySelector('.jobName').innerText;
        const role = parentNode.querySelector('.role').innerText;
        const salary = parentNode.querySelector('.salary').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        const appStatus = parentNode.querySelector('.application');
        appStatus.innerText = "Rejected";
        appStatus.className = "application text-[#EF4444] text-[14px] font-medium inline-block py-3 px-2 rounded-sm bg-red-200";

        const cardInfo = {
            jobName,
            role,
            salary,
            application: "Rejected",
            notes
        };

        const jobExist = rejectedList.find(item => item.jobName == cardInfo.jobName);

        if(!jobExist){
            rejectedList.push(cardInfo);
        }

        interviewList = interviewList.filter(item => item.jobName != cardInfo.jobName);

        calculateCount();

        if(currentStatus=="interview-filter-btn"){
            renderInterview();
        }
        else if(currentStatus=="rejected-filter-btn"){
            renderRejected();
        }
    }

    else if(event.target.closest('.btn-delete')){

        const card = event.target.closest('.card');

        const jobName = card.querySelector('.jobName').innerText;

        interviewList = interviewList.filter(item => item.jobName !== jobName);
        rejectedList = rejectedList.filter(item => item.jobName !== jobName);

        card.remove();

        calculateCount();

        if(currentStatus=="interview-filter-btn"){
            renderInterview();
        }
        else if(currentStatus=="rejected-filter-btn"){
            renderRejected();
        }
    }

});

function renderInterview(){
    filterSection.innerHTML='';

    if(interviewList.length === 0){
        filterSection.innerHTML = `
            <div class="flex flex-col justify-center items-center py-28 px-6 bg-white rounded-lg mb-4">
               <img src="./docs.png" class="h-24 w-24 mb-5" />
               <h2 class="text-2xl font-semibold text-[#002C5C] mb-1">
                   No jobs available
               </h2>
               <p class="text-[#64748B] text-[16px]">
                   Check back soon for new job opportunities
               </p>
            </div>
        `;
        return;
    }

    for(let interview of interviewList){

        let div = document.createElement('div');
        div.className="card flex justify-between p-6 bg-white rounded-lg mb-4";

        div.innerHTML=`
<div class="space-y-5">
<div>
    <p class="jobName text-[#002C5C] text-[18px] font-semibold mb-1">${interview.jobName}</p>
    <p class="role text-[#64748B] text-[16px]">${interview.role}</p>
    <p class="salary mt-5 text-[#64748B] text-[14px]">${interview.salary}</p>
</div>

<div>
    <p class="application text-[#10B981] text-[14px] font-medium inline-block py-3 px-2 rounded-sm bg-green-200">
        ${interview.application}
    </p>
    <p class="notes mt-2 text-[#323B49] text-[14px]">${interview.notes}</p>
</div>

<div class="flex gap-2">
    <button class="interview-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#10B981]">INTERVIEW</button>
    <button class="rejected-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#EF4444]">REJECTED</button>
</div>
</div>

<div>
    <button class="btn-delete"><img src="./Vector.png" alt=""></button>
</div>
        `;

        filterSection.appendChild(div);
    }
}

function renderRejected(){
    filterSection.innerHTML='';

    if(rejectedList.length === 0){
        filterSection.innerHTML = `
            <div class="flex flex-col justify-center items-center py-28 px-6 bg-white rounded-lg mb-4">
               <img src="./docs.png" class="h-24 w-24 mb-5" />
               <h2 class="text-2xl font-semibold text-[#002C5C] mb-1">
                   No jobs available
               </h2>
               <p class="text-[#64748B] text-[16px]">
                   Check back soon for new job opportunities
               </p>
            </div>
        `;
        return;
    }

    for(let rejected of rejectedList){

        let div = document.createElement('div');
        div.className="card flex justify-between p-6 bg-white rounded-lg mb-4";

        div.innerHTML=`
<div class="space-y-5">
<div>
    <p class="jobName text-[#002C5C] text-[18px] font-semibold mb-1">${rejected.jobName}</p>
    <p class="role text-[#64748B] text-[16px]">${rejected.role}</p>
    <p class="salary mt-5 text-[#64748B] text-[14px]">${rejected.salary}</p>
</div>

<div>
    <p class="application text-[#EF4444] text-[14px] font-medium inline-block py-3 px-2 rounded-sm bg-red-200">
        ${rejected.application}
    </p>
    <p class="notes mt-2 text-[#323B49] text-[14px]">${rejected.notes}</p>
</div>

<div class="flex gap-2">
    <button class="interview-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#10B981]">INTERVIEW</button>
    <button class="rejected-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#EF4444]">REJECTED</button>
</div>
</div>

<div>
    <button class="btn-delete"><img src="./Vector.png" alt=""></button>
</div>
        `;

        filterSection.appendChild(div);
    }
}