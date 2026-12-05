const faqCategories = [
  "Admission",
  "Courses",
  "Fees & Payment",
  "Certificates",
  "Online Classes"
];

const faqItems = [
  {
    category: "Admission",
    question: "How do I enrol in a course?",
    answer: "Send an enquiry through our contact form or call us. Our team will help you choose a course, confirm the next batch, and complete your registration."
  },
  {
    category: "Admission",
    question: "Who can join SkillNest courses?",
    answer: "Our courses welcome students, job seekers, working professionals, and anyone who wants to build practical digital or communication skills. Check the course level for recommended prior experience."
  },
  {
    category: "Admission",
    question: "What should I bring for my first class?",
    answer: "Bring a notebook and a pen. We provide course guidance before your batch begins and will let you know if any additional materials are needed."
  },
  {
    category: "Admission",
    question: "Can I visit the academy before enrolling?",
    answer: "Yes. Contact us to arrange a visit to our Bhavnagar academy, meet the team, and discuss which learning path best fits your goals."
  },
  {
    category: "Courses",
    question: "Which course should I choose if I am a beginner?",
    answer: "Start with a course marked Beginner if you are new to the subject. If you are unsure, tell us about your goals and current experience and we can suggest a suitable course."
  },
  {
    category: "Courses",
    question: "Are the courses practical or theory-based?",
    answer: "Courses combine clear instruction with guided practice and activities so you can apply what you learn. Course projects and exercises vary by subject."
  },
  {
    category: "Courses",
    question: "How long do the courses take?",
    answer: "Course durations range from one to three months. See the Courses page for the duration and level of each course."
  },
  {
    category: "Courses",
    question: "Can I take more than one course?",
    answer: "Yes, you can enquire about multiple courses. Our team can help you check the schedule and plan a sequence that works with your availability."
  },
  {
    category: "Fees & Payment",
    question: "How much do courses cost?",
    answer: "Each course has a sample fee listed on the Courses page. Confirm the current fee and any applicable payment details with our admissions team before enrolling."
  },
  {
    category: "Fees & Payment",
    question: "How can I pay the course fee?",
    answer: "Ask our admissions team about currently available payment methods and payment timing when you register."
  },
  {
    category: "Fees & Payment",
    question: "Can I pay the course fee in instalments?",
    answer: "Please contact us to ask whether an instalment option is available for your selected course and batch."
  },
  {
    category: "Fees & Payment",
    question: "Are the fees shown online final?",
    answer: "Fees displayed on this website are sample content and may change. Confirm the current fee with SkillNest before completing your admission."
  },
  {
    category: "Certificates",
    question: "Will I receive a certificate after completing a course?",
    answer: "Learners who meet the course completion requirements receive a certificate. Your trainer can explain the specific requirements for your course."
  },
  {
    category: "Certificates",
    question: "What do I need to do to earn my certificate?",
    answer: "Attend and complete the course activities and any required assessments or projects. Your trainer will share the details for your batch."
  },
  {
    category: "Certificates",
    question: "When will my certificate be ready?",
    answer: "Certificates are provided after course completion requirements have been checked. Ask your trainer or the admissions team for the expected timing."
  },
  {
    category: "Online Classes",
    question: "Can I attend classes online?",
    answer: "Some learning options may be available online. Contact us to confirm whether online attendance is offered for your chosen course and upcoming batch."
  },
  {
    category: "Online Classes",
    question: "What do I need for an online class?",
    answer: "You generally need a reliable internet connection, a suitable device, and a quiet place to participate. We will share any course-specific setup details before your class."
  },
  {
    category: "Online Classes",
    question: "Can I switch between online and in-person classes?",
    answer: "Availability depends on the course and batch arrangements. Contact the academy before enrolling to discuss the format that suits you."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const groupsContainer = document.getElementById("faq-groups");
  const searchInput = document.getElementById("faq-search-input");
  const emptyMessage = document.getElementById("faq-empty");
  const filterButtons = Array.from(document.querySelectorAll("[data-faq-filter]"));

  if (!groupsContainer || !searchInput || !emptyMessage || filterButtons.length === 0) {
    console.error("The FAQ page is missing required controls.");
    return;
  }

  const groupElements = new Map();
  const questionElements = [];

  function appendHighlightedText(element, text, terms) {
    element.replaceChildren();
    if (terms.length === 0) {
      element.textContent = text;
      return;
    }

    const lowerText = text.toLocaleLowerCase();
    const ranges = [];
    terms.forEach((term) => {
      let start = 0;
      while ((start = lowerText.indexOf(term, start)) !== -1) {
        ranges.push({ start, end: start + term.length });
        start += term.length;
      }
    });

    ranges.sort((left, right) => left.start - right.start || left.end - right.end);
    const mergedRanges = [];
    ranges.forEach((range) => {
      const previous = mergedRanges[mergedRanges.length - 1];
      if (previous && range.start <= previous.end) {
        previous.end = Math.max(previous.end, range.end);
      } else {
        mergedRanges.push({ start: range.start, end: range.end });
      }
    });

    let cursor = 0;
    mergedRanges.forEach((range) => {
      if (range.start > cursor) {
        element.appendChild(document.createTextNode(text.slice(cursor, range.start)));
      }
      const mark = document.createElement("mark");
      mark.textContent = text.slice(range.start, range.end);
      element.appendChild(mark);
      cursor = range.end;
    });
    if (cursor < text.length) {
      element.appendChild(document.createTextNode(text.slice(cursor)));
    }
  }

  function createQuestionItem(faq, index, accordionId) {
    const item = document.createElement("div");
    item.className = "accordion-item faq-item";
    item.dataset.category = faq.category;

    const heading = document.createElement("h3");
    heading.className = "accordion-header";
    const button = document.createElement("button");
    button.className = "accordion-button collapsed";
    button.type = "button";
    button.dataset.bsToggle = "collapse";
    button.dataset.bsTarget = `#faq-answer-${index}`;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", `faq-answer-${index}`);

    const questionText = document.createElement("span");
    button.appendChild(questionText);
    heading.appendChild(button);

    const collapse = document.createElement("div");
    collapse.id = `faq-answer-${index}`;
    collapse.className = "accordion-collapse collapse";
    collapse.dataset.bsParent = `#${accordionId}`;
    const answerBody = document.createElement("div");
    answerBody.className = "accordion-body faq-answer";
    collapse.appendChild(answerBody);
    item.append(heading, collapse);

    questionElements.push({
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
      item,
      questionText,
      answerBody
    });
    return item;
  }

  faqCategories.forEach((category, categoryIndex) => {
    const categoryId = `faq-category-${categoryIndex}`;
    const accordionId = `faq-accordion-${categoryIndex}`;
    const group = document.createElement("section");
    group.className = "faq-category-group";
    group.setAttribute("aria-labelledby", `${categoryId}-heading`);

    const heading = document.createElement("h2");
    heading.id = `${categoryId}-heading`;
    heading.className = "faq-category-heading";
    heading.textContent = category;

    const accordion = document.createElement("div");
    accordion.id = accordionId;
    accordion.className = "accordion faq-accordion";

    faqItems
      .filter((faq) => faq.category === category)
      .forEach((faq) => accordion.appendChild(createQuestionItem(faq, questionElements.length, accordionId)));

    group.append(heading, accordion);
    groupsContainer.appendChild(group);
    groupElements.set(category, group);
  });

  function updateFaqs() {
    const activeCategory = document.querySelector("[data-faq-filter].is-active")?.dataset.faqFilter || "All";
    const terms = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let visibleCount = 0;

    questionElements.forEach((faq) => {
      const searchableText = `${faq.question} ${faq.answer}`.toLocaleLowerCase();
      const categoryMatches = activeCategory === "All" || faq.category === activeCategory;
      const queryMatches = terms.every((term) => searchableText.includes(term));
      const isVisible = categoryMatches && queryMatches;

      faq.item.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
      appendHighlightedText(faq.questionText, faq.question, terms);
      appendHighlightedText(faq.answerBody, faq.answer, terms);
    });

    groupElements.forEach((group, category) => {
      const hasVisibleQuestion = questionElements.some(
        (faq) => faq.category === category && !faq.item.hidden
      );
      group.hidden = !hasVisibleQuestion;
    });
    emptyMessage.hidden = visibleCount > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filter) => {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      updateFaqs();
    });
  });

  searchInput.addEventListener("input", updateFaqs);
  updateFaqs();
});
