import React, { useState } from "react";

const API_ENDPOINT = "https://webhook.site/92f0bbc6-a940-468a-acd0-2863688f1306";

const INITIAL_FORM_DATA = {
	fullName: "",
	email: "",
	customerReference: "",
	replyRequired: false,
	priority: "1",
	message: ""
};

function ContactReact() {
	const [formData, setFormData] = useState(INITIAL_FORM_DATA);
	const [submitStatus, setSubmitStatus] = useState("idle");

	const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        const nextValue = type === "checkbox" ? checked : value;

		setFormData((prev) => ({
			...prev,
			[name]: nextValue
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitStatus("idle");

		try {
			const response = await fetch(API_ENDPOINT, {
				method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
				body: JSON.stringify(formData)
			});

			if (!response.ok) {
				throw new Error(`Server error: ${response.status}`);
			}

			const result = await response.json();
			if (!result.success) {
				throw new Error(`Result error: ${result.error}`);
			}

			console.log("success: result", result);
			setSubmitStatus("success");
			setFormData(INITIAL_FORM_DATA);
		} catch (error) {
			setSubmitStatus("error");
			console.error(error);
		}
	};

	return (
		<>
			<form
				id="contact-form"
				onSubmit={handleSubmit}
			>
				<p>
					<label htmlFor="fullname">Full name:</label>
					<input
						type="text"
						name="fullName"
						id="fullname"
						required
						value={formData.fullName}
						onChange={handleChange}
					/>
				</p>

				<p>
					<label htmlFor="email">Email address:</label>
					<input
						type="email"
						name="email"
						id="email"
						required
						value={formData.email}
						onChange={handleChange}
					/>
				</p>

				<p>
					<label htmlFor="customer_reference">Cusomer reference:</label>
					<input
						type="number"
						name="customerReference"
						id="customer_reference"
						value={formData.customerReference}
						onChange={handleChange}
					/>
				</p>

				<p>
					<label htmlFor="reply_required">Request reply:</label>
					<input
						type="checkbox"
						name="replyRequired"
						id="reply_required"
						checked={formData.replyRequired}
						onChange={handleChange}
					/>
				</p>

				<p>
					<label htmlFor="priority">Priority</label>
					<select
						name="priority"
						id="priority"
						value={formData.priority}
						onChange={handleChange}
					>
						<option value="0">Low</option>
						<option value="1">Normal</option>
						<option value="2">High</option>
					</select>
				</p>

				<p>
					<label htmlFor="message">Message:</label>
					<textarea
						name="message"
						id="message"
						required
						value={formData.message}
						onChange={handleChange}
					/>
				</p>

				<p>
					<input type="submit" value="Send" />
				</p>
			</form>

			{submitStatus === "success" && (
				<section id="form-success" role="status">
					<h2>Thank you</h2>
					<p>Your message has been sent successfully!</p>
				</section>
			)}

			{submitStatus === "error" && (
				<section id="form-error" role="alert">
					<h2>Sorry</h2>
					<p>There was an error sending your message. Please try again later.</p>
				</section>
			)}
		</>
	);
}

// A work-around due to the component not being imported
// as a module, as a result of using Babel in-browser.
// Typically, you would export the component and import it in another file.
window.ContactReact = ContactReact;
window.dispatchEvent(new Event("ContactReactReady"));