document.addEventListener("DOMContentLoaded", function () {
    const btn = document.querySelector(".btn");

    btn.addEventListener("click", function () {
        const city = document.getElementById("city").value.trim();
        const country = document.getElementById("country").value.trim();

        if (city && country) {
            fetchPrayerTimes(city, country);
        } else {
            alert("يرجى إدخال المدينة والدولة");
        }
    });
});

function fetchPrayerTimes(city, country) {
    const url = `http://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=5`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                const timings = data.data.timings;
                displayPrayerTimes(timings);
            } else {
                alert("تعذر جلب مواقيت الصلاة، تأكد من اسم المدينة والدولة.");
            }
        })
        .catch(error => {
            console.error("حدث خطأ غير متوقع:", error);
            alert("حدث خطأ أثناء جلب البيانات.");
        });
}

function displayPrayerTimes(timings) {
    const prayerMap = {
        "Fajr": "الفجر",
        "Sunrise": "الشروق",
        "Dhuhr": "الظهر",
        "Asr": "العصر",
        "Sunset": "الغروب",
        "Maghrib": "المغرب",
        "Isha": "العشاء",
        "Imsak": "الإمساك",
        "Midnight": "منتصف الليل",
        "Firstthird": "الثلث الأول",
        "Lastthird": "الثلث الأخير"
    };

    for (const prayer in prayerMap) {
        const timeElement = document.querySelector(`.${prayer}-time`);
        if (timeElement) {
            timeElement.textContent = timings[prayer] || "غير متوفر";
        }
    }
}
