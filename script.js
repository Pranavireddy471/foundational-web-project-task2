/* --- STEP 4: DYNAMIC TO-DO LIST --- */
const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;

    // Create element (DOM Manipulation)
    const li = document.createElement('li');
    li.style = "display: flex; justify-content: space-between; background: #f3f4f6; padding: 10px; border-radius: 8px; margin-top: 10px; align-items: center;";
    
    li.innerHTML = `
        <span>${text}</span>
        <button class="del-btn" style="color: #ef4444; background: none; border: none; cursor: pointer;">
            <i class="fas fa-trash"></i>
        </button>
    `;

    // Action: Remove tasks dynamically
    li.querySelector('.del-btn').addEventListener('click', () => li.remove());

    taskList.appendChild(li);
    taskInput.value = "";
});

/* --- STEP 2: FORM VALIDATION --- */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    let isValid = true;
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const msg = document.getElementById('userMsg').value.trim();

    // Reset errors
    document.querySelectorAll('.error').forEach(el => el.textContent = "");

    if (!name) {
        document.getElementById('nameError').textContent = "⚠️ Name is required";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = "⚠️ Enter a valid email";
        isValid = false;
    }

    if (!msg) {
        document.getElementById('msgError').textContent = "⚠️ Message cannot be empty";
        isValid = false;
    }

    // Stop submission if invalid
    if (!isValid) {
        e.preventDefault();
    } else {
        // If valid, button shows status
        const btn = contactForm.querySelector('.submit-btn');
        btn.innerHTML = "Sending... <i class='fas fa-spinner fa-spin'></i>";
    }
});