const issueLibrary = {
  "return-defect": {
    focus: "Return defect response",
    tone: "Corrective and precise",
    guidance:
      "Address the defect exactly as pointed out in the notice. Clarify whether the issue arose from missing schedules, incomplete disclosures, validation errors, or mismatch in computation, and state the corrective action already taken or now being submitted.",
    strategy: [
      "Identify the exact defect code, portal validation issue, or missing disclosure before drafting the reply.",
      "State whether the defect has already been cured or whether corrected particulars are being filed with this response.",
      "Keep the response narrow and procedural unless the notice also questions income computation."
    ],
    risks: [
      "An incomplete cure may result in the return being treated as invalid.",
      "Differences between the reply and portal correction can trigger further clarification.",
      "If income changes after correction, the computation should be updated consistently."
    ],
    references: [
      "Provision For Filing Return of Income & Self Assessment.pdf",
      "Income Tax Liability - Computation and Optimisation.pdf"
    ],
    checklist: [
      "Attach corrected computation or revised data sheet.",
      "Confirm whether the return has been re-submitted or defect response filed on portal.",
      "Explain that the defect does not alter income, if that is the case."
    ]
  },
  "tds-mismatch": {
    focus: "TDS / AIS reconciliation",
    tone: "Evidence-led and reconciliatory",
    guidance:
      "Reconcile the mismatch using Form 26AS, AIS, TIS, Form 16 or Form 16A, books of account, and bank entries. Explain whether the mismatch is due to timing difference, reporting error by deductor, duplication, or incorrect PAN mapping.",
    strategy: [
      "Prepare a line-wise reconciliation between reported income and TDS-linked entries in 26AS or AIS.",
      "Separate timing differences from actual disputes in taxable income.",
      "Mention deductor correction follow-up if any entry is duplicated or incorrectly reported."
    ],
    risks: [
      "Unreconciled AIS or 26AS entries can be treated as undisclosed receipts.",
      "Claiming credit without matching income timing may invite adjustment.",
      "Missing certificate support weakens the reply where the deductor data is inconsistent."
    ],
    references: [
      "Advance Tax & TDS & TCS.pdf",
      "Salaries.pdf",
      "Income Tax from Other Resource.pdf"
    ],
    checklist: [
      "Prepare a line-by-line reconciliation between income offered and TDS reflected.",
      "Attach supporting certificates and bank proof for actual receipt.",
      "State if rectification by deductor is pending and provide correspondence if available."
    ]
  },
  "capital-gains": {
    focus: "Capital gains explanation",
    tone: "Transaction-wise and computation-focused",
    guidance:
      "State the asset type, date of acquisition, date of transfer, cost, indexed cost if applicable, consideration, exemption claim, and supporting documents. Explain the legal basis for classification and computation clearly.",
    strategy: [
      "Build the reply around a transaction table with acquisition, transfer, and computation data.",
      "Explain classification, period of holding, and exemption conditions distinctly.",
      "Match the computation with deed values, broker notes, and payment trail."
    ],
    risks: [
      "Incorrect holding-period treatment can alter the tax head and rate materially.",
      "Exemption claims without documentary linkage may be disallowed.",
      "Stamp duty value or consideration mismatch can trigger deeper scrutiny."
    ],
    references: [
      "Capital Gain.pdf",
      "Deduction From Gross Total Income.pdf"
    ],
    checklist: [
      "Attach sale deed, purchase deed, broker statement, or contract note.",
      "Provide capital gain working with dates and cost basis.",
      "Include exemption evidence such as investment proof if any claim is made."
    ]
  },
  "house-property": {
    focus: "House property income reply",
    tone: "Fact-specific and documentary",
    guidance:
      "Explain ownership, usage, let-out or self-occupied status, rent received or annual value basis, interest deduction, and municipal taxes. Keep the property-wise working transparent.",
    strategy: [
      "Describe each property separately with ownership, usage, and income details.",
      "Support deductions with property-wise workings and underlying proofs.",
      "Explain vacancy, co-ownership, or self-occupation facts directly where relevant."
    ],
    risks: [
      "Combined or vague property disclosures may cause confusion in annual value computation.",
      "Interest deduction claims need lender certificates and ownership nexus.",
      "Missing municipal tax proof can affect net annual value calculations."
    ],
    references: [
      "Income From House Property.pdf",
      "Deduction From Gross Total Income.pdf"
    ],
    checklist: [
      "Attach rent agreement, rent receipts, municipal tax proof, and loan interest certificate.",
      "Explain vacancy, co-ownership, or self-occupation facts where relevant.",
      "Provide property-wise income computation."
    ]
  },
  "business-income": {
    focus: "Business / profession response",
    tone: "Books-backed and explanatory",
    guidance:
      "Tie the explanation to books of account, turnover, ledgers, invoices, and business purpose. If an expense or receipt is questioned, explain its nature, tax treatment, and evidentiary support.",
    strategy: [
      "Link every disputed receipt or expense to books, ledgers, invoices, and bank movement.",
      "Reconcile return figures with financial statements wherever possible.",
      "Explain business purpose and normal practice instead of giving bare conclusions."
    ],
    risks: [
      "Ledger narration alone may not be enough without invoice or bank support.",
      "Mismatch between books and return figures can lead to a broader verification.",
      "Weak explanation of business purpose may result in disallowance."
    ],
    references: [
      "Profit & Gain from Bussines & Profession.pdf",
      "Aggregation Of Income, Set-off and Carry Forward Losses.pdf"
    ],
    checklist: [
      "Attach ledger extracts, invoices, and bank trail where relevant.",
      "Provide reconciliation between return figures and books.",
      "Clarify business purpose for disputed expenditure or receipt."
    ]
  },
  "deduction-claim": {
    focus: "Deduction claim substantiation",
    tone: "Compliance-oriented and concise",
    guidance:
      "Identify the precise deduction section involved, eligibility conditions, the amount claimed, and documentary proof. Show how each statutory condition is satisfied based on facts.",
    strategy: [
      "State the deduction section and amount upfront.",
      "Show each condition of eligibility in a short point-wise format.",
      "Map supporting receipts and certificates to the exact claim amount."
    ],
    risks: [
      "A deduction may fail even when payment is genuine if a statutory condition is missed.",
      "Amount mismatch between computation and evidence can weaken credibility.",
      "Generic explanations without section-specific support often trigger rejection."
    ],
    references: [
      "Deduction From Gross Total Income.pdf",
      "Salaries.pdf",
      "Income Tax Liability - Computation and Optimisation.pdf"
    ],
    checklist: [
      "Quote the relevant deduction section in the response.",
      "Attach receipts, certificates, and payment proofs.",
      "State the computation basis and any monetary limits applied."
    ]
  },
  "cash-deposit": {
    focus: "Source of cash / credit explanation",
    tone: "Source-based and chronological",
    guidance:
      "Explain the source, movement, and purpose of each material cash deposit or credit. Use dates, bank trail, books, withdrawals, prior savings, agricultural receipts, or other source records to demonstrate identity and genuineness where needed.",
    strategy: [
      "Prepare a chronology for each major deposit or credit instead of one combined explanation.",
      "Identify source, movement, and documentary trail for every material amount.",
      "Use bank trail and books together where the source comes from business or redeposit."
    ],
    risks: [
      "Unmatched deposits may be viewed as unexplained money or credits.",
      "Large aggregate explanations without transaction support are vulnerable.",
      "If source funds are cash-based, the surrounding records become especially important."
    ],
    references: [
      "Income Tax from Other Resource.pdf",
      "Profit & Gain from Bussines & Profession.pdf",
      "Salaries.pdf"
    ],
    checklist: [
      "Prepare a date-wise source summary for major deposits or credits.",
      "Attach bank statement, cash book, and supporting evidence for the source.",
      "Clarify whether deposits represent redeposit, business receipts, or exempt/known sources."
    ]
  },
  "loss-setoff": {
    focus: "Loss set-off / carry forward reply",
    tone: "Computation-led and technical",
    guidance:
      "Clarify the nature of loss, year of origin, filing status of the original return, eligibility for carry forward, and how set-off has been applied in the current year. Keep the year-wise movement of losses clear.",
    strategy: [
      "Prepare a year-wise movement schedule of the loss claimed.",
      "Show that the original return conditions for carry forward were satisfied.",
      "Separate head-wise treatment so the set-off logic is easy to verify."
    ],
    risks: [
      "Late filing in the year of loss may break carry-forward eligibility for some losses.",
      "Mixing capital, business, and house property losses can create incorrect set-off claims.",
      "Lack of original acknowledgments may weaken historical loss support."
    ],
    references: [
      "Aggregation Of Income, Set-off and Carry Forward Losses.pdf",
      "Capital Gain.pdf",
      "Profit & Gain from Bussines & Profession.pdf"
    ],
    checklist: [
      "Provide year-wise loss schedule and set-off working.",
      "Attach acknowledgment of original return where carry forward is claimed.",
      "Separate business, speculative, house property, and capital losses clearly."
    ]
  },
  "residential-status": {
    focus: "Residential status clarification",
    tone: "Rule-based and fact-specific",
    guidance:
      "Present the physical stay details, citizenship or origin facts if relevant, and the statutory test used to determine residential status. Then explain the scope of income offered based on that status.",
    strategy: [
      "Begin with a stay-day computation and the specific statutory test applied.",
      "Then connect the resulting status to the scope of income actually offered.",
      "Attach travel support so the conclusion appears mechanical and reliable."
    ],
    risks: [
      "A day-count mistake can change the entire basis of taxation.",
      "Foreign income treatment depends on the final residential classification.",
      "Passport or travel-log gaps may undermine the factual claim."
    ],
    references: [
      "Residence and Scope of  Total Income.pdf",
      "Income From Other Person Included in Assesse's Total Income.pdf"
    ],
    checklist: [
      "Attach passport, travel log, visa records, or stay calculation sheet.",
      "State the exact day-count used for the relevant previous year.",
      "Link the status conclusion to the income offered in the return."
    ]
  },
  other: {
    focus: "General notice reply",
    tone: "Formal and factual",
    guidance:
      "Break the notice into issue-wise allegations or queries, answer each one separately, and back every material statement with documents or computations. Avoid arguments without supporting facts.",
    strategy: [
      "Convert the notice into clear issue headings and answer each separately.",
      "Lead with facts and evidence before broader submissions.",
      "Keep the prayer aligned to the exact adjustment or clarification asked in the notice."
    ],
    risks: [
      "A general reply without point-wise answers may be treated as incomplete.",
      "Unsupported assertions can trigger follow-up notices or hearing pressure.",
      "Missing computation support reduces the effectiveness of an otherwise valid stand."
    ],
    references: [
      "Income Tax Liability - Computation and Optimisation.pdf",
      "Provision For Filing Return of Income & Self Assessment.pdf"
    ],
    checklist: [
      "Prepare point-wise replies to each issue in the notice.",
      "Attach computation and evidence for every disputed item.",
      "Review dates, section references, and factual statements before filing."
    ]
  }
};

