// دالة لجلب سعر البيتكوين الحقيقي
async function getBTCPrice() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        const data = await response.json();
        const price = data.bitcoin.usd;
        
        // تحديث السعر في الصفحة
        document.getElementById('btc-price').innerText = '$' + price.toLocaleString();
    } catch (error) {
        document.getElementById('btc-price').innerText = 'خطأ في جلب البيانات';
    }
}

// تشغيل الدالة عند فتح الصفحة وتحديثها كل 30 ثانية
getBTCPrice();
setInterval(getBTCPrice, 30000);

// رسالة ترحيبية بسيطة
console.log("مرحباً بك في منصة تداول البيتكوين الخاصة بك!");