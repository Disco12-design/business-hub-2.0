// Create a new Intersection Observer
const observer = new IntersectionObserver((entries) => {
    // Loop through each entry
    entries.forEach((entry) => {
        console.log(entry)

        // If the entry is intersecting, add the 'show' class
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Remove the dot from the class name
        } else {
            entry.target.classList.remove('show'); // Remove the dot from the class name
        }
    });
});

// Get all elements with the 'hidden' class
const hiddenElements = document.querySelectorAll('.hidden');

// Observe each hidden element
hiddenElements.forEach((el) => observer.observe(el)); // Use observe() instead of observer()

//page two//

//second section of about//

//for the navbar//
