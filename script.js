const terminal = document.getElementById('terminal')
const input = document.getElementById('input')
const prefix = '<span class="prefix">sncomputerguru@javaboy:</span>'

const data = {
  help: `Available commands:

<strong class="label-class">about<strong>    : <span class="help-desc">About me and background</span>
<strong class="label-class">contact<strong>  : <span class="help-desc">How to reach me</span>
<strong class="label-class">skills<strong>   : <span class="help-desc">Programming languages and tools</span>
<strong class="label-class">projects<strong> : <span class="help-desc">Overview of my projects</span>
<strong class="label-class">education<strong>: <span class="help-desc">My academic qualifications</span>
<strong class="label-class">resume<strong>   : <span class="help-desc">Download my resume</span>
<strong class="label-class">clear<strong>    : <span class="help-desc">Clear the terminal screen</span>
`,



  about: `<span class="name-span"><strong>Ndivho Shilling:</strong></span>
-<strong>Final-year Computer Science</strong> student with a strong foundation in data analysis, software development, and machine learning.

-Interned at <strong>Quantify Your Future</strong>, where I honed my skills in data cleaning, model building, and drawing data-driven conclusions.`,

  contact: `<strong>Email</strong>: shillingndivho4@gmail.com
<strong>Phone</strong>: 071 759 1732
<strong>LinkedIn</strong>: <a href="https://www.linkedin.com/in/shilling-ndivho-772472267/">https://www.linkedin.com/in/shilling-ndivho-772472267/</a>
<strong>GitHub</strong>: https://github.com/SNComputerGuru`,

  skills: `Python, Java, C++, HTML, CSS, JavaScript, Express.js, Node.js`,

  projects: `1. Anonymous Counseling
   Android app built in Java using Android Studio, SQL, and PHP. Allows clients and counselors to communicate anonymously.

2. University Research Collaboration
   A platform using React, Express, Node, MongoDB, and Jest for researchers to collaborate, manage funding, and track milestones.

3. Music Migrator V4
   A personal project built with Express.js, Node, Vanilla JS, HTML, CSS, Spotify and YouTube APIs. Migrates music from Spotify to YouTube Music.`,

  education: `BSc Computer Science:

<strong class="label-class">University</strong>: <span class="help-desc">University of the Witwatersrand</span>
<strong class="label-class">Expected Graduation:</strong> <span class="help-desc">2026 Jan</span>`,

  resume: `Download Resume: <a href="https://download1320.mediafire.com/2jgly1k0ohvg2yik_ThSppQOQrBDJmNBXualcdBcdZiKtoklY-HiapyPn7-d9mtjuC4gPvR2a4bMSeEkQjI4zVNJfHN8HQTbfxvKEfvJokk17ubN-76jfKH0BavGEuARKHW31ZYRMMppXFMXnDLnd9kw27sfJeQ__qX4KUm6i00j_csB/xqp1ji3ffn87ds0/Ndivho+Shilling+CV.pdf">Link to Resume PDF</a>`,
}

function printLine(text, className = '') {
  const line = document.createElement('div')
  line.innerHTML = text
  if (className) line.classList.add(className)
  terminal.appendChild(line)
  terminal.scrollTop = terminal.scrollHeight
}

function handleCommand(cmd) {
  if (cmd === 'clear') {
    terminal.innerHTML = ''
    initTerminal()
    return
  }
  const output = data[cmd]
  if (output) {
    printLine(`<pre class="output">${output}</pre>`)
  } else {
    printLine(`<span class="error">Command not found: ${cmd}</span>`)
  }
}

function initTerminal() {
  printLine(`<span class="welcome">Welcome to Ndivho Shilling's portfolio terminal</span>`)
  printLine(`<span class="info">Type <span class="command-highlight"><strong>"help"</strong></span> to get started or <span class="command-highlight"><strong>"clear"</strong></span> to clear the terminal.</span>`)
}

input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const cmd = input.value.trim()
    printLine(`${prefix} ${cmd}`, 'input-line-copy')
    handleCommand(cmd)
    input.value = ''
  }
})

input.addEventListener('input', function () {
  document.getElementById('cursor').style.display = input.value ? 'none' : 'inline';
})


initTerminal()

const cursor = document.getElementById('cursor')

function handleCursorVisibility() {
  input.addEventListener('focus', () => {
    cursor.style.display = 'none'
  })

  input.addEventListener('blur', () => {
    if (!input.value) {
      cursor.style.display = 'inline'
    }
  })
}

handleCursorVisibility()
