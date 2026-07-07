document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Highlight & Shadow Dynamics
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        // Toggle sticky shadow class
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active link highlighting on scroll
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // 2. Mobile Drawer Navigation Toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerClose = document.getElementById("drawer-close");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    const openDrawer = () => mobileDrawer.classList.add("open");
    const closeDrawer = () => mobileDrawer.classList.remove("open");

    mobileToggle.addEventListener("click", openDrawer);
    drawerClose.addEventListener("click", closeDrawer);
    drawerLinks.forEach(link => link.addEventListener("click", closeDrawer));

    // Close drawer when clicking outside content
    document.addEventListener("click", (e) => {
        if (mobileDrawer.classList.contains("open") && 
            !mobileDrawer.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            closeDrawer();
        }
    });

    // 3. Skills Interactive Filter Dashboard
    const filterButtons = document.querySelectorAll(".filter-btn");
    const skillCards = document.querySelectorAll(".skill-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active button state
            filterButtons.forEach(button => button.classList.remove("active"));
            btn.classList.add("active");

            // Filter cards matching category
            const filterValue = btn.getAttribute("data-filter");

            skillCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 4. Goodera Campaign Coordination Simulator Data Engine
    const challengeOptions = document.querySelectorAll("#challenge-options .sim-option");
    const priorityOptions = document.querySelectorAll("#priority-options .sim-option");
    const generateBtn = document.getElementById("generate-sim-btn");
    
    const outputPlaceholder = document.getElementById("output-placeholder");
    const outputContent = document.getElementById("output-content");
    
    const planTitle = document.getElementById("plan-title");
    const step1Text = document.getElementById("step1-text");
    const step2Text = document.getElementById("step2-text");
    const step3Text = document.getElementById("step3-text");
    const fitText = document.getElementById("fit-text");

    // Dynamic Database matrix for Simulator combinations
    const simulatorMatrix = {
        volunteering: {
            timeline: {
                title: "500-Employee CSR Campaign Timeline Coordination Plan",
                step1: "Requirement Gathering & Onboarding Calendar Setup: Archisha coordinates with client stakeholders to lock down volunteering campaign goals, dates, and regional specifications. Set up a clear timeline and milestone checklist.",
                step2: "Event Resource Distribution & Milestone Tracking: Launch registrations, distribute volunteering guides, and track progress using advanced Excel logs to ensure registration targets are met across all corporate branches.",
                step3: "Post-Campaign Reporting: Audit attendee participation records and draft a comprehensive client report summarizing impact metrics, CSR milestones, and engagement rates.",
                fit: "Archisha coordinated processes involving multiple parties (recruitment pipelines) at Nyeras Innovations, managing schedules and timelines dynamically. Her experience at Dil Food involved managing relationship pipelines to ensure process completion."
            },
            data: {
                title: "Data-Driven CSR Volunteering Impact Tracking Plan",
                step1: "Data Structure Definition: Standardize participant survey datasets and registration fields. Create a central, validated database in Excel for real-time tracking.",
                step2: "Metric Tracking & Dashboard Auditing: Clean check-in records, audit campaign data for inconsistencies, and maintain sheet formulas to track participation ratios and NPS.",
                step3: "Stakeholder Analytics Hand-Off: Generate visual charts showing event participation, community impact hours, and team scores for executive review.",
                fit: "At Dil Food and Nyeras Innovations, Archisha prepared and updated pipeline metrics, database trackers, and metrics sheets. She specializes in Advanced Excel analysis, ensuring absolute precision in datasets."
            },
            comm: {
                title: "Volunteering Campaign Internal Communications Plan",
                step1: "Stakeholder Communications Setup: Create Slack announcement templates and calendar invites to align department leads and invite employee sign-ups.",
                step2: "Feedback & Query Resolution: Serve as the primary contact for volunteering queries, resolving questions about event logistics, platform navigation, or scheduling with quick turnaround.",
                step3: "Culture Highlight Pack: Collect impact stories, photos, and employee quotes to create employee engagement summaries and share internally to celebrate client CSR success.",
                fit: "Archisha has driven employee engagement initiatives, internal communication newsletters, and vendor relations at Dil Food. Her marketing internship at Rittal involved designing stakeholder materials to support brand awareness."
            }
        },
        vendor: {
            timeline: {
                title: "CSR Kit Distribution Logistics Timeline Plan",
                step1: "Vendor SLA Mapping & Timelines: Contract multiple suppliers for CSR material kits. Align shipment delivery schedules with specific volunteering dates.",
                step2: "Logistics Tracking Dashboard: Set up Excel tracking templates to track shipment tracking IDs, delivery status, and warehouse hand-offs.",
                step3: "Final Cargo Delivery Review: Confirm delivery arrival at offices 48 hours prior to event start. Manage delay contingencies dynamically with alternative courier routes.",
                fit: "Archisha's role at Dil Food specifically involved coordinating with external vendors and tracking service SLAs to guarantee smooth business operations and timely cargo/material hand-offs."
            },
            data: {
                title: "Vendor Compliance & Cost Datasets Audit Plan",
                step1: "SLA Metric Setup: Design a cost audit sheet to track vendor cost structures, kit units, and on-time shipment percentages.",
                step2: "Discrepancy Auditing: Review invoice records against actual arrivals, updating cost trackers and flagging discrepancies for vendor resolution.",
                step3: "Vendor Performance Report: Supply Goodera procurement leads with vendor rating metrics to support future supplier selection and contract negotiations.",
                fit: "In her BBA coursework and HR roles, Archisha specialized in database tracking, data documentation, and preparing spreadsheets to give leaders full operational visibility."
            },
            comm: {
                title: "Vendor Alignment & SLA Management Communications",
                step1: "Vendor Onboarding Orientation: Conduct orientation briefs to outline delivery specifications, packaging guidelines, and timeline rules.",
                step2: "Query Ticket Management: Set up a dedicated mailbox to resolve vendor query tickets regarding labels, warehouses, and delivery windows.",
                step3: "Post-Campaign Vendor Feedback: Send performance feedback summaries to suppliers and host a wrap-up call to review timeline friction points.",
                fit: "Archisha served as a reliable point of contact for stakeholder queries at Dil Food. She coordinated structured discussions to ensure positive, collaborative outcomes."
            }
        },
        data: {
            timeline: {
                title: "Client Feedback Audit Project Schedule",
                step1: "Feedback Data Collection Timeline: Lock down surveys immediately post-campaign. Schedule automated collection reminders to achieve a 70%+ response rate.",
                step2: "Rapid Data Cleansing Pipeline: Organize survey data into standard fields (Satisfaction, NPS, CSR Vibe) within 24 hours of closing surveys.",
                step3: "Insight Presentation Delivery: Compile results into a slide presentation for client account managers, aligning with tight corporate review timelines.",
                fit: "Archisha managed multiple candidate pipelines and stakeholder relationships simultaneously at Nyeras Innovations, maintaining absolute task progress and timeline flow."
            },
            data: {
                title: "Post-Event Survey Data Verification and Dashboarding",
                step1: "Anomaly Identification: Audit raw survey datasets to clean duplicates, incomplete fields, or outliers, ensuring data integrity.",
                step2: "NPS and Sentiment Analysis: Model quantitative scores and categorize qualitative textual comments into key themes using Excel pivot charts.",
                step3: "Client Dashboard Update: Upload clean metrics to Goodera’s client trackers, ensuring account managers have valid performance indicators.",
                fit: "Archisha conducted a thorough audit of client relationship data at Rittal India to boost customer engagement, directly demonstrating her analytical and audit skillset."
            },
            comm: {
                title: "Feedback Collection & Executive Summary Communication",
                step1: "Personalized Response Drives: Draft and deploy tailored email follow-ups to employees who attended volunteering events, boosting submission rates.",
                step2: "Key Quote Extraction: Read text replies to find high-impact employee quotes about social good, volunteering pride, and community connection.",
                step3: "Client Presentation Delivery: Coordinate alignment calls to walk client CSR leads through the engagement metrics and share the feedback story.",
                fit: "Archisha's marketing internship at Rittal India focused on designing communications and materials to support brand awareness and stakeholder relationship visibility."
            }
        }
    };

    // Toggle option active states in DOM
    const handleOptionSelect = (options, selectedOption) => {
        options.forEach(opt => opt.classList.remove("active"));
        selectedOption.classList.add("active");
    };

    challengeOptions.forEach(option => {
        option.addEventListener("click", () => handleOptionSelect(challengeOptions, option));
    });

    priorityOptions.forEach(option => {
        option.addEventListener("click", () => handleOptionSelect(priorityOptions, option));
    });

    // Plan Generator Trigger
    generateBtn.addEventListener("click", () => {
        const activeChallengeOpt = document.querySelector("#challenge-options .sim-option.active");
        const activePriorityOpt = document.querySelector("#priority-options .sim-option.active");

        if (!activeChallengeOpt || !activePriorityOpt) return;

        const challenge = activeChallengeOpt.getAttribute("data-challenge");
        const priority = activePriorityOpt.getAttribute("data-priority");

        const planData = simulatorMatrix[challenge][priority];

        // Populate fields
        planTitle.innerText = planData.title;
        step1Text.innerText = planData.step1;
        step2Text.innerText = planData.step2;
        step3Text.innerText = planData.step3;
        fitText.innerText = planData.fit;

        // Toggle visibility with animation
        outputPlaceholder.classList.add("hidden");
        outputContent.classList.remove("hidden");
        
        // Dynamic scroll to results on small screens
        if (window.innerWidth < 992) {
            outputContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });

    // 5. Contact Form Submission (Mock API Simulation)
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-form-btn");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Check validation
            if (!contactForm.checkValidity()) return;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Booking...';

            // Simulate network latency (800ms)
            setTimeout(() => {
                submitBtn.innerHTML = 'Sent Successfully <i class="fa-solid fa-circle-check"></i>';
                formStatus.classList.remove("hidden");
                
                // Clean inputs
                contactForm.reset();

                // Reset button state after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Alignment Request <i class="fa-solid fa-arrow-right-long"></i>';
                }, 3000);
            }, 800);
        });
    }

    // 6. Resume PDF Download Simulator
    const downloadBtn = document.getElementById("download-resume-btn");
    downloadBtn.addEventListener("click", (e) => {
        e.preventDefault();
        
        // Simulating immediate feedback / prompt for recruiter
        alert("Simulating Resume PDF Download!\nIn production, this triggers download of Archisha_Aradhyula_Resume.pdf.");
    });
});
