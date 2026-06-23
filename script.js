// Ensure DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // Set dynamic current year in footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .btn-nav');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when links are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // SKILLS INTERACTIVE DASHBOARD
    // ==========================================================================
    const skillsData = {
        offensive: [
            { name: "Web App Pentesting", level: "90%", desc: "Advanced" },
            { name: "Active Directory Attacks", level: "85%", desc: "Advanced" },
            { name: "Privilege Escalation (Linux/Win)", level: "88%", desc: "Advanced" },
            { name: "Network Penetration Testing", level: "86%", desc: "Advanced" },
            { name: "API Security Testing", level: "85%", desc: "Advanced" },
            { name: "Binary Exploitation & Reverse Eng", level: "70%", desc: "Intermediate" },
            { name: "Metasploit & Burp Suite", level: "92%", desc: "Expert" },
            { name: "Wireshark & Nessus", level: "85%", desc: "Advanced" }
        ],
        programming: [
            { name: "Python (Scripting & Automation)", level: "85%", desc: "Advanced" },
            { name: "Bash & PowerShell Scripting", level: "80%", desc: "Intermediate/High" },
            { name: "Dart (Flutter Mobile Dev)", level: "85%", desc: "Advanced" },
            { name: "C# (.NET Development)", level: "75%", desc: "Intermediate" }
        ],
        mobile: [
            { name: "Flutter Framework", level: "88%", desc: "Advanced" },
            { name: "Cross-Platform App Development", level: "85%", desc: "Advanced" },
            { name: "API Integration", level: "90%", desc: "Advanced" }
        ],
        platforms: [
            { name: "Linux (Kali, Ubuntu)", level: "90%", desc: "Advanced" },
            { name: "Git & GitHub", level: "85%", desc: "Advanced" },
            { name: "HackTheBox & TryHackMe", level: "95%", desc: "Expert" }
        ]
    };

    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillsDisplay = document.getElementById('skills-display');

    function renderSkills(category) {
        if (!skillsDisplay) return;
        
        // Map category to color classes
        let accentClass = 'offensive';
        if (category === 'programming') accentClass = 'programming';
        if (category === 'mobile') accentClass = 'mobile';
        if (category === 'platforms') accentClass = 'platforms';

        const categoryData = skillsData[category] || [];
        
        const htmlContent = `
            <div class="skill-category-group active" data-group="${category}">
                ${categoryData.map(skill => `
                    <div class="skill-item">
                        <div class="skill-info">
                            <span class="skill-name">${skill.name}</span>
                            <span class="skill-percentage">${skill.desc}</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: 0%;"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        skillsDisplay.innerHTML = htmlContent;

        // Animate progress bars from 0% to level
        setTimeout(() => {
            const fills = skillsDisplay.querySelectorAll('.skill-fill');
            categoryData.forEach((skill, index) => {
                if (fills[index]) {
                    fills[index].style.width = skill.level;
                }
            });
        }, 50);
    }

    if (skillTabs.length > 0) {
        skillTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                skillTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const category = tab.getAttribute('data-category');
                renderSkills(category);
            });
        });
        
        // Initial load
        renderSkills('offensive');
    }

    // ==========================================================================
    // PORTFOLIO COMMAND TERMINAL
    // ==========================================================================
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.getElementById('terminal-body');
    
    let commandHistory = [];
    let historyIndex = -1;
    let isExecuting = false;

    // Command specifications
    const cmdList = {
        'help': 'List all available shell commands.',
        'about': 'Display professional profile summary.',
        'skills': 'List technical cybersecurity and software skills.',
        'experience': 'Outline professional timeline and roles.',
        'projects': 'Show highlights of security assessments & applications.',
        'certs': 'Verify certifications (HTB CPTS).',
        'socials': 'Print links to GitHub, LinkedIn, and HackTheBox.',
        'contact': 'Retrieve contact details (email, phone, location).',
        'audit': 'Perform simulated internal Active Directory pentest.',
        'clear': 'Clear terminal interface.'
    };

    if (terminalInput && terminalOutput && terminalBody) {
        
        // Focus terminal input when clicking anywhere inside the terminal window
        const terminalWindow = document.querySelector('.terminal-window');
        if (terminalWindow) {
            terminalWindow.addEventListener('click', () => {
                terminalInput.focus();
            });
        }

        // Process terminal commands
        terminalInput.addEventListener('keydown', (e) => {
            if (isExecuting) {
                e.preventDefault();
                return;
            }

            if (e.key === 'Enter') {
                const commandText = terminalInput.value.trim().toLowerCase();
                const currentVal = terminalInput.value.trim();
                
                // Add to history
                if (currentVal) {
                    commandHistory.push(currentVal);
                    historyIndex = commandHistory.length;
                }
                
                // Print command prompt
                printLine(`guest@masood.engineer:~$ ${currentVal}`, 'terminal-prompt-echo');
                
                // Execute command logic
                if (currentVal !== '') {
                    executeCommand(commandText);
                }
                
                terminalInput.value = '';
                scrollToBottom();
            }
            
            // History navigation (Arrow Up)
            else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (commandHistory.length > 0 && historyIndex > 0) {
                    historyIndex--;
                    terminalInput.value = commandHistory[historyIndex];
                }
            }
            
            // History navigation (Arrow Down)
            else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    terminalInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                }
            }
            
            // Command completion (Tab)
            else if (e.key === 'Tab') {
                e.preventDefault();
                const inputVal = terminalInput.value.trim().toLowerCase();
                if (!inputVal) return;
                
                const matches = Object.keys(cmdList).filter(c => c.startsWith(inputVal));
                if (matches.length === 1) {
                    terminalInput.value = matches[0];
                } else if (matches.length > 1) {
                    printLine(`guest@masood.engineer:~$ ${terminalInput.value}`, 'terminal-prompt-echo');
                    printLine(matches.join('    '), 'system-msg');
                    scrollToBottom();
                }
            }
        });
    }

    function printLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `output-line ${className}`;
        line.innerHTML = text;
        terminalOutput.appendChild(line);
    }

    function scrollToBottom() {
        if (terminalBody) {
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    }

    function executeCommand(cmd) {
        const tokens = cmd.split(' ');
        const baseCmd = tokens[0];

        switch (baseCmd) {
            case 'help':
                printLine('Available Commands:', 'cmd-highlight');
                Object.entries(cmdList).forEach(([c, d]) => {
                    printLine(`  <span class="cmd-highlight">${c.padEnd(12)}</span> - ${d}`);
                });
                break;
                
            case 'about':
                printLine('Masood Ur Rehman - Professional Profile:', 'cmd-highlight');
                printLine('Offensive Security Engineer & Penetration Tester. Solid background in software engineering, focused on network and web application penetration testing, Active Directory security, and code analysis.');
                printLine('Certification: HTB Certified Penetration Testing Specialist (CPTS).');
                break;
                
            case 'skills':
                printLine('Technical Skills Inventory:', 'cmd-highlight');
                printLine('<span class="cmd-highlight">[Offensive Security]</span> Burp Suite, Metasploit, Web App Pentesting, Active Directory, API Testing, Reverse Engineering');
                printLine('<span class="cmd-highlight">[Programming]</span> Python, Bash/PowerShell, Dart, C#');
                printLine('<span class="cmd-highlight">[Mobile Dev]</span> Flutter Framework, Cross-Platform Android/iOS development');
                printLine('<span class="cmd-highlight">[Platforms]</span> Linux (Kali, Ubuntu), Git, HackTheBox, TryHackMe');
                break;
                
            case 'experience':
                printLine('Professional Timeline:', 'cmd-highlight');
                printLine('  <span class="cmd-highlight">Jul 2025 - Present</span> : Independent Security Researcher (Vulnerability Research, CTFs)');
                printLine('  <span class="cmd-highlight">Mar 2024 - Jun 2025</span> : Freelance Cybersecurity Consultant & Software Engineer');
                break;
                
            case 'projects':
                printLine('Featured Projects:', 'cmd-highlight');
                printLine('  • <span class="cmd-highlight">Web Application Pentest</span> - Discovered OWASP Top 10 vulnerabilities and secure coding solutions.');
                printLine('  • <span class="cmd-highlight">Active Directory Security Audit</span> - Evaluated domain controller path layouts & weak setups.');
                printLine('  • <span class="cmd-highlight">DeOldify Mobile App</span> - Flutter-based AI black & white photo colorizer (Google Play Store).');
                break;
                
            case 'certs':
                printLine('Certifications:', 'cmd-highlight');
                printLine('  • **HTB Certified Penetration Testing Specialist (CPTS)** - HackTheBox [Active]');
                printLine('    Verify Credential: <a href="https://profile.hackthebox.com/profile/019de085-230c-73d5-bbd7-3c4393de5ffd/certificate/HTBCERT-A79D19F7D1" target="_blank" style="color: var(--accent-cyber)">Credential Link ↗</a>');
                break;
                
            case 'socials':
                printLine('Social Networks:', 'cmd-highlight');
                printLine('  • GitHub:   <a href="https://github.com/nothing-all-glitch" target="_blank" style="color: var(--accent-cyber)">github.com/nothing-all-glitch ↗</a>');
                printLine('  • LinkedIn: <a href="https://linkedin.com/in/masood-ur-rehman-848400206" target="_blank" style="color: var(--accent-cyber)">linkedin.com/in/masood-ur-rehman... ↗</a>');
                printLine('  • HTB:      <a href="https://profile.hackthebox.com/profile/019de085-230c-73d5-bbd7-3c4393de5ffd" target="_blank" style="color: var(--accent-cyber)">profile.hackthebox.com/... ↗</a>');
                break;
                
            case 'contact':
                printLine('Contact Channels:', 'cmd-highlight');
                printLine('  • Email: <a href="mailto:masoodbarkiwork@gmail.com" style="color: var(--accent-cyber)">masoodbarkiwork@gmail.com</a>');
                printLine('  • Phone: <a href="tel:+923498924482" style="color: var(--accent-cyber)">+92 349 892 4482</a>');
                printLine('  • Location: Pakistan (Open to Remote / Relocation)');
                break;
                
            case 'clear':
                terminalOutput.innerHTML = '';
                break;
                
            case 'audit':
                runSimulatedAudit();
                break;
                
            default:
                printLine(`Command not found: <span style="color: #ff5f56">${baseCmd}</span>. Type <span class="cmd-highlight">help</span> for a list of valid options.`, 'system-msg');
        }
    }

    // High-tech Active Directory Pentest simulator
    function runSimulatedAudit() {
        isExecuting = true;
        terminalInput.disabled = true;
        
        const scanSteps = [
            { text: '[INFO] Initializing Active Directory pentesting module...', delay: 100 },
            { text: '[INFO] Launching domain controller host discovery...', delay: 600 },
            { text: '[INFO] Target Identified: dc.masood.engineer (IP: 10.10.10.100)', delay: 1100 },
            { text: '[INFO] Running port scan (Nmap -p 135,139,445,389)...', delay: 1600 },
            { text: '[WARN] SMB signing is disabled on target host dc.masood.engineer.', delay: 2100 },
            { text: '[INFO] Querying LDAP directory for user accounts...', delay: 2600 },
            { text: '[INFO] Running BloodHound session to collect AD object relationships...', delay: 3100 },
            { text: '[INFO] Performing AS-REP roasting vulnerability checks...', delay: 3700 },
            { text: '[CRIT] User account "mrehman" has "Do not require Kerberos preauthentication" enabled!', delay: 4200 },
            { text: '[INFO] Requesting TGT from KDC and dumping password hash...', delay: 4700 },
            { text: '[INFO] Attempting to crack hash via Hashcat (Rule: RockYou)...', delay: 5200 },
            { text: '==================================================', delay: 5600 },
            { text: 'PENTEST SIMULATION COMPLETED: 1 Critical, 1 Warning.', delay: 5700 },
            { text: 'Compromised Target: User "mrehman" (Domain Admin path found).', delay: 5900 },
            { text: 'Recommendation: Enable Kerberos preauthentication and enforce SMB signing.', delay: 6100 },
            { text: '==================================================', delay: 6200 },
            { text: '[SUCCESS] AD pentest simulator finished. Input unlocked.', delay: 6400 }
        ];

        scanSteps.forEach(step => {
            setTimeout(() => {
                let colorClass = 'system-msg';
                if (step.text.includes('[CRIT]')) colorClass = 'text-crit';
                if (step.text.includes('[WARN]')) colorClass = 'text-warn';
                if (step.text.includes('[SUCCESS]')) colorClass = 'cmd-highlight';
                
                // Add custom coloring classes inline
                let lineText = step.text;
                if (step.text.includes('[CRIT]')) lineText = lineText.replace('[CRIT]', '<span style="color: #ff5f56; font-weight: bold;">[CRIT]</span>');
                if (step.text.includes('[WARN]')) lineText = lineText.replace('[WARN]', '<span style="color: #ffbd2e; font-weight: bold;">[WARN]</span>');
                if (step.text.includes('[INFO]')) lineText = lineText.replace('[INFO]', '<span style="color: #6366F1;">[INFO]</span>');
                
                printLine(lineText, colorClass);
                scrollToBottom();
                
                // Re-enable input at the end
                if (step === scanSteps[scanSteps.length - 1]) {
                    isExecuting = false;
                    terminalInput.disabled = false;
                    terminalInput.focus();
                }
            }, step.delay);
        });
    }

    // ==========================================================================
    // CONTACT FORM EMAIL GENERATOR
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            if (!name || !email || !subject || !message) {
                alert('Please fill out all fields.');
                return;
            }

            // Build standard mailto string
            const emailReceiver = 'masoodbarkiwork@gmail.com';
            const emailSubject = encodeURIComponent(`[masood.engineer] ${subject}`);
            const emailBody = encodeURIComponent(
                `Hi Masood,\n\nYou have a new message from your developer profile website:\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}\n\n` +
                `Regards,\n${name}`
            );
            
            const mailtoUrl = `mailto:${emailReceiver}?subject=${emailSubject}&body=${emailBody}`;
            
            // Open user's email client
            window.location.href = mailtoUrl;
        });
    }

    // ==========================================================================
    // NAVBAR LINKS ACTIVE LINK HIGHLIGHTER
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navAnchors = document.querySelectorAll('.nav-link');

    function highlightActiveSection() {
        let scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset to trigger early
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navAnchors.forEach(anchor => {
                    anchor.classList.remove('active');
                    if (anchor.getAttribute('href') === `#${sectionId}`) {
                        anchor.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);
});