const form = document.getElementById("notice-form");
const issueCategory = document.getElementById("issueCategory");
const issueFocus = document.getElementById("issueFocus");
const suggestedTone = document.getElementById("suggestedTone");
const issueGuidance = document.getElementById("issueGuidance");
const referenceList = document.getElementById("referenceList");
const submissionChecklist = document.getElementById("submissionChecklist");
const responseStrategy = document.getElementById("responseStrategy");
const riskWatch = document.getElementById("riskWatch");
const readinessLevel = document.getElementById("readinessLevel");
const readinessNote = document.getElementById("readinessNote");
const submissionPlan = document.getElementById("submissionPlan");
const submissionPlanNote = document.getElementById("submissionPlanNote");
const replySummary = document.getElementById("replySummary");
const replyDraft = document.getElementById("replyDraft");
const demoButton = document.getElementById("fillDemo");

function formatDate(dateValue) {
  if (!dateValue) {
    return "the applicable date";
  }

  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function splitItems(value, fallbackItems) {
  const items = value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);

  return items.length ? items : fallbackItems;
}

function createListItems(container, items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    container.appendChild(li);
  });
}

function updateGuidance() {
  const currentIssue = issueLibrary[issueCategory.value] || issueLibrary.other;
  issueFocus.textContent = currentIssue.focus;
  suggestedTone.textContent = currentIssue.tone;
  issueGuidance.textContent = currentIssue.guidance;
  createListItems(responseStrategy, currentIssue.strategy);
  createListItems(riskWatch, currentIssue.risks);
  createListItems(referenceList, currentIssue.references);
  createListItems(submissionChecklist, currentIssue.checklist);
}

