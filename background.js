let reminderInterval = 30;

chrome.runtime.onInstalled.addListener(async () => {

    const data = await chrome.storage.local.get();

    if (!data.frequency) {

        await chrome.storage.local.set({
            frequency: 30,
            enabled: true,
            startTime: "09:00",
            endTime: "18:00"
        });

    }

    createAlarm();

});

chrome.runtime.onStartup.addListener(createAlarm);

async function createAlarm() {

    const settings = await chrome.storage.local.get();

    chrome.alarms.clear("drinkWater");

    if (!settings.enabled) return;

    chrome.alarms.create("drinkWater", {
        periodInMinutes: Number(settings.frequency)
    });

}

chrome.storage.onChanged.addListener(() => {

    createAlarm();

});

chrome.alarms.onAlarm.addListener(async (alarm) => {

    if (alarm.name !== "drinkWater")
        return;

    const settings = await chrome.storage.local.get();

    if (!settings.enabled)
        return;

    const now = new Date();

    const currentMinutes =
        now.getHours() * 60 +
        now.getMinutes();

    const [sh, sm] = settings.startTime.split(":").map(Number);
    const [eh, em] = settings.endTime.split(":").map(Number);

    const start = sh * 60 + sm;
    const end = eh * 60 + em;

    if (currentMinutes < start || currentMinutes > end)
        return;

    chrome.notifications.create({
        type: "basic",
        iconUrl: "icon128.png",
        title: "💧 Drink Water",
        message: "Take a short hydration break!",
        priority: 2
    });

});