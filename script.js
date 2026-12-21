

// 1) بيانات المدن
// ==========================================================

const cities = {

    damascus: {
        apiName: "Damascus",
        arabicName: "دمشق"
    },

    aleppo: {
        apiName: "Aleppo",
        arabicName: "حلب"
    },

    hama: {
        apiName: "Hama",
        arabicName: "حماة"
    },

    homs: {
        apiName: "Homs",
        arabicName: "حمص"
    },

    latakia: {
        apiName: "Latakia",
        arabicName: "اللاذقية"
    },

    tartus: {
        apiName: "Tartus",
        arabicName: "طرطوس"
    },

    idlib: {
        apiName: "Idlib",
        arabicName: "إدلب"
    },

    daraa: {
        apiName: "Daraa",
        arabicName: "درعا"
    },

    sweida: {
        apiName: "As-Suwayda",
        arabicName: "السويداء"
    },

    quneitra: {
        apiName: "Quneitra",
        arabicName: "القنيطرة"
    },

    raqqa: {
        apiName: "Ar-Raqqah",
        arabicName: "الرقة"
    },

    deirEzzor: {
        apiName: "Deir ez-Zor",
        arabicName: "دير الزور"
    },

    hasakah: {
        apiName: "Al-Hasakah",
        arabicName: "الحسكة"
    },

    ruralDamascus: {
        apiName: "Rif Dimashq",
        arabicName: "ريف دمشق"
    }

};


// ==========================================================
// 2) عناصر HTML
// ==========================================================

const citySelect =
    document.querySelector(".city-select select");


const cityName =
    document.querySelector("#city-name");


const dateElement =
    document.querySelector(".date");


const fajrTime =
    document.querySelector("#fajr-time");


const sunriseTime =
    document.querySelector("#Sunrise-time");


const dhuhrTime =
    document.querySelector("#Dhuhr-time");


const asrTime =
    document.querySelector("#Asr-time");


const maghribTime =
    document.querySelector("#Maghrib-time");


const ishaTime =
    document.querySelector("#Isha-time");


// ==========================================================
// 3) إنشاء المحافظات داخل select
// ==========================================================

function createCities() {

    // نمسح الخيارات الموجودة حاليًا.

    citySelect.innerHTML = "";


    // إنشاء option لكل محافظة.

    Object.entries(cities).forEach(
        ([key, city]) => {

            const option =
                document.createElement("option");


            // القيمة التي سيقرأها JavaScript.

            option.value =
                key;


            // الاسم الذي يظهر للمستخدم.

            option.textContent =
                city.arabicName;


            // إضافة الخيار إلى select.

            citySelect.appendChild(option);

        }
    );

}


// ==========================================================
// 4) الحصول على تاريخ اليوم
// ==========================================================

function getToday() {

    const now =
        new Date();


    const year =
        now.getFullYear();


    const month =
        String(now.getMonth() + 1)
        .padStart(2, "0");


    const day =
        String(now.getDate())
        .padStart(2, "0");


    return `${year}-${month}-${day}`;

}


// ==========================================================
// 5) تحويل التاريخ إلى صيغة API
// ==========================================================

function formatDateForAPI(date) {

    const [
        year,
        month,
        day
    ] = date.split("-");


    return `${day}-${month}-${year}`;

}


// ==========================================================
// 6) عرض التاريخ بالعربي
// ==========================================================

function showDate() {

    const now =
        new Date();


    const days = [

        "الأحد",
        "الإثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس",
        "الجمعة",
        "السبت"

    ];


    const months = [

        "يناير",
        "فبراير",
        "مارس",
        "أبريل",
        "مايو",
        "يونيو",
        "يوليو",
        "أغسطس",
        "سبتمبر",
        "أكتوبر",
        "نوفمبر",
        "ديسمبر"

    ];


    const dayName =
        days[now.getDay()];


    const day =
        now.getDate();


    const monthName =
        months[now.getMonth()];


    const year =
        now.getFullYear();


    dateElement.textContent =
        `${dayName} ${day} ${monthName} ${year}`;

}


// ==========================================================
// 7) اسم تخزين أوقات الصلاة
// ==========================================================

const STORAGE_NAME =
    "prayerTimesData";


// ==========================================================
// 8) قراءة البيانات من localStorage
// ==========================================================

function getSavedData() {

    const saved =
        localStorage.getItem(
            STORAGE_NAME
        );


    // إذا لم نجد بيانات.

    if (!saved) {

        return {};

    }


    // تحويل النص إلى Object.

    return JSON.parse(saved);

}


// ==========================================================
// 9) حفظ بيانات أوقات الصلاة
// ==========================================================

function saveData(data) {

    localStorage.setItem(
        STORAGE_NAME,
        JSON.stringify(data)
    );

}


// ==========================================================
// 10) جلب أوقات اليوم من API
// ==========================================================

async function getPrayerTimesFromAPI(
    cityKey,
    date
) {

    const city =
        cities[cityKey];


    // تحويل التاريخ إلى صيغة API.

    const apiDate =
        formatDateForAPI(date);


    // طريقة الحساب.

    const method =
        3;


    // طريقة العصر.

    const school =
        0;


    // بناء رابط API.

    const url =
        `https://api.aladhan.com/v1/timingsByCity/` +
        `${apiDate}` +
        `?city=${encodeURIComponent(city.apiName)}` +
        `&country=Syria` +
        `&method=${method}` +
        `&school=${school}`;


    // إرسال الطلب.

    const response =
        await fetch(url);


    // التأكد من نجاح الطلب.

    if (!response.ok) {

        throw new Error(
            "حدث خطأ أثناء الاتصال بالـAPI"
        );

    }


    // تحويل JSON إلى Object.

    const result =
        await response.json();


    // إعادة بيانات اليوم.

    return result.data;

}


// ==========================================================
// 11) الحصول على أوقات اليوم
// ==========================================================

async function getTodayPrayerTimes(
    cityKey,
    date
) {

    const savedData =
        getSavedData();


    // إذا كانت البيانات موجودة في localStorage.

    if (
        savedData[cityKey] &&
        savedData[cityKey][date]
    ) {

        console.log(
            "تم استخدام البيانات المحفوظة."
        );


        return savedData[cityKey][date];

    }


    // إذا لم نجد البيانات نحاول الإنترنت.

    try {

        console.log(
            "لا توجد بيانات محفوظة."
        );


        console.log(
            "جاري جلب بيانات اليوم من الإنترنت..."
        );


        const data =
            await getPrayerTimesFromAPI(
                cityKey,
                date
            );


        // إنشاء مكان للمدينة إذا لم يكن موجودًا.

        if (!savedData[cityKey]) {

            savedData[cityKey] = {};

        }


        // حفظ بيانات هذا اليوم.

        savedData[cityKey][date] =
            data;


        // حفظ البيانات.

        saveData(savedData);


        console.log(
            "تم حفظ أوقات اليوم."
        );


        return data;

    }

    catch (error) {

        console.error(error);


        throw new Error(
            "لا توجد بيانات لهذا اليوم. اتصلي بالإنترنت مرة واحدة لتحميلها."
        );

    }

}


// ==========================================================
// 12) تحويل الوقت إلى نظام 12 ساعة
// ==========================================================

function cleanTime(time) {

    // نأخذ الساعة والدقائق فقط.

    const clean =
        time.substring(0, 5);


    // فصل الساعة عن الدقائق.

    let [hour, minute] =
        clean.split(":");


    // تحويل الساعة إلى رقم.

    hour =
        Number(hour);


    // تحديد ص أو م.

    let period;


    if (hour >= 12) {

        period =
            "م";

    } else {

        period =
            "ص";

    }


    // إذا كانت الساعة 00 تصبح 12.

    if (hour === 0) {

        hour =
            12;

    }


    // إذا كانت أكبر من 12 نحولها.

    else if (hour > 12) {

        hour =
            hour - 12;

    }


    // إرجاع الوقت بدون صفر أمام الساعة.

    return `${hour}:${minute} ${period}`;

}


// ==========================================================
// 13) عرض أوقات الصلاة
// ==========================================================

function showPrayerTimes(data) {

    const times =
        data.timings;


    fajrTime.textContent =
        cleanTime(times.Fajr);


    sunriseTime.textContent =
        cleanTime(times.Sunrise);


    dhuhrTime.textContent =
        cleanTime(times.Dhuhr);


    asrTime.textContent =
        cleanTime(times.Asr);


    maghribTime.textContent =
        cleanTime(times.Maghrib);


    ishaTime.textContent =
        cleanTime(times.Isha);

}


// ==========================================================
// 14) تحديث الصفحة
// ==========================================================

async function updatePrayerTimes() {

    try {

        // المدينة المختارة.

        const selectedCity =
            citySelect.value;


        // معلومات المدينة.

        const city =
            cities[selectedCity];


        // تاريخ اليوم.

        const today =
            getToday();


        // تغيير اسم المدينة.

        cityName.textContent =
            `مواقيت الصلاة - ${city.arabicName}`;


        // تحديث التاريخ.

        showDate();


        // الحصول على أوقات اليوم.

        const data =
            await getTodayPrayerTimes(
                selectedCity,
                today
            );


        // عرض الأوقات.

        showPrayerTimes(data);


        console.log(
            "تم تحديث الصفحة بنجاح."
        );

    }

    catch (error) {

        console.error(error);


        // إذا لم يوجد إنترنت
        // ولم توجد بيانات محفوظة.

        dateElement.textContent =
            "اتصلي بالإنترنت لتحميل أوقات اليوم";


        // مسح الأوقات القديمة.

        fajrTime.textContent =
            "--:--";


        sunriseTime.textContent =
            "--:--";


        dhuhrTime.textContent =
            "--:--";


        asrTime.textContent =
            "--:--";


        maghribTime.textContent =
            "--:--";


        ishaTime.textContent =
            "--:--";

    }

}


// ==========================================================
// 15) تغيير المحافظة
// ================================================

citySelect.addEventListener(
    "change",
    () => {

        // حفظ المحافظة التي اختارها المستخدم.

        localStorage.setItem(
            "selectedCity",
            citySelect.value
        );


        // تحديث أوقات الصلاة.

        updatePrayerTimes();

    }
);


// ==========================================================
// 16) تشغيل المشروع
// ==========================================================

// إنشاء المحافظات.

createCities();


// ==========================================================
// 17) استرجاع آخر محافظة اختارها المستخدم
// ==========================================================

const savedCity =
    localStorage.getItem(
        "selectedCity"
    );


// إذا وجدنا محافظة محفوظة
// وكانت موجودة فعلًا داخل cities.

if (
    savedCity &&
    cities[savedCity]
) {

    // نضع المحافظة المحفوظة في select.

    citySelect.value =
        savedCity;

} else {

    // إذا كانت هذه أول مرة
    // نستخدم دمشق كاختيار افتراضي.

    citySelect.value =
        "damascus";

}


// ==========================================================
// 18) تحديث الصفحة عند فتح المشروع
// ==========================================================

updatePrayerTimes();