function valueOf(id, fallback = "Not provided") {
  return document.getElementById(id).value.trim() || fallback;
}

function deriveReadiness(strength, missingDocumentsValue) {
  const hasGaps = Boolean(missingDocumentsValue && missingDocumentsValue !== "None identified");

  if (strength === "strong" && !hasGaps) {
    return {
      level: "High filing readiness",
      note: "The case appears document-backed and close to filing form."
    };
  }

  if (strength === "weak" || hasGaps) {
    return {
      level: "Needs evidence reinforcement",
      note: "Prepare or chase missing proofs before relying only on narrative submissions."
    };
  }

  return {
    level: "Moderate readiness",
    note: "The response is usable, but supporting papers should be reviewed carefully before filing."
  };
}

function deriveSubmissionPlan(mode, dueDate, strength) {
  const dueText = dueDate
    ? `Target completion before ${formatDate(dueDate)}.`
    : "Add the due date for sharper filing control.";

  if (mode === "hearing") {
    return {
      title: "Hearing-oriented response",
      note: `${dueText} Keep a concise written reply ready with annexures that can also support oral submissions.`
    };
  }

  if (mode === "both") {
    return {
      title: "Portal filing plus hearing backup",
      note: `${dueText} File a clean written response first and maintain an indexed annexure set for possible hearing.`
    };
  }

  return {
    title: strength === "weak" ? "Portal response with gap note" : "Portal-friendly response",
    note: `${dueText} Use a point-wise annexure-backed upload format to reduce follow-up queries.`
  };
}

function buildSummary(issue, answers) {
  return [
    `Case focus: ${issue.focus}.`,
    `Notice posture: ${answers.noticeSummary}`,
    `Department query map: ${answers.departmentQuestions}`,
    `Taxpayer stand: ${answers.position}`,
    `Key facts: ${answers.facts}`,
    `Support on hand: ${answers.documents}`,
    `Open gaps: ${answers.missingDocuments}`,
    `Relief sought: ${answers.relief}`
  ].join("\n\n");
}

function buildReplyDraft() {
  const issue = issueLibrary[issueCategory.value] || issueLibrary.other;
  const answers = {
    taxpayerName: valueOf("taxpayerName", "The Assessee"),
    pan: valueOf("pan"),
    assessmentYear: valueOf("assessmentYear"),
    noticeSection: valueOf("noticeSection"),
    noticeDate: formatDate(document.getElementById("noticeDate").value),
    dueDate: formatDate(document.getElementById("replyDueDate").value),
    noticeSummary: valueOf("noticeSummary"),
    departmentQuestions: valueOf("departmentQuestions"),
    facts: valueOf("facts"),
    position: valueOf("position"),
    documents: valueOf("documents"),
    missingDocuments: valueOf("missingDocuments", "None identified"),
    relief: valueOf("relief"),
    responseStrength: document.getElementById("responseStrength").value,
    submissionMode: document.getElementById("submissionMode").value
  };

  const readiness = deriveReadiness(answers.responseStrength, answers.missingDocuments);
  const plan = deriveSubmissionPlan(
    answers.submissionMode,
    document.getElementById("replyDueDate").value,
    answers.responseStrength
  );

  readinessLevel.textContent = readiness.level;
  readinessNote.textContent = readiness.note;
  submissionPlan.textContent = plan.title;
  submissionPlanNote.textContent = plan.note;
  replySummary.value = buildSummary(issue, answers);

  const questionList = splitItems(answers.departmentQuestions, [
    "The notice requires clarification on the issue highlighted above."
  ]);
  const documentList = splitItems(answers.documents, [
    "Relevant supporting documents will be furnished as available."
  ]);
  const gapList = splitItems(answers.missingDocuments, [
    "No material document gap has presently been identified."
  ]);

  return [
    "To,",
    "The Income Tax Officer / Concerned Authority",
    "",
    `Subject: Reply in response to notice under section ${answers.noticeSection} for Assessment Year ${answers.assessmentYear}`,
    "",
    "Respected Sir / Madam,",
    "",
    `On behalf of ${answers.taxpayerName} (PAN: ${answers.pan}), this reply is being submitted in connection with the notice issued under section ${answers.noticeSection} for Assessment Year ${answers.assessmentYear}. The notice is understood to have been issued on ${answers.noticeDate}, and the present response is being furnished within the time allowed, with the reply due on ${answers.dueDate}.`,
    "",
    "1. Brief background",
    answers.noticeSummary,
    "",
    "2. Issues raised in the notice",
    ...questionList.map((item, index) => `${index + 1}. ${item}`),
    "",
    "3. Facts of the case",
    answers.facts,
    "",
    "4. Taxpayer's explanation and stand",
    answers.position,
    "",
    issue.guidance,
    "",
    `In the present case, the taxpayer respectfully submits that the matter falls within the scope of ${issue.focus.toLowerCase()} and that the factual explanation stated above, read with the supporting records, may kindly be considered while examining the return and the notice response.`,
    "",
    "5. Supporting documents relied upon / being enclosed",
    ...documentList.map((item, index) => `${index + 1}. ${item}`),
    "",
    "6. Further compliance status",
    `The present response is being prepared with a ${answers.responseStrength} level of documentary support. The current follow-up points, if any, are as under:`,
    ...gapList.map((item, index) => `${index + 1}. ${item}`),
    "",
    "7. Prayer / relief sought",
    answers.relief,
    "",
    "In view of the facts stated above and the documents enclosed, it is respectfully requested that the explanation furnished may kindly be accepted and appropriate relief be granted in accordance with law.",
    "",
    "The assessee undertakes to provide any further clarification or documentary support that may be required.",
    "",
    "Thanking you,",
    "",
    "Yours faithfully,",
    answers.taxpayerName
  ].join("\n");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateGuidance();
  replyDraft.value = buildReplyDraft();
});

issueCategory.addEventListener("change", updateGuidance);

demoButton.addEventListener("click", () => {
  document.getElementById("taxpayerName").value = "Rahul Sharma";
  document.getElementById("pan").value = "ABCDE1234F";
  document.getElementById("assessmentYear").value = "2025-26";
  document.getElementById("noticeSection").value = "139(9)";
  document.getElementById("noticeDate").value = "2026-03-18";
  document.getElementById("issueCategory").value = "tds-mismatch";
  document.getElementById("replyDueDate").value = "2026-03-31";
  document.getElementById("noticeSummary").value =
    "The notice points out a mismatch between TDS reflected in Form 26AS and the income disclosed in the return.";
  document.getElementById("departmentQuestions").value =
    "Why income corresponding to certain TDS entries is not fully reflected in the return.\nWhy TDS credit has been claimed against entries allegedly not offered to tax.";
  document.getElementById("facts").value =
    "Part of the TDS appearing in Form 26AS relates to income accrued in the subsequent year and another entry appears to be duplicated by the deductor. The income actually received during the year has already been fully disclosed in the return.";
  document.getElementById("position").value =
    "The mismatch is only apparent and arises from timing difference and duplicate reporting by the deductor. The income taxable for the relevant year has already been duly disclosed, and only eligible TDS credit should be considered.";
  document.getElementById("responseStrength").value = "moderate";
  document.getElementById("submissionMode").value = "both";
  document.getElementById("documents").value =
    "Form 26AS, AIS summary, Form 16A, bank statement showing receipt dates, reconciliation statement, and email communication with the deductor.";
  document.getElementById("missingDocuments").value =
    "Updated correction confirmation from deductor is awaited.\nFinal TDS revision status on portal is pending.";
  document.getElementById("relief").value =
    "The reconciliation may kindly be accepted and no adverse adjustment may be made in respect of the mismatched entries.";

  updateGuidance();
  replyDraft.value = buildReplyDraft();
});

updateGuidance();
