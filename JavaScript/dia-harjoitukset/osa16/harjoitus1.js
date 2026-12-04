function loadSettings() {
    const raw = localStorage.getItem("settings");

    if (raw) {
        try {
            return JSON.parse(raw);
        } catch (error) {
            console.log(error);
        }
    } else {
        return "Oletus";
    }
}

// localStorage.setItem("settings", "öaöghaähgaö"); // Produce json error
//localStorage.setItem("settings", "{ \"a\": \"b\" }"); // Valid settings

console.log(loadSettings());