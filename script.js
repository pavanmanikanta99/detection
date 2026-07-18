const fileInput = document.getElementById("fileInput")
const preview = document.getElementById("preview")
const analyzeBtn = document.getElementById("analyzeBtn")
const spinner = document.getElementById("spinner")
const resultContainer = document.getElementById("resultContainer")

let extractedText = ""

fileInput.addEventListener("change", function() {

    const file = this.files[0]

    if (file) {

        preview.src = URL.createObjectURL(file)
        preview.style.display = "block"

    }

})


analyzeBtn.addEventListener("click", analyzePoster)

async function analyzePoster() {

    const file = fileInput.files[0]

    if (!file) {
        alert("Upload poster first")
        return
    }

    spinner.style.display = "block"

    const { data: { text } } = await Tesseract.recognize(file, "eng")

    extractedText = text

    const result = detectFraud(text)

    spinner.style.display = "none"

    displayResult(result)

    saveHistory(result)

}



function detectFraud(text) {

    let keywords = [
        "registration fee",
        "pay fee",
        "limited seats",
        "apply immediately",
        "guaranteed job",
        "instant selection",
        "certificate guaranteed"
    ]

    let score = 0
    let flags = []

    keywords.forEach(word => {

        if (text.toLowerCase().includes(word)) {

            score += 15
            flags.push(word)

        }

    })

    let verdict = "Real Internship Poster"

    if (score >= 30) verdict = "Fake Internship Poster"

    if (score >= 15 && score < 30) verdict = "Suspicious Poster"

    return {

        verdict,
        score,
        flags,
        text

    }

}



function displayResult(data) {

    let type = "safe"

    if (data.verdict === "Fake Internship Poster") type = "fake"
    if (data.verdict === "Suspicious Poster") type = "suspicious"

    resultContainer.innerHTML = `

<div class="verdict-card ${type}">

<div class="verdict-header">

<div>

<div class="verdict-title">${data.verdict}</div>

<div class="verdict-sub">AI Confidence Score</div>

</div>

</div>

<div class="score-section">

<div class="score-row">

<span class="score-lbl">Risk Score</span>

<span class="score-num">${data.score}%</span>

</div>

<div class="score-bar">

<div class="score-fill" style="width:${data.score}%"></div>

</div>

</div>

<div class="section-heading">Detected Indicators</div>

<div class="flags-grid">

${data.flags.map(flag=>`

<div class="flag-card fc-red">

<div>

<div class="flag-title">${flag}</div>

<div class="flag-desc">Potential scam keyword detected</div>

</div>

</div>

`).join("")}

</div>

</div>

`

}



function saveHistory(result){

let history=JSON.parse(localStorage.getItem("scanHistory"))||[]

history.unshift({

text:result.text.slice(0,60),

verdict:result.verdict,

date:new Date().toLocaleString()

})

localStorage.setItem("scanHistory",JSON.stringify(history))

renderHistory()

}



function renderHistory(){

let history=JSON.parse(localStorage.getItem("scanHistory"))||[]

const historyList=document.getElementById("historyList")

historyList.innerHTML=""

history.forEach(item=>{

historyList.innerHTML+=`

<div class="history-card">

<div class="history-left">

<div class="hist-dot fake"></div>

<div>

<div class="hist-text">${item.text}</div>

<div class="hist-meta">${item.date}</div>

</div>

</div>

<div class="hist-verdict">${item.verdict}</div>

</div>

`

})

}



renderHistory()



/* TAB SWITCHING */

const navItems=document.querySelectorAll(".nav-item")

const tabs=document.querySelectorAll(".tab-panel")

navItems.forEach(btn=>{

btn.addEventListener("click",()=>{

navItems.forEach(b=>b.classList.remove("active"))
tabs.forEach(t=>t.classList.remove("active"))

btn.classList.add("active")

document.getElementById(btn.dataset.tab).classList.add("active")

})

})