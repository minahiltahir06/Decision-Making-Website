let mode = 'day';
let rot = 0;

function selectOutfitTiming(t) {
    mode = t;
    const dayBtn = document.getElementById('dayBtn');
    const nightBtn = document.getElementById('nightBtn');
    if (!dayBtn || !nightBtn) return;

    dayBtn.classList.remove('active');
    nightBtn.classList.remove('active');

    if (t === 'day') dayBtn.classList.add('active');
    else nightBtn.classList.add('active');
}

function spinWheel() {
    const wheel = document.getElementById('wheel');
    const resultDiv = document.getElementById('yesnoResult');
    const question = document.getElementById('yesnoInput').value;
    if (!wheel) return;

    const extraDegrees = Math.floor(Math.random() * 360) + 1800;
    rot += extraDegrees;
    wheel.style.transform = `rotate(${rot}deg)`;
    resultDiv.innerText = "Spinning...";

    setTimeout(() => {
        const normalized = rot % 360;
        const answer = (normalized >= 90 && normalized < 270) ? "NO ❌" : "YES ✅";
        resultDiv.innerHTML = question
            ? `<small style="color:gray">${question}</small><br><strong>${answer}</strong>`
            : `<strong>${answer}</strong>`;
    }, 3000);
}

function smartOutfitDecision() {
    const clothesInput = document.getElementById('outfitInput');
    const eventInput = document.getElementById('eventInput');
    const resultDiv = document.getElementById('outfitResult');
    if (!resultDiv) return;

    resultDiv.innerText = "Checking your wardrobe...";

    setTimeout(() => {
        let options = clothesInput.value
            ? clothesInput.value.split(',').map(s => s.trim())
            : [];
        const event = eventInput.value.toLowerCase();
        const isFormal = event.includes('wedding') || event.includes('office') || event.includes('party');

        if (isFormal && options.length > 0) {
            options = options.filter(item =>
                !['hoodie', 'shorts', 'gym', 'tracksuit'].some(bad =>
                    item.toLowerCase().includes(bad))
            );
        }

        if (options.length === 0) {
            options = isFormal
                ? (mode === 'day'
                    ? ["Beige Waistcoat Set", "Light Blue Formal Shirt"]
                    : ["Black Suit", "Navy Blazer"])
                : (mode === 'day'
                    ? ["White T-Shirt & Jeans", "Polo Shirt"]
                    : ["Leather Jacket & Denim", "Dark Button-down"]);
        }

        const choice = options[Math.floor(Math.random() * options.length)];
        resultDiv.innerHTML = `Suggested: <strong>${choice}</strong>`;
    }, 800);
}

function smartFoodDecision() {
    const inp = document.getElementById('foodInput').value;
    const res = document.getElementById('foodResult');
    if (!res) return;

    res.innerText = "Choosing a meal...";
    setTimeout(() => {
        let opts = inp ? inp.split(',').map(s => s.trim()) : [];
        if (opts.length === 0) {
            const hour = new Date().getHours();
            opts = hour < 17
                ? ["Club Sandwich", "Greek Salad", "Pasta"]
                : ["Chicken Biryani", "Beef Burger", "Pizza"];
        }
        res.innerHTML = `Recommended: <strong>${opts[Math.floor(Math.random() * opts.length)]}</strong>`;
    }, 700);
}

function coinTossStudy() {
    const res = document.getElementById('studyResult');
    if (!res) return;

    res.innerText = "Flipping coin...";
    setTimeout(() => {
        const choice = Math.random() > 0.5 ? "Study 📖" : "Relax 😌";
        res.innerHTML = `Result: <strong>${choice}</strong>`;
    }, 600);
}