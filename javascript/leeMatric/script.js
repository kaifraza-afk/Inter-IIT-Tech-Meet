document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.getElementById("search-button");
    const usernameInput = document.getElementById("user-input");

    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");



    async function fetchUserDetails(username) {

        try {

            searchButton.textContent = "Searching...";
            searchButton.disabled = true;

            // Valid working API
            const response = await fetch(
                `https://leetcode-stats-api.herokuapp.com/${username}`
            );

            if (!response.ok) {
                throw new Error("User not found");
            }

            const data = await response.json();

            console.log(data);


            // Updating UI

            easyLabel.textContent =
                `${data.easySolved}/${data.totalEasy}`;

            mediumLabel.textContent =
                `${data.mediumSolved}/${data.totalMedium}`;

            hardLabel.textContent =
                `${data.hardSolved}/${data.totalHard}`;

        }

        catch (error) {

            console.log(error);
            alert("Unable to fetch user details");

        }

        finally {

            searchButton.textContent = "Search";
            searchButton.disabled = false;

        }
    }



    searchButton.addEventListener("click", function () {

        const username = usernameInput.value;

        if (username.trim() === "") {
            alert("Please enter username");
            return;
        }

        fetchUserDetails(username);

    });

});