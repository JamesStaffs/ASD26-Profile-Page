const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");
const formError = document.getElementById("form-error");

const handleFormSubmission = async (e) => {
    e.preventDefault();

    formSuccess.classList.add('hidden');
    formError.classList.add('hidden');

    const formData = {
        fullName: e.target.querySelector("#fullname").value,
        email: e.target.querySelector("#email").value,
        customerReference: e.target.querySelector("#customer_reference").value,
        replyRequired: e.target.querySelector("#reply_required").checked,
        priority: e.target.querySelector("#priority").value,
        message: e.target.querySelector("#message").value
    };

    try {
        const jsonEncodedData = JSON.stringify(formData);

        const response = await fetch(e.target.action, {
            method: e.target.method,
            body: jsonEncodedData
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }
        
        const result = await response.json();
        if(!result.success) {
            throw new Error(`Result error: ${result.error}`);
        }

        console.log('success: result', result);
        formSuccess.classList.remove('hidden');

        e.target.reset();
    } catch (error) {
        formError.classList.remove('hidden');
        console.error(error);
    }
};

contactForm.addEventListener("submit", handleFormSubmission);