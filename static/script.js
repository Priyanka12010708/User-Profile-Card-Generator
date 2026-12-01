const form = document.getElementById("profileForm");
const statusText = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const profileData = {
        name: document.getElementById("name").value.trim(),
        bio: document.getElementById("bio").value.trim(),
        image_url: document.getElementById("image_url").value.trim()
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Generating...";
    statusText.textContent = "Sending data to Python backend...";

    try {
        const response = await fetch("/api/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong.");
        }

        const profile = result.profile;

        document.getElementById("cardName").textContent = profile.name;
        document.getElementById("cardBio").textContent = profile.bio;

        const avatar = document.getElementById("avatar");
        avatar.replaceChildren();

        if (profile.image_url) {
            const img = document.createElement("img");
            img.alt = "Profile picture";
            img.src = profile.image_url;

            img.onerror = function() {
                avatar.textContent = profile.name.charAt(0).toUpperCase();
            };

            avatar.appendChild(img);
        } else {
            avatar.textContent = profile.name.charAt(0).toUpperCase();
        }

        statusText.textContent = result.message;
        statusText.style.color = "green";

    } catch (error) {
        statusText.textContent = error.message;
        statusText.style.color = "red";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Generate Profile Card";
    }
});
