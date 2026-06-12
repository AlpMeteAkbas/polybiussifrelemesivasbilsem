const coords = {
"a":65,"b":55,"c":45,"ç":35,"d":25,"e":15,
"f":64,"g":54,"ğ":44,"h":34,"ı":24,"i":14,
"j":63,"k":53,"l":43,"m":33,"n":23,"o":13,
"ö":62,"p":52,"r":42,"s":32,"ş":22,"t":12,
"u":61,"ü":51,"v":41,"y":31,"z":21,"x":11
};

const rev = {};
for(let k in coords){
    rev[coords[k]] = k;
}

/* =========================
   🇹🇷 TÜRKÇE SÖZLÜK (DEMO)
========================= */
const turkishWords = [
"kripto","bilsem","okul","sistem","gizli","kod","anahtar","matrix"
];

let currentKey = "";

/* =========================
   🔑 ANAHTAR ÜRETİMİ
========================= */
function generateKey(){

    let word = turkishWords[Math.floor(Math.random()*turkishWords.length)];

    currentKey = word.toLowerCase();

    let keyNumbers = [];

    for(let i=0;i<currentKey.length;i++){

        let c = coords[currentKey[i]];

        let val = (c*c)/2;

        if(val % 1 === 0.5){
            val = val.toString().replace(".5","*");
        }

        keyNumbers.push(val);
    }

    document.getElementById("keyBox").innerHTML =
        "🔑 Seçilen kelime: " + currentKey +
        "<br>🔢 Anahtar: " + keyNumbers.join(" ");
}

/* =========================
   🔐 ŞİFRELEME
========================= */
function encrypt(){

    const word = document.getElementById("word").value.toLowerCase();

    let out = [];

    for(let i=0;i<word.length;i++){

        const c = coords[word[i]];
        const k = coords[currentKey[i % currentKey.length]];

        if(!c || !k){
            out.push("?");
            continue;
        }

        let enc = (c*c)/2 + k;

        if(enc % 1 === 0.5){
            enc = enc.toString().replace(".5","*");
        }

        out.push(enc);
    }

    document.getElementById("out1").innerText = out.join(" ");
}

/* =========================
   🔓 DEŞİFRE
========================= */
function decrypt(){

    const cipher = document.getElementById("cipher").value.split(" ");

    let text = "";

    for(let i=0;i<cipher.length;i++){

        let val = parseFloat(cipher[i].replace("*",".5"));

        let k = coords[currentKey[i % currentKey.length]];

        let raw = (val - k) * 2;

        let c = Math.round(Math.sqrt(raw));

        text += rev[c] || "?";
    }

    document.getElementById("out2").innerText = text;
}