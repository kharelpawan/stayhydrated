const frequency = document.getElementById("frequency");
const startTime = document.getElementById("startTime");
const endTime = document.getElementById("endTime");
const enabled = document.getElementById("enabled");
const save = document.getElementById("save");
const status = document.getElementById("status");

load();

async function load() {

    const settings = await chrome.storage.local.get();

    frequency.value = settings.frequency || 5;
    startTime.value = settings.startTime || "09:00";
    endTime.value = settings.endTime || "18:00";
    enabled.checked = settings.enabled;

}

save.addEventListener("click", async () => {

    await chrome.storage.local.set({

        frequency: Number(frequency.value),

        startTime: startTime.value,

        endTime: endTime.value,

        enabled: enabled.checked

    });

    status.textContent = "Settings Saved ✓";

    setTimeout(() => {

        status.textContent = "";

    },2000);

});