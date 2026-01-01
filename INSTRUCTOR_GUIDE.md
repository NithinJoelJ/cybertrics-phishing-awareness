# Instructor's Guide - Phishing Awareness Demo

## 🎓 Teaching Objectives

### What Students Will Learn

1. **Social Engineering Fundamentals**
   - How attackers manipulate psychology
   - The difference between hacking and social engineering
   - Real-world examples of phishing

2. **Consent & Permissions**
   - Why browsers ask for permissions
   - What data is visible vs. hidden
   - User control over data collection

3. **Risk Awareness**
   - What information is leaked by websites
   - Device fingerprinting concepts
   - IP-based tracking

4. **Defense Strategies**
   - Verification techniques
   - Permission evaluation
   - Skepticism about requests

---

## 📋 Pre-Deployment Checklist

### 2-3 Days Before
- [ ] Read entire README.md and ETHICS.md
- [ ] Set up demo environment locally
- [ ] Test all functionality (demo + admin)
- [ ] Verify camera permissions work
- [ ] Document your organization's approval

### 1 Day Before
- [ ] Deploy to ngrok or cloud
- [ ] Test from multiple devices/networks
- [ ] Prepare student notification email
- [ ] Create debrief talking points
- [ ] Backup all files

### 1 Hour Before
- [ ] Start server and ngrok tunnel
- [ ] Verify admin dashboard working
- [ ] Test with one student (dry run)
- [ ] Have HTTPS URL ready
- [ ] Brief any co-instructors

---

## 📧 Student Notification Template

### Email Subject
```
🔐 Cybersecurity Awareness Training: Phishing Demo Tomorrow
```

### Email Body
```
Dear Class,

Tomorrow we'll conduct a hands-on cybersecurity awareness training that 
demonstrates how phishing attacks work.

KEY POINTS:
✓ This is AUTHORIZED educational training
✓ You will be asked to grant permission for camera access
✓ This is OPTIONAL - you can deny camera access
✓ All data is collected only in memory and deleted after class
✓ No data will be stored permanently
✓ This teaches social engineering, not hacking

WHAT TO EXPECT:
1. You'll receive a link to a "video preview" page
2. A security notice will appear asking for consent
3. You can choose to participate or exit (no data collected if you exit)
4. If you participate, your browser will request camera access
5. The demo takes about 2-3 minutes

LINK: [https://yoururl/demo]

If you have questions or concerns, please ask before starting.

See you tomorrow!
Professor X
```

---

## 🎬 In-Class Presentation Flow

### Phase 1: Introduction (5-10 minutes)

**Learning Objective:** Build context

"Today, we're exploring social engineering. Unlike hacking, which targets 
systems, social engineering targets people. Phishing is one of the most 
common attacks today."

**Discussion Points:**
- Ask: "Who has received a suspicious email or link?"
- Share: Real phishing examples (anonymize if possible)
- Explain: Why phishing works (urgency, trust, curiosity)

### Phase 2: Consent & Setup (5 minutes)

**Learning Objective:** Explain what will happen

"You're about to see a simulated phishing link. Here's what will happen:

1. You'll click a link (looks like a normal website)
2. A SECURITY NOTICE will appear (this is the real test)
3. You'll decide: Do I trust this? Do I grant permission?
4. We'll capture what you see on screen

This teaches you to THINK before clicking and before granting permissions."

**Key Points:**
- This is NOT a test of intelligence
- Phishing works on intelligent people
- The goal is awareness, not punishment
- Everyone makes mistakes
- Camera permission is optional

### Phase 3: Deployment (2-5 minutes per student)

**Instructions:**
1. "I'm sharing a link in the chat: [HTTPS_URL]"
2. "Open the link in a new tab"
3. "Read the page - what do you notice?"
4. "When you're ready, click to proceed"
5. "A security notice will appear. Read it carefully."
6. "Choose: Allow or Exit. Either choice is fine."
7. "If you allow, you may be asked for camera access"

**Instructor Actions:**
- Watch admin dashboard
- Note who participates
- Look for patterns
- Monitor for technical issues

### Phase 4: Live Dashboard Demo (3-5 minutes)

**Learning Objective:** Show data collection reality

"Let's look at what was captured..."

Pull up `/admin` dashboard on projector.

"Notice:
- **Timestamps:** When each person participated
- **Location:** Approximate city/country from IP
- **Screen Size:** Public metadata you leak to every website
- **Browser Info:** Device fingerprinting data
- **Camera Images:** Some of you granted access (optional)

This is what a PHISHING attacker sees. This is data you didn't realize 
you were leaking."

**Discussion Points:**
- "How many felt pressured to click?"
- "Did the 'professional' look make you trust it?"
- "Were you surprised by what was captured?"
- "Would you have clicked without the security notice?"

### Phase 5: Debrief & Learning (10-15 minutes)

**Learning Objective:** Extract key lessons

#### Discussion Questions

1. **Social Engineering**
   - "How did the page try to convince you?"
   - "What psychological tactics did it use?"
   - "Have you seen similar tactics in real phishing?"

