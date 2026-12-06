
let courses = [
    {
        id: 1,
        title: "HTML Basics",
        description: "Learn how to build webpages.",
        category: "Frontend"
    },
    {
        id: 2,
        title: "CSS Basics",
        description: "Learn how to style webpages.",
        category: "Frontend"
    },
    {
        id: 3,
        title: "JavaScript",
        description: "Learn how to make websites interactive.",
        category: "Programming"
    }
];

let materials = [];

const courseList = document.getElementById("course-list");
const searchInput = document.getElementById("search");
const courseForm = document.getElementById("course-form");

const materialForm = document.getElementById("material-form");
const materialCourse = document.getElementById("material-course");
const materialsList = document.getElementById("materials-list");

// Display courses
function displayCourses(courseArray) {
    courseList.innerHTML = "";

    courseArray.forEach(function(course) {
        courseList.innerHTML += `
            <div class="course-card">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <p>Category: ${course.category}</p>

                <button onclick="editCourse(${course.id})">Edit</button>
                <button onclick="deleteCourse(${course.id})">Delete</button>
            </div>
        `;
    });
}

// Update course dropdown
function updateCourseDropdown() {
    materialCourse.innerHTML =
        '<option value="">Select a Course</option>';

    courses.forEach(function(course) {
        materialCourse.innerHTML += `
            <option value="${course.id}">${course.title}</option>
        `;
    });
}

// Search courses
searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();

    const filteredCourses = courses.filter(function(course) {
        return course.title.toLowerCase().includes(searchText) ||
               course.category.toLowerCase().includes(searchText);
    });

    displayCourses(filteredCourses);
});

// Create course
courseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newCourse = {
        id: Date.now(),
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        category: document.getElementById("category").value
    };

    courses.push(newCourse);

    displayCourses(courses);
    updateCourseDropdown();
    courseForm.reset();

    alert("Course added successfully!");
});

// Edit course
function editCourse(id) {
    const course = courses.find(function(item) {
        return item.id === id;
    });

    const newTitle = prompt("Enter new title:", course.title);
    if (newTitle === null || !newTitle.trim()) return;

    const newDescription = prompt("Enter new description:", course.description);
    if (newDescription === null || !newDescription.trim()) return;

    const newCategory = prompt("Enter new category:", course.category);
    if (newCategory === null || !newCategory.trim()) return;

    course.title = newTitle.trim();
    course.description = newDescription.trim();
    course.category = newCategory.trim();

    displayCourses(courses);
    updateCourseDropdown();

    alert("Course updated!");
}

// Delete course
function deleteCourse(id) {
    if (confirm("Delete this course?")) {
        courses = courses.filter(function(course) {
            return course.id !== id;
        });

        materials = materials.filter(function(material) {
            return material.courseId !== id;
        });

        displayCourses(courses);
        updateCourseDropdown();
        displayMaterials();
    }
}

// Add learning material
materialForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newMaterial = {
        id: Date.now(),
        courseId: Number(materialCourse.value),
        title: document.getElementById("material-title").value,
        content: document.getElementById("material-content").value
    };

    materials.push(newMaterial);

    displayMaterials();
    materialForm.reset();

    alert("Learning material added!");
});

// Display learning materials
function displayMaterials() {
    materialsList.innerHTML = "";

    materials.forEach(function(material) {
        const course = courses.find(function(item) {
            return item.id === material.courseId;
        });

        if (!course) return;

        materialsList.innerHTML += `
            <div class="course-card">
                <h3>${material.title}</h3>
                <p>Course: ${course.title}</p>
                <p>${material.content}</p>
            </div>
        `;
    });
}

// Initial display
displayCourses(courses);
updateCourseDropdown();
displayMaterials();
