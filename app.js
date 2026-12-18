let text = prompt("Metn daxil edin:");
let varmi = false;

for (let i = 0; i < text.length; i++) {
    if (text[i] >= "0" && text[i] <= "9") {
        varmi = true;
    }
}

if (varmi) {
    console.log("Metnde reqem var");
} else {
    console.log("Metnde reqem yoxdur");
}