function getSarcasticReplyBasedOnContent(emailText) {
  const lowerText = emailText.toLowerCase();

  console.log('[Sarcasm.io] Email text extracted:', lowerText);

  const meetingKeywords = [
    "meeting", "let's sync", "calendar invite", "zoom", "google meet", "video conference", "stand-up", "call schedule"
  ];
  const approvalKeywords = [
    "please approve", "approval", "sign off", "ok to proceed", "could you approve", "pending your approval"
  ];
  const offerKeywords = [
    "special offer", "discount", "limited time", "deal", "exclusive", "promotion", "free trial", "sale"
  ];
  const hrKeywords = [
    "leave request", "vacation request", "payslip", "benefit", "reimbursement", "hr", "timesheet", "payroll"
  ];
  const docKeywords = [
    "please review", "attached", "attachment", "shared with you", "google docs", "collaborate", "document"
  ];
  const requestKeywords = [
    "please", "kindly", "would you", "could you", "request", "appreciate", "when you have time"
  ];
  const eventKeywords = [
    "webinar", "party", "celebration", "event invitation", "join us", "RSVP", "networking", "conference"
  ];
  const followupKeywords = [
    "follow up", "reminder", "checking in", "just wanted to", "second request", "gentle reminder", "urgent"
  ];
  const feedbackKeywords = [
    "feedback", "survey", "questionnaire", "rate", "review", "tell us", "your opinion", "customer satisfaction"
  ];

  const sarcasticReplies = {
    meeting: [
      "Could this meeting BE any more necessary?",
      "Meetings: where minutes are kept and hours are lost.",
      "Another meeting? I’m already declining in spirit.",
      "Is it me, or are these endless meetings just a cry for attention?"
    ],
    approval: [
      "Oh, sure, let me just drop everything and sign away my soul.",
      "Approval? Could I BE more thrilled to say yes?",
      "If approving this is wrong, I don’t want to be right.",
      "Your approval is the highlight of my day. Really."
    ],
    offer: [
      "Another ‘amazing’ offer? I live for this excitement.",
      "Discounts, deals, and me pretending to care — classic combo.",
      "Offer accepted! (In my dreams)",
      "And here I thought my inbox was safe from sales. Silly me."
    ],
    hr: [
      "Leave request approved. Now, how about a raise?",
      "Payroll updates: because money is overrated.",
      "HR emails, making me question my life choices daily.",
      "Timesheets again? This is my ‘could I BE more bored?’ moment."
    ],
    doc: [
      "Oh joy, another attachment to ignore.",
      "Documents to review: the adult version of homework.",
      "Let’s collaborate… or I’ll just pretend to.",
      "Attachments: because patience is a virtue I clearly lack."
    ],
    request: [
      "Could you *please* make my day more hectic? Thanks.",
      "Your request has been prioritized to the bottom of my list.",
      "I’d love to help, but sarcasm isn’t a recognized skill yet.",
      "Requests like these always brighten my procrastination skills."
    ],
    event: [
      "Oh great, a party. Nothing says fun like social anxiety.",
      "Another event? My RSVP is a resounding ‘nope’.",
      "Can’t wait to be ‘networking’ while counting ceiling tiles.",
      "Event invitation? Finally, something to ignore with flair."
    ],
    followup: [
      "Another follow-up? I’m blushing from all this attention.",
      "Gentle reminder: sarcasm is my love language.",
      "If urgency had a face, it’d be yours right now.",
      "Checking in? I’m checking out."
    ],
    feedback: [
      "Feedback requested: prepare yourself for brutal honesty.",
      "Survey says... I’m not interested.",
      "Tell us your opinion! Mine’s ‘please stop emailing me’.",
      "Customer satisfaction? I rate this email a solid ‘meh’."
    ],
    generic: [
      "Could this email BE any more fascinating?",
      "Oh, you sent me an email? Great.",
      "Here’s my face pretending to be interested.",
      "Another email in my endless saga. Fantastic."
    ]
  };

  function containsKeyword(keywords) {
    return keywords.some(keyword => lowerText.includes(keyword));
  }

  if (containsKeyword(meetingKeywords)) return sarcasticReplies.meeting[Math.floor(Math.random() * sarcasticReplies.meeting.length)];
  if (containsKeyword(approvalKeywords)) return sarcasticReplies.approval[Math.floor(Math.random() * sarcasticReplies.approval.length)];
  if (containsKeyword(offerKeywords)) return sarcasticReplies.offer[Math.floor(Math.random() * sarcasticReplies.offer.length)];
  if (containsKeyword(hrKeywords)) return sarcasticReplies.hr[Math.floor(Math.random() * sarcasticReplies.hr.length)];
  if (containsKeyword(docKeywords)) return sarcasticReplies.doc[Math.floor(Math.random() * sarcasticReplies.doc.length)];
  if (containsKeyword(requestKeywords)) return sarcasticReplies.request[Math.floor(Math.random() * sarcasticReplies.request.length)];
  if (containsKeyword(eventKeywords)) return sarcasticReplies.event[Math.floor(Math.random() * sarcasticReplies.event.length)];
  if (containsKeyword(followupKeywords)) return sarcasticReplies.followup[Math.floor(Math.random() * sarcasticReplies.followup.length)];
  if (containsKeyword(feedbackKeywords)) return sarcasticReplies.feedback[Math.floor(Math.random() * sarcasticReplies.feedback.length)];

  return sarcasticReplies.generic[Math.floor(Math.random() * sarcasticReplies.generic.length)];
}

function extractVisibleEmailBody() {
  const candidates = Array.from(document.querySelectorAll('div.a3s'));
  let best = "";
  let maxLength = 0;
  candidates.forEach(div => {
    if (div.offsetParent !== null) {
      const text = div.innerText.trim();
      if (text.length > maxLength) {
        maxLength = text.length;
        best = text;
      }
    }
  });
  return best;
}

function openReplyAndInsertSarcasm(text) {
  const replyBox = document.querySelector('div[aria-label="Message Body"]');
  if (!replyBox) {
    const bottomButtonsContainer = document.querySelector('div.amn');
    if (bottomButtonsContainer) {
      const replyBtn = bottomButtonsContainer.querySelector('span[role="link"][class*="ams"]');
      if (replyBtn) {
        replyBtn.click();
        setTimeout(() => {
          const newReplyBox = document.querySelector('div[aria-label="Message Body"]');
          if (newReplyBox) {
            newReplyBox.innerText = text;
            newReplyBox.focus();
          }
        }, 300);
      }
    }
  } else {
    replyBox.innerText = text;
    replyBox.focus();
  }
}

function addSarcasmChip() {
  const bottomButtonsContainer = document.querySelector('div.amn');
  if (bottomButtonsContainer && !document.getElementById('sarcasm-chip')) {
    const emailText = extractVisibleEmailBody();
    const sarcasticText = getSarcasticReplyBasedOnContent(emailText);

    const chip = document.createElement('button');
    chip.id = 'sarcasm-chip';
    chip.innerText = sarcasticText;
    chip.className = 'sarcasm-chip';

    const spans = bottomButtonsContainer.querySelectorAll('span');
    if (spans.length > 1) {
      spans[1].parentNode.insertBefore(chip, spans[1].nextSibling);
    } else {
      bottomButtonsContainer.appendChild(chip);
    }

    chip.onclick = () => openReplyAndInsertSarcasm(sarcasticText);
  }
}

const observer = new MutationObserver(() => {
  addSarcasmChip();
});
observer.observe(document.body, { childList: true, subtree: true });