2. **Permissions**
   - "What prompted you to grant camera access?"
   - "Why do you think the page asked for it?"
   - "When should you say NO to permission requests?"

3. **Awareness**
   - "What red flags did you notice?"
   - "How would you verify this was legitimate?"
   - "What would you do differently next time?"

4. **Real-World**
   - "How is this like actual phishing?"
   - "What's different about the real thing?"
   - "Who is at risk?"

#### Key Takeaways to Emphasize

1. **Phishing Works Because:**
   - It looks professional/legitimate
   - It uses psychological manipulation
   - It happens to everyone (even experts)
   - It's successful at scale

2. **Defenses:**
   - **PAUSE before clicking** - Is this expected?
   - **VERIFY the source** - Does this URL make sense?
   - **READ permission requests** - Do I really need this?
   - **BE SKEPTICAL** - Attackers are very good at impersonation

3. **Organizational Responsibility:**
   - Report suspicious links
   - Ask questions instead of assuming
   - Protect company data
   - Don't feel stupid if you fall for it

4. **Personal Responsibility:**
   - Use strong, unique passwords
   - Enable two-factor authentication
   - Update your software
   - Think before granting permissions

---

## 🎯 Classroom Variations

### Small Class (5-10 students)
- Everyone participates at same time
- Watch admin dashboard live
- Do immediate debrief
- **Time: 30 minutes total**

### Large Class (20+ students)
- Split into groups (Group A, Group B)
- Group A does demo while Group B watches
- Group B does demo while Group A sees results
- Combined debrief
- **Time: 45-60 minutes total**

### Remote/Hybrid
- Share screen of admin dashboard
- Students access link independently
- Use chat for questions
- Shared debrief discussion
- **Time: 40 minutes total**

### Asynchronous
- Share demo link 1 week before
- Students complete in their own time
- Collect results
- Discuss findings in next class
- **Time: 20 minutes in-class discussion**

---

## 📊 Metrics to Discuss

### During Debrief, Show

```
PARTICIPATION STATISTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Participants:     45 students
Demo Access Rate:       89% (40/45)
Camera Permission:      72% (29/40)
Geographic Diversity:   12 countries
Average Time:           2.3 minutes
```

### Key Insights

1. **Participation Rate**
   - "89% clicked through - this is realistic"
   - "Real attackers see similar rates"

2. **Permission Grants**
   - "72% granted camera access (optional)"
   - "Shows trust can be manipulated"

3. **Geographic Distribution**
   - "We have students from 12 countries"
   - "Real attackers work globally"

4. **Device Diversity**
   - Show browser/OS breakdown
   - Discuss device fingerprinting
   - Explain why attackers collect this

---

## 💡 Teaching Tips

### Do
✅ Make it interactive and fun
✅ Emphasize learning over punishment
✅ Use real-world examples
✅ Allow questions and discussion
✅ Share your own phishing stories
✅ Celebrate awareness, not blame
✅ Follow up with resources

### Don't
❌ Shame students who clicked
❌ Make it feel like a test
❌ Rush through the debrief
❌ Oversimplify the topic
❌ Force camera participation
❌ Dismiss their concerns
❌ Stop at the demo (debrief is key!)

---

## 🔗 Follow-Up Resources

### Email to Send After Class

```
Subject: Phishing Awareness - Resources & Reminders

Hi Class,

Great work on today's awareness training! Here are resources 
to reinforce what you learned:

PHISHING BASICS
- [OWASP Phishing Guide](https://owasp.org)
- [KnowBe4 Training](https://knowbe4.com)

REAL-WORLD EXAMPLES
- [FBI Phishing Alerts](https://www.fbi.gov)
- [SANS Phishing Reports](https://www.sans.org)

PERSONAL SECURITY
- Setup 2FA: [NIST Guide](https://csrc.nist.gov/)
- Password Manager: Bitwarden, 1Password, Dashlane
- VPN: ProtonVPN, Mullvad

NEXT STEPS
- Report suspicious emails to IT
- Ask before clicking strange links
- Share this training with colleagues
- Review your email security settings

Questions? Email me or visit office hours.

Professor X
```

### Assignment Ideas

1. **Reflection Essay**
   "How would you respond if this happened in real life?"

2. **Case Study**
   "Research a real phishing attack and present findings"

3. **Security Audit**
   "Check your own email for phishing attempts"

4. **Teaching Others**
   "Teach someone else what you learned"

5. **Policy Review**
   "Review your organization's phishing policy"

---

## 🛠️ Troubleshooting During Class

### Student's Link Doesn't Work
```
Likely causes:
1. Wrong URL (copy-paste carefully)
2. Network blocked (try WiFi instead of ethernet)
3. Browser issue (try different browser)

Solution:
- Verify URL is HTTPS
- Check internet connection
- Try in incognito mode
- Use Chrome, Firefox, or Safari
```

### Camera Permission Denied
```
This is GOOD - shows browser security works!

Explain:
"The browser is protecting you. You have control.
This is exactly what should happen with sensitive permissions."

Note: Inform them that's why the demo works - it respects 
browser security boundaries.
```

### Admin Dashboard Not Updating
```
Likely causes:
1. Auto-refresh disabled
2. Page not loaded yet
3. Server issue

Solution:
- Click "Refresh" button
- Wait a few seconds
- Check server terminal for errors
- Restart server if needed
```

### Too Few Participants
```
This is DATA!

Discuss:
"Why didn't everyone participate?"
- Skepticism (good!)
- Didn't trust the link
- Were busy
- Had camera concerns

This teaches: "Real attacks get rejected too."
```

---

## 📈 Assessing Learning

### Simple Assessment (Post-Class)

Ask students:

1. **Knowledge**
   - "What is social engineering?"
   - "Name three phishing tactics"
   - "What did we capture about your device?"

2. **Awareness**
   - "What will you do differently?"
   - "When would you report phishing?"
   - "How would you verify a suspicious link?"

3. **Application**
   - "Show me an example of a phishing email"
   - "What would you do if you received it?"
   - "Who would you tell?"

### Feedback Form

```
TRAINING FEEDBACK

1. I learned something new today
   ☐ Strongly Agree  ☐ Agree  ☐ Neutral  ☐ Disagree

2. I feel more aware of phishing risks
   ☐ Strongly Agree  ☐ Agree  ☐ Neutral  ☐ Disagree

3. I would handle suspicious links differently
   ☐ Strongly Agree  ☐ Agree  ☐ Neutral  ☐ Disagree

4. This training was worthwhile
   ☐ Strongly Agree  ☐ Agree  ☐ Neutral  ☐ Disagree

5. Comments/Suggestions:
   _________________________________
```

---

## 🔒 Post-Training Security

### Recommend Students Review

1. **Email Security**
   - Set up 2-factor authentication
   - Review security settings
   - Check forwarding rules
   - Verify recovery email/phone

2. **Browser Security**
   - Update to latest version
   - Enable auto-updates
   - Review extension permissions
   - Clear browsing data

3. **Password Management**
   - Create strong, unique passwords
   - Use password manager
   - Update important accounts
   - Avoid password reuse

4. **Awareness**
   - Mark suspicious emails
   - Report to IT immediately
   - Ask before trusting links
   - Verify with direct calls

---

## 📞 Frequently Asked Questions

### "Is this tool spyware?"
No. It respects browser security completely. It requires explicit 
consent and all user controls are maintained.

### "Can I use this in production?"
This demo is for training. For production environments, add:
- Authentication for admin dashboard
- Rate limiting
- Persistent database
- Audit logging
- GDPR compliance features

### "What if students have concerns?"
Respect concerns. Participation is truly optional. Explain:
- Why browser permissions exist
- That data is deleted after class
- That consent is always theirs
- That refusing is the right answer sometimes

### "Can I modify the demo?"
Yes! See code comments for customization points:
- Change consent message
- Adjust what data is collected
- Modify styling
- Add/remove geolocation

### "How do I ensure compliance?"
See ETHICS.md for full compliance guide. Key steps:
- Get organizational approval
- Notify participants in advance
- Collect consent
- Secure data
- Delete after use
- Document everything

---

## 📚 Additional Resources

### Teaching Cybersecurity
- SANS Institute Resources
- NIST Cybersecurity Framework
- OWASP Top 10
- ISACA Certifications

### Phishing Specific
- PhishingQuiz.com
- Phishing simulation tools
- Real-world case studies
- Industry reports

### Student Development
- Critical thinking skills
- Risk assessment
- Security decision-making
- Incident response basics

---

## 🎓 Course Integration

### Security Fundamentals Course
- Module 1: Intro to Social Engineering
- Module 2: Phishing Demo (Week 4-5)
- Module 3: Defense Strategies
- Module 4: Incident Response

### Practical Security Lab
- Setup phase (preparation)
- Execution phase (demo day)
- Analysis phase (dashboard review)
- Reflection phase (debrief & assessment)

### Capstone Project
- Students conduct own awareness training
- Deploy to smaller group
- Analyze results
- Present findings

---

## ✨ Success Metrics

You'll know the training was successful when:

✓ Students pause before clicking suspicious links  
✓ Students read permission request dialogs  
✓ Students ask questions about unfamiliar URLs  
✓ Students report suspicious emails to IT  
✓ Students discuss training with colleagues  
✓ Overall phishing incident rates decrease  
✓ Security culture improves  

---

## 📝 Notes for Future Offerings

After running the training once, document:

- [ ] How many students actually participated
- [ ] Which network/device issues arose
- [ ] What questions were most common
- [ ] Which talking points resonated
- [ ] How long it actually took
- [ ] What would you change next time
- [ ] Feedback from students
- [ ] Feedback from IT/security team

**Review and improve each cycle!**

---

## 🙏 Thank You

Thank you for teaching cybersecurity awareness! Every trained user 
makes organizations more secure and helps prevent real attacks.

Your students will think twice before clicking suspicious links, 
granting permissions blindly, and trusting unknown sources.

**That's the goal: Awareness saves lives (and data).**

---

**Questions? Check README.md, ETHICS.md, or code comments!**

**Good luck! You've got this! 🚀**
