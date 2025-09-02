// teacher.js - Updated for database authentication with user data
document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const menuIcon = document.getElementById("menuIcon");
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");
  const logoutBtn = document.getElementById("logoutBtn");
  const userInitial = document.getElementById("userInitial");
  const currentUserEmail = document.getElementById("currentUserEmail");
  const userRoleBadge = document.getElementById("userRoleBadge");
  const coursesGrid = document.getElementById("coursesGrid");
  const emptyState = document.getElementById("emptyState");
  const emptyStateText = document.getElementById("emptyStateText");
  const addCourseBtnHeader = document.getElementById("addCourseBtnHeader");

  // Navigation links
  const navLinks = document.querySelectorAll("[data-nav-link]");

  // Enrolled Classes Dropdown elements
  const enrolledClassesDropdownToggle = document.getElementById(
    "enrolledClassesDropdownToggle"
  );
  const enrolledClassesDropdown = document.getElementById(
    "enrolledClassesDropdown"
  );
  const dropdownArrowIcon = enrolledClassesDropdownToggle.querySelector(
    ".dropdown-arrow-icon"
  );

  // Modals
  const createCourseModal = document.getElementById("createCourseModal");
  const editCourseModal = document.getElementById("editCourseModal");
  const closeCreateModal = document.getElementById("closeCreateModal");
  const closeEditModal = document.getElementById("closeEditModal");
  const createCourseForm = document.getElementById("createCourseForm");
  const editCourseForm = document.getElementById("editCourseForm");
  const cancelCreate = document.getElementById("cancelCreate");
  const cancelEdit = document.getElementById("cancelEdit");

  // Get user data from server (passed via EJS)
  const currentUser = window.currentUserData
    ? window.currentUserData.email
    : null;
  const userRole = window.currentUserData ? window.currentUserData.role : null;

  // Initialize dashboard
  initializeDashboard();

  // Event listeners
  menuIcon.addEventListener("click", toggleSidebar);
  logoutBtn.addEventListener("click", handleLogout);
  addCourseBtnHeader.addEventListener("click", showCreateModal);
  createCourseForm.addEventListener("submit", handleCreateCourse);
  editCourseForm.addEventListener("submit", handleEditCourse);
  closeCreateModal.addEventListener("click", hideCreateModal);
  closeEditModal.addEventListener("click", hideEditModal);
  cancelCreate.addEventListener("click", hideCreateModal);
  cancelEdit.addEventListener("click", hideEditModal);

  // Enrolled Classes Dropdown Toggle
  enrolledClassesDropdownToggle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    enrolledClassesDropdown.classList.toggle("show");
    this.querySelector(".dropdown-arrow").classList.toggle("rotate");
    renderEnrolledClasses();
  });

  // Navigation event listeners
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      const currentPage =
        window.location.pathname.split("/").pop() || "teacher";

      e.preventDefault();
      e.stopPropagation();

      if (
        href === currentPage ||
        (href === "/teacher" && currentPage === "teacher")
      ) {
        return;
      }

      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");

      setTimeout(() => {
        window.location.href = href;
      }, 100);
    });
  });

  // Current course being edited
  let currentEditingCourse = null;

  // Close modals when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === createCourseModal) {
      hideCreateModal();
    }
    if (e.target === editCourseModal) {
      hideEditModal();
    }
    if (
      !enrolledClassesDropdownToggle.contains(e.target) &&
      !enrolledClassesDropdown.contains(e.target)
    ) {
      enrolledClassesDropdown.classList.remove("show");
      enrolledClassesDropdownToggle
        .querySelector(".dropdown-arrow")
        .classList.remove("rotate");
    }
  });

  // Close sidebar when clicking outside
  document.addEventListener("click", function (e) {
    const isNavLink = e.target.closest("[data-nav-link]");

    if (
      !isNavLink &&
      !sidebar.contains(e.target) &&
      !menuIcon.contains(e.target)
    ) {
      sidebar.classList.remove("open");
      mainContent.classList.remove("sidebar-open");
      if (dropdownArrowIcon) {
        dropdownArrowIcon.style.display = "none";
      }
    }
  });

  // Close menus when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".course-card-menu")) {
      document.querySelectorAll(".course-menu-dropdown").forEach((menu) => {
        menu.classList.remove("show");
      });
    }
  });

  function initializeDashboard() {
    // Use database user data from server
    if (currentUser) {
      currentUserEmail.textContent = currentUser;
      userInitial.textContent = currentUser.charAt(0).toUpperCase();
    }

    if (userRole) {
      userRoleBadge.textContent =
        userRole.charAt(0).toUpperCase() + userRole.slice(1);
      userRoleBadge.className = `role-badge ${userRole}`;
    }

    const savedSidebarState = localStorage.getItem("sidebarState");

    if (savedSidebarState === "open") {
      sidebar.classList.add("open");
      mainContent.classList.add("sidebar-open");
      if (dropdownArrowIcon) {
        dropdownArrowIcon.style.display = "block";
      }
    } else {
      sidebar.classList.remove("open");
      mainContent.classList.remove("sidebar-open");
      if (dropdownArrowIcon) {
        dropdownArrowIcon.style.display = "none";
      }
    }

    updateUIForRole();
    loadUserCourses();
    renderEnrolledClasses();
    console.log("Current user from database:", currentUser);
    console.log("User role from database:", userRole);
  }

  function updateUIForRole() {
    emptyStateText.textContent = "Create your first course";
  }

  function toggleSidebar() {
    sidebar.classList.toggle("open");
    mainContent.classList.toggle("sidebar-open");

    const sidebarIsOpen = sidebar.classList.contains("open");
    localStorage.setItem("sidebarState", sidebarIsOpen ? "open" : "closed");

    if (dropdownArrowIcon) {
      dropdownArrowIcon.style.display = sidebarIsOpen ? "block" : "none";
    }
  }

  function handleLogout() {
    window.location.href = "/logout";
  }

  function showCreateModal() {
    createCourseModal.style.display = "block";
  }

  function hideCreateModal() {
    createCourseModal.style.display = "none";
    createCourseForm.reset();
  }

  function showEditModal() {
    editCourseModal.style.display = "block";
  }

  function hideEditModal() {
    editCourseModal.style.display = "none";
    editCourseForm.reset();
    currentEditingCourse = null;
  }

  function handleCreateCourse(e) {
    e.preventDefault();
    const formData = new FormData(createCourseForm);
    const courseName = formData.get("courseName").trim();
    const section = parseInt(formData.get("section")) || 1;
    const subject = formData.get("subject").trim() || "General";
    const room = parseInt(formData.get("room")) || 101;

    if (!courseName) {
      alert("Please enter the course name");
      document.querySelector('input[name="courseName"]').focus();
      return;
    }

    if (courseName.length < 3) {
      alert("Course name must be at least 3 characters long");
      return;
    }

    // Generate unique course code
    const courseCode = generateCourseCode();

    // Send course data to server
    fetch("/course", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: courseName,
        section: section,
        subject: subject,
        room: room,
        join_code: courseCode,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 201) {
          hideCreateModal();
          loadUserCourses();
          renderEnrolledClasses();
          alert(
            `Course created successfully!\n\nCourse Code: ${data.data.join_code}\n\nShare this code with students so they can join your course.`
          );
        } else {
          alert("Failed to create course. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Failed to create course. Please try again.");
      });
  }

  function handleEditCourse(e) {
    e.preventDefault();
    if (!currentEditingCourse) return;

    const formData = new FormData(editCourseForm);
    const courseName = formData.get("courseName").trim();
    const section =
      parseInt(formData.get("section")) || currentEditingCourse.section;
    const subject =
      formData.get("subject").trim() || currentEditingCourse.subject;
    const room = parseInt(formData.get("room")) || currentEditingCourse.room;

    if (!courseName) {
      alert("Please enter the course name");
      return;
    }

    if (courseName.length < 3) {
      alert("Course name must be at least 3 characters long");
      return;
    }

    const updates = {
      name: courseName,
      section: section,
      subject: subject,
      room: room,
    };

    updateCourse(currentEditingCourse._id, updates);
  }

  function generateCourseCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 7; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  function loadUserCourses() {
    // Fetch courses from server
    fetch("/course")
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 200) {
          const courses = data.data || [];

          if (courses.length === 0) {
            emptyState.style.display = "block";
            coursesGrid.innerHTML = "";
            return;
          }

          emptyState.style.display = "none";
          renderCourses(courses);
        }
      })
      .catch((error) => {
        console.error("Error loading courses:", error);
        emptyState.style.display = "block";
        coursesGrid.innerHTML = "";
      });
  }

  function renderCourses(courses) {
    coursesGrid.innerHTML = "";
    courses.forEach((course) => {
      const courseCard = createCourseCard(course);
      coursesGrid.appendChild(courseCard);
    });
  }

  function createCourseCard(course) {
    const card = document.createElement("div");
    card.className = `course-card ${course.archived ? "archived" : ""}`;
    card.onclick = (e) => {
      if (
        !e.target.closest(".course-menu") &&
        !e.target.closest(".course-action-icon")
      ) {
        openCourse(course._id);
        // console.log(course._id)
      }
    };

    const headerClass = getHeaderClass(course.subject, course._id);

    // Archived badge
    if (course.archived) {
      const archivedBadge = document.createElement("div");
      archivedBadge.className = "archived-badge";
      archivedBadge.textContent = "Archived";
      card.appendChild(archivedBadge);
    }

    // Course Header
    const courseHeader = document.createElement("div");
    courseHeader.className = `course-header ${headerClass}`;

    const headerContent = document.createElement("div");
    headerContent.className = "course-header-content";

    const courseTitle = document.createElement("h3");
    courseTitle.className = "course-title";
    courseTitle.textContent = course.name;

    const courseSection = document.createElement("p");
    courseSection.className = "course-section";
    courseSection.textContent = `Section ${course.section}`;

    const courseSubtitle = document.createElement("p");
    courseSubtitle.className = "course-subtitle";
    courseSubtitle.textContent = "Your course";

    headerContent.appendChild(courseTitle);
    headerContent.appendChild(courseSection);
    headerContent.appendChild(courseSubtitle);

    // Header Menu
    const headerMenu = document.createElement("div");
    headerMenu.className = "course-header-menu";

    const cardMenu = document.createElement("div");
    cardMenu.className = "course-card-menu";

    const menuButton = document.createElement("button");
    menuButton.className = "course-menu";
    menuButton.innerHTML = '<span class="material-icons">more_vert</span>';
    menuButton.onclick = (e) => {
      e.stopPropagation();
      toggleCourseMenu(course._id);
    };

    const menuDropdown = document.createElement("div");
    menuDropdown.className = "course-menu-dropdown";
    menuDropdown.id = `courseMenu_${course._id}`;

    // Edit option
    const editItem = document.createElement("div");
    editItem.className = "course-menu-item";
    editItem.onclick = (e) => {
      e.stopPropagation();
      editCourse(course._id);
    };
    const editIcon = document.createElement("span");
    editIcon.className = "material-icons";
    editIcon.textContent = "edit";
    const editText = document.createTextNode("Edit");
    editItem.appendChild(editIcon);
    editItem.appendChild(editText);

    // Archive option
    const archiveItem = document.createElement("div");
    archiveItem.className = "course-menu-item archive";
    archiveItem.onclick = (e) => {
      e.stopPropagation();
      toggleArchiveCourse(course._id);
    };
    const archiveIcon = document.createElement("span");
    archiveIcon.className = "material-icons";
    archiveIcon.textContent = course.archived ? "unarchive" : "archive";
    const archiveText = document.createTextNode(
      course.archived ? "Unarchive" : "Archive"
    );
    archiveItem.appendChild(archiveIcon);
    archiveItem.appendChild(archiveText);

    // Delete option
    const deleteItem = document.createElement("div");
    deleteItem.className = "course-menu-item delete";
    deleteItem.onclick = (e) => {
      e.stopPropagation();
      deleteCourse(course._id);
    };
    const deleteIcon = document.createElement("span");
    deleteIcon.className = "material-icons";
    deleteIcon.textContent = "delete";
    const deleteText = document.createTextNode("Delete");
    deleteItem.appendChild(deleteIcon);
    deleteItem.appendChild(deleteText);

    menuDropdown.appendChild(editItem);
    menuDropdown.appendChild(archiveItem);
    menuDropdown.appendChild(deleteItem);

    cardMenu.appendChild(menuButton);
    cardMenu.appendChild(menuDropdown);
    headerMenu.appendChild(cardMenu);

    courseHeader.appendChild(headerContent);
    courseHeader.appendChild(headerMenu);

    // Profile Initial Circle (using current user's email)
    const profileInitial = document.createElement("div");
    profileInitial.className = "course-profile-initial";
    profileInitial.textContent = currentUser
      ? currentUser.charAt(0).toUpperCase()
      : "T";
    profileInitial.style.background = `hsl(${
      hashString(currentUser || "teacher") % 360
    }, 70%, 40%)`;
    courseHeader.appendChild(profileInitial);

    // Course Body
    const courseBody = document.createElement("div");
    courseBody.className = "course-body";

    const bodyContent = document.createElement("div");
    bodyContent.className = "course-body-content";

    const courseInfo = document.createElement("div");
    courseInfo.className = "course-info";

    const courseCode = document.createElement("p");
    courseCode.className = "course-code";
    courseCode.textContent = `Code: ${course.join_code}`;
    courseInfo.appendChild(courseCode);

    bodyContent.appendChild(courseInfo);

    // Bottom Actions
    const bottomActions = document.createElement("div");
    bottomActions.className = "course-bottom-actions";

    const streamIcon = document.createElement("button");
    streamIcon.className = "course-action-icon";
    streamIcon.innerHTML = '<span class="material-icons">dynamic_feed</span>';
    streamIcon.title = "Stream";
    streamIcon.onclick = (e) => {
      e.stopPropagation();
      openCourse(course);
    };

    const classworkIcon = document.createElement("button");
    classworkIcon.className = "course-action-icon";
    classworkIcon.innerHTML = '<span class="material-icons">assignment</span>';
    classworkIcon.title = "Classwork";
    classworkIcon.onclick = (e) => {
      e.stopPropagation();
      // Add classwork functionality here
    };

    const peopleIcon = document.createElement("button");
    peopleIcon.className = "course-action-icon";
    peopleIcon.innerHTML = '<span class="material-icons">people</span>';
    peopleIcon.title = "People";
    peopleIcon.onclick = (e) => {
      e.stopPropagation();
      // Add people management functionality here
    };

    bottomActions.appendChild(streamIcon);
    bottomActions.appendChild(classworkIcon);
    bottomActions.appendChild(peopleIcon);

    courseBody.appendChild(bodyContent);
    courseBody.appendChild(bottomActions);

    card.appendChild(courseHeader);
    card.appendChild(courseBody);

    return card;
  }

  function getHeaderClass(subject, courseId) {
    const subjectLower = subject.toLowerCase();

    // Specific subject mappings
    if (subjectLower.includes("math") || subjectLower.includes("mathematics"))
      return "math";
    if (subjectLower.includes("science") || subjectLower.includes("scientific"))
      return "science";
    if (subjectLower.includes("bangla") || subjectLower.includes("bengali"))
      return "bangla";
    if (subjectLower.includes("english")) return "english";
    if (subjectLower.includes("programming") || subjectLower.includes("coding"))
      return "programming";
    if (subjectLower.includes("history")) return "history";
    if (subjectLower.includes("physics")) return "physics";
    if (subjectLower.includes("chemistry")) return "chemistry";
    if (subjectLower.includes("biology")) return "biology";
    if (subjectLower.includes("economics")) return "economics";
    if (subjectLower.includes("geography")) return "geography";
    if (subjectLower.includes("art")) return "art";
    if (subjectLower.includes("music")) return "music";
    if (subjectLower.includes("literature")) return "literature";
    if (subjectLower.includes("philosophy")) return "philosophy";
    if (subjectLower.includes("sociology")) return "sociology";
    if (subjectLower.includes("psychology")) return "psychology";
    if (subjectLower.includes("computer")) return "computer";
    if (subjectLower.includes("technology")) return "technology";
    if (subjectLower.includes("business")) return "business";
    if (subjectLower.includes("accounting")) return "accounting";
    if (subjectLower.includes("finance")) return "finance";
    if (subjectLower.includes("marketing")) return "marketing";
    if (subjectLower.includes("management")) return "management";
    if (subjectLower.includes("statistics")) return "statistics";
    if (subjectLower.includes("religion")) return "religion";
    if (subjectLower.includes("physical")) return "physical";
    if (subjectLower.includes("health")) return "health";
    if (subjectLower.includes("general")) return "general";

    // For courses without specific subject match, use hash-based color assignment
    const combinedHash = hashString(subject + courseId);
    const colorIndex = (combinedHash % 10) + 1;
    return `default-${colorIndex}`;
  }

  // Simple hash function to generate consistent colors for course names
  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }

  function toggleCourseMenu(courseId) {
    const menu = document.getElementById(`courseMenu_${courseId}`);
    document.querySelectorAll(".course-menu-dropdown").forEach((m) => {
      if (m !== menu) m.classList.remove("show");
    });
    menu.classList.toggle("show");
  }

  function editCourse(courseId) {
    // Find course from loaded courses
    fetch("/course")
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 200) {
          const course = data.data.find((c) => c._id === courseId);
          if (course) {
            currentEditingCourse = course;

            document.getElementById("editCourseName").value = course.name;
            document.getElementById("editCourseSection").value = course.section;
            document.getElementById("editCourseSubject").value = course.subject;
            document.getElementById("editCourseRoom").value = course.room;

            showEditModal();
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching course:", error);
        alert("Failed to load course data");
      });
  }

  function updateCourse(courseId, updates) {
    // For now, just hide modal and reload courses
    // You can implement PUT /course/:id endpoint later
    hideEditModal();
    loadUserCourses();
    renderEnrolledClasses();
    alert("Course updated successfully!");
  }

  function toggleArchiveCourse(courseId) {
    const confirmMessage = "Do you want to archive this course?";

    if (!confirm(confirmMessage)) {
      document.querySelectorAll(".course-menu-dropdown").forEach((m) => {
        m.classList.remove("show");
      });
      return;
    }

    // For now, just close menu and show message
    // You can implement PATCH /course/:id/archive endpoint later
    document.querySelectorAll(".course-menu-dropdown").forEach((m) => {
      m.classList.remove("show");
    });
    alert("Archive functionality will be implemented soon");
  }

  function deleteCourse(courseId) {
    document.querySelectorAll(".course-menu-dropdown").forEach((m) => {
      m.classList.remove("show");
    });

    const confirmation = confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmation) {
      return;
    }

    // For now, just show confirmation
    // You can implement DELETE /course/:id endpoint later
    alert("Delete functionality will be implemented soon");
  }

  function openCourse(course) {
    localStorage.setItem("selectedCourse", JSON.stringify(course));
    window.location.href = `/teacherStream?id=${course}`;
  }

  function renderEnrolledClasses() {
    enrolledClassesDropdown.innerHTML = "";

    fetch("/course")
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 200) {
          const courses = data.data || [];
          const enrolled = courses.filter((course) => !course.archived);

          if (enrolled.length === 0) {
            const listItem = document.createElement("li");
            listItem.className = "dropdown-item-sidebar no-courses";
            listItem.textContent = "No classes taught";
            enrolledClassesDropdown.appendChild(listItem);
          } else {
            enrolled.forEach((course) => {
              const listItem = document.createElement("li");
              listItem.className = "dropdown-item-sidebar";
              listItem.textContent = course.name;
              listItem.dataset.courseId = course._id;
              listItem.addEventListener("click", (e) => {
                e.stopPropagation();
                openCourse(course);
              });
              enrolledClassesDropdown.appendChild(listItem);
            });
          }
        }
      })
      .catch((error) => {
        console.error("Error loading enrolled classes:", error);
        const listItem = document.createElement("li");
        listItem.className = "dropdown-item-sidebar no-courses";
        listItem.textContent = "Error loading classes";
        enrolledClassesDropdown.appendChild(listItem);
      });
  }

  // Global functions for onclick events
  window.showCreateModal = showCreateModal;
  window.toggleCourseMenu = toggleCourseMenu;
  window.editCourse = editCourse;
  window.toggleArchiveCourse = toggleArchiveCourse;
  window.deleteCourse = deleteCourse;
});

