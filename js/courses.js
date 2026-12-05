const courses = [
  {
    id: "basic-computer-ms-office",
    name: "Basic Computer & MS Office",
    category: "Computer Basics",
    duration: "2 months",
    level: "Beginner",
    fee: 3500,
    image: "https://picsum.photos/seed/basic-computer/800/600",
    description:
      "Build confidence using a computer and the tools used every day at school and work. Practice essential computer skills, organize files, create documents, and work with spreadsheets and presentations.",
    syllabus: [
      "Computer basics, hardware, and operating systems",
      "Typing, desktop navigation, and file management",
      "Microsoft Word documents and formatting",
      "Microsoft Excel worksheets, formulas, and charts",
      "PowerPoint presentations and slide design",
      "Email, internet safety, and practical tasks"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "tally-prime-gst",
    name: "Tally Prime with GST",
    category: "Accounting",
    duration: "2 months",
    level: "Beginner–Intermediate",
    fee: 5500,
    image: "https://picsum.photos/seed/tally-prime/800/600",
    description:
      "Learn practical bookkeeping and accounting workflows with Tally Prime. Set up a company, record transactions, manage inventory, and understand GST entries and reports through guided exercises.",
    syllabus: [
      "Company creation and Tally Prime navigation",
      "Groups, ledgers, and accounting vouchers",
      "Sales, purchases, receipts, and payments",
      "Inventory, stock groups, and stock tracking",
      "GST setup, invoicing, and tax entries",
      "Financial statements and GST reports"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "web-design-html-css-js",
    name: "Web Design (HTML CSS JS)",
    category: "Web Development",
    duration: "3 months",
    level: "Beginner",
    fee: 8500,
    image: "https://picsum.photos/seed/web-design/800/600",
    description:
      "Learn how to plan and build responsive websites from the ground up. Combine HTML, CSS, and JavaScript to create accessible pages, add interactions, and publish a finished portfolio project.",
    syllabus: [
      "Web foundations, browsers, and page structure",
      "Semantic HTML and accessible forms",
      "CSS layout, responsive design, and Bootstrap",
      "JavaScript fundamentals and DOM interactions",
      "Building and testing a multi-page website",
      "Portfolio project and publishing basics"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "python-programming",
    name: "Python Programming",
    category: "Programming",
    duration: "3 months",
    level: "Beginner",
    fee: 7500,
    image: "https://picsum.photos/seed/python-programming/800/600",
    description:
      "Start programming with Python through clear explanations and hands-on practice. Learn to break down problems, write readable programs, work with data, and complete small projects of your own.",
    syllabus: [
      "Python setup, syntax, and variables",
      "Strings, numbers, and input/output",
      "Conditions, loops, and problem-solving",
      "Functions, lists, dictionaries, and modules",
      "Files, errors, and debugging fundamentals",
      "Small practical programs and a final project"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "graphic-design",
    name: "Graphic Design (Canva & Photoshop)",
    category: "Design",
    duration: "2 months",
    level: "Beginner–Intermediate",
    fee: 6000,
    image: "https://picsum.photos/seed/graphic-design/800/600",
    description:
      "Explore visual design and create polished graphics for print and digital use. Practice layout, colour, and typography while learning Canva and Photoshop through real-world creative briefs.",
    syllabus: [
      "Design basics: colour, layout, and typography",
      "Canva tools, templates, and brand kits",
      "Social media graphics and presentations",
      "Photoshop workspace, layers, and selections",
      "Image editing, masks, and export formats",
      "A small portfolio of practical design work"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    category: "Marketing",
    duration: "2 months",
    level: "Beginner",
    fee: 6500,
    image: "https://picsum.photos/seed/digital-marketing/800/600",
    description:
      "Understand how businesses reach people online. Learn the foundations of search, content, social media, and campaign measurement, then apply them in a guided marketing plan.",
    syllabus: [
      "Digital marketing channels and customer journeys",
      "Content planning and social media basics",
      "Search engine optimization fundamentals",
      "Introduction to paid ads and campaign planning",
      "Email marketing and audience communication",
      "Analytics basics and a campaign project"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "ai-tools",
    name: "AI Tools for Everyone",
    category: "AI & Productivity",
    duration: "1 month",
    level: "Beginner",
    fee: 2500,
    image: "https://picsum.photos/seed/ai-tools/800/600",
    description:
      "Discover approachable ways to use modern AI tools for learning, writing, planning, and everyday productivity. Practice asking better questions and checking AI-generated information responsibly.",
    syllabus: [
      "AI basics and common everyday applications",
      "Writing clear prompts and refining results",
      "AI for research, summaries, and study support",
      "Creative and productivity tool workflows",
      "Fact-checking, privacy, and responsible use",
      "A practical personal productivity exercise"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  },
  {
    id: "spoken-english-communication",
    name: "Spoken English & Communication",
    category: "Communication",
    duration: "2 months",
    level: "Beginner–Intermediate",
    fee: 4000,
    image: "https://picsum.photos/seed/spoken-english/800/600",
    description:
      "Develop confidence in everyday English conversations and professional communication. Learn through guided speaking activities, listening practice, vocabulary building, and supportive feedback.",
    syllabus: [
      "Everyday vocabulary and clear sentence building",
      "Listening and pronunciation practice",
      "Conversation skills for common situations",
      "Grammar in practical spoken English",
      "Presentations, introductions, and group discussion",
      "Interview communication and confidence practice"
    ],
    batchTimings: [
      "Morning · 8:00–10:00 AM",
      "Afternoon · 1:00–3:00 PM",
      "Evening · 6:00–8:00 PM"
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const coursesGrid = document.getElementById("courses-grid");
  const modalElement = document.getElementById("courseDetailsModal");

  if (!coursesGrid || !modalElement) {
    return;
  }

  if (!window.bootstrap || !window.bootstrap.Modal) {
    console.error("Course details require the Bootstrap Modal script.");
    return;
  }

  const modal = window.bootstrap.Modal.getOrCreateInstance(modalElement);
  const modalTitle = document.getElementById("course-modal-title");
  const modalCategory = document.getElementById("course-modal-category");
  const modalImage = document.getElementById("course-modal-image");
  const modalDescription = document.getElementById("course-modal-description");
  const modalSyllabus = document.getElementById("course-modal-syllabus");
  const modalDuration = document.getElementById("course-modal-duration");
  const modalLevel = document.getElementById("course-modal-level");
  const modalFee = document.getElementById("course-modal-fee");
  const modalBatches = document.getElementById("course-modal-batches");
  const modalEnquire = document.getElementById("course-modal-enquire");
  const filters = document.querySelectorAll("[data-course-filter]");
  const currencyFormatter = new Intl.NumberFormat("en-IN");

  function createCourseCard(course) {
    const column = document.createElement("div");
    column.className = "col-12 col-sm-6 col-lg-4";
    column.dataset.courseCategory = course.category;

    const card = document.createElement("article");
    card.className = "course-card";

    const media = document.createElement("div");
    media.className = "course-card__media";

    const image = document.createElement("img");
    image.src = course.image;
    image.alt = `${course.name} course`;
    image.width = 800;
    image.height = 600;
    image.loading = "lazy";

    const category = document.createElement("span");
    category.className = "course-card__category";
    category.textContent = course.category;

    media.append(image, category);

    const body = document.createElement("div");
    body.className = "course-card__body";

    const title = document.createElement("h3");
    title.textContent = course.name;

    const description = document.createElement("p");
    description.className = "course-card__description";
    description.textContent = course.description;

    const metadata = document.createElement("div");
    metadata.className = "course-card__metadata";

    const duration = document.createElement("span");
    duration.innerHTML = '<i class="bi bi-clock" aria-hidden="true"></i>';
    duration.append(` ${course.duration}`);

    const level = document.createElement("span");
    level.innerHTML = '<i class="bi bi-bar-chart" aria-hidden="true"></i>';
    level.append(` ${course.level}`);

    metadata.append(duration, level);

    const footer = document.createElement("div");
    footer.className = "course-card__footer";

    const fee = document.createElement("strong");
    fee.className = "gradient-text";
    fee.textContent = `₹${currencyFormatter.format(course.fee)}`;

    const detailsButton = document.createElement("button");
    detailsButton.className = "btn-brand course-card__details";
    detailsButton.type = "button";
    detailsButton.dataset.courseId = course.id;
    detailsButton.textContent = "Details";

    footer.append(fee, detailsButton);
    body.append(title, description, metadata, footer);
    card.append(media, body);
    column.append(card);

    return column;
  }

  courses.forEach((course) => {
    coursesGrid.appendChild(createCourseCard(course));
  });

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedCategory = filter.dataset.courseFilter;

      filters.forEach((item) => {
        const isSelected = item === filter;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      coursesGrid.querySelectorAll("[data-course-category]").forEach((courseCard) => {
        courseCard.hidden =
          selectedCategory !== "All" &&
          courseCard.dataset.courseCategory !== selectedCategory;
      });
    });
  });

  coursesGrid.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const detailsButton = event.target.closest("[data-course-id]");

    if (!detailsButton) {
      return;
    }

    const course = courses.find((item) => item.id === detailsButton.dataset.courseId);

    if (!course) {
      console.error("Course details could not be found:", detailsButton.dataset.courseId);
      return;
    }

    modalTitle.textContent = course.name;
    modalCategory.textContent = course.category;
    modalImage.src = course.image;
    modalImage.alt = `${course.name} course`;
    modalDescription.textContent = course.description;
    modalDuration.textContent = course.duration;
    modalLevel.textContent = course.level;
    modalFee.textContent = `₹${currencyFormatter.format(course.fee)}`;
    modalEnquire.href = `contact.html?course=${encodeURIComponent(course.name)}`;

    modalSyllabus.replaceChildren();
    course.syllabus.forEach((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      modalSyllabus.appendChild(item);
    });

    modalBatches.replaceChildren();
    course.batchTimings.forEach((timing) => {
      const item = document.createElement("li");
      item.textContent = timing;
      modalBatches.appendChild(item);
    });

    modal.show();
  });
});
