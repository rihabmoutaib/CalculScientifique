// Ajoute un symbole, un chiffre, une fonction ou un opérateur à l'écran
function ajouter(valeur) {
    const ecran = document.getElementById("ecran");
    ecran.value = ecran.value + valeur;
}

// Efface tout le contenu de l'écran (bouton AC)
function effacerTout() {
    const ecran = document.getElementById("ecran");
    ecran.value = "";
}

// Change le signe (+ ou -) au début de l'expression affichée
function changerSigne() {
    const ecran = document.getElementById("ecran");
    let texte = ecran.value;

    if (texte === "") {
        ecran.value = "-";
        return;
    }

    if (texte[0] === "-") {
        ecran.value = texte.substring(1);
    } else {
        ecran.value = "-" + texte;
    }
}

// Calcule la factorielle d'un entier positif ou nul (x!)
function factorielle(n) {
    if (n < 0 || n !== Math.floor(n)) {
        return NaN;
    }
    let res = 1;
    for (let i = 1; i <= n; i++) {
        res = res * i;
    }
    return res;
}

// Calcule une puissance entière base^exp avec une boucle for
function puissanceEntiere(base, exp) {
    if (exp === 0) {
        return 1;
    }

    let res = 1;
    let n = exp;
    if (exp < 0) {
        n = -exp;
    }

    for (let i = 1; i <= n; i++) {
        res = res * base;
    }

    if (exp < 0) {
        return 1 / res;
    }
    return res;
}

// Calcule la racine carrée d'un nombre positif ou nul (méthode de Newton)
function racineCarree(n) {
    if (n < 0) {
        return NaN;
    }
    if (n === 0) {
        return 0;
    }

    let x = n;
    for (let i = 0; i < 20; i++) {
        x = 0.5 * (x + n / x);
    }
    return x;
}

// Calcule le sinus d'un angle en radians avec une boucle for
function sinus(x) {
    let pi = 3.14159265359;
    x = x % (2 * pi);
    let terme = x;
    let somme = x;

    for (let i = 1; i <= 10; i++) {
        terme = -terme * x * x / ((2 * i) * (2 * i + 1));
        somme = somme + terme;
    }
    return somme;
}

// Calcule le cosinus d'un angle en radians avec une boucle for
function cosinus(x) {
    let pi = 3.14159265359;
    x = x % (2 * pi);
    let terme = 1;
    let somme = 1;

    for (let i = 1; i <= 10; i++) {
        terme = -terme * x * x / ((2 * i - 1) * (2 * i));
        somme = somme + terme;
    }
    return somme;
}

// Calcule la tangente d'un angle en radians
function tangente(x) {
    let c = cosinus(x);
    if (c === 0) {
        return NaN;
    }
    return sinus(x) / c;
}

// Calcule le logarithme népérien ln(x) pour x > 0
function ln(x) {
    if (x <= 0) {
        return NaN;
    }
    let y = (x - 1) / (x + 1);
    let terme = y;
    let somme = 0;

    for (let i = 0; i < 25; i++) {
        somme = somme + terme / (2 * i + 1);
        terme = terme * y * y;
    }
    return 2 * somme;
}

// Calcule le logarithme décimal log(x) pour x > 0
function log10(x) {
    if (x <= 0) {
        return NaN;
    }
    return ln(x) / ln(10);
}

// Calcule l'exponentielle e^x avec une boucle for
function exp(x) {
    let terme = 1;
    let somme = 1;

    for (let i = 1; i <= 20; i++) {
        terme = terme * x / i;
        somme = somme + terme;
    }
    return somme;
}

// Exécute une fonction scientifique selon son nom
function executerFonction(nom, val) {
    switch (nom) {
        case "√":
            return racineCarree(val);
        case "sin":
            return sinus(val);
        case "cos":
            return cosinus(val);
        case "tan":
            return tangente(val);
        case "ln":
            return ln(val);
        case "log":
            return log10(val);
        case "exp":
            return exp(val);
        case "10^":
            return puissanceEntiere(10, val);
        case "1/":
            if (val === 0) {
                return NaN;
            }
            return 1 / val;
        default:
            return NaN;
    }
}

// Remplace π par sa valeur et traite x², x³, x^y et x!
function preparerLigne(texte) {
    let temp = "";
    for (let i = 0; i < texte.length; i++) {
        if (texte[i] === "π") {
            temp = temp + "3.14159265359";
        } else {
            temp = temp + texte[i];
        }
    }

    let resultat = "";
    let i = 0;
    while (i < temp.length) {
        if ((temp[i] >= "0" && temp[i] <= "9") || temp[i] === ".") {
            let numTxt = "";
            while (i < temp.length && ((temp[i] >= "0" && temp[i] <= "9") || temp[i] === ".")) {
                numTxt = numTxt + temp[i];
                i++;
            }
            let val = parseFloat(numTxt);

            while (i < temp.length && (temp[i] === "²" || temp[i] === "³" || temp[i] === "^" || temp[i] === "!")) {
                if (temp[i] === "²") {
                    val = val * val;
                    i++;
                } else if (temp[i] === "³") {
                    val = val * val * val;
                    i++;
                } else if (temp[i] === "!") {
                    val = factorielle(val);
                    i++;
                } else if (temp[i] === "^") {
                    i++;
                    let expTxt = "";
                    if (i < temp.length && temp[i] === "-") {
                        expTxt = "-";
                        i++;
                    }
                    while (i < temp.length && ((temp[i] >= "0" && temp[i] <= "9") || temp[i] === ".")) {
                        expTxt = expTxt + temp[i];
                        i++;
                    }
                    val = puissanceEntiere(val, parseFloat(expTxt));
                }
            }
            resultat = resultat + val;
        } else {
            resultat = resultat + temp[i];
            i++;
        }
    }

    return resultat;
}

// Calcule une suite simple (+, -, *, /, %) en respectant la priorité des opérations
function calculerSimple(suite) {
    let ligne = preparerLigne(suite);
    let nombres = [];
    let ops = [];
    let courant = "";

    for (let i = 0; i < ligne.length; i++) {
        let ch = ligne[i];
        let estOp =
            (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "%") &&
            i !== 0 &&
            ligne[i - 1] !== "+" &&
            ligne[i - 1] !== "-" &&
            ligne[i - 1] !== "*" &&
            ligne[i - 1] !== "/" &&
            ligne[i - 1] !== "%";

        if (estOp) {
            nombres[nombres.length] = parseFloat(courant);
            ops[ops.length] = ch;
            courant = "";
        } else {
            courant = courant + ch;
        }
    }
    nombres[nombres.length] = parseFloat(courant);

    // Multiplication, division et modulo d'abord
    for (let i = 0; i < ops.length; i++) {
        if (ops[i] === "*" || ops[i] === "/" || ops[i] === "%") {
            let n1 = nombres[i];
            let n2 = nombres[i + 1];
            if (isNaN(n1) || isNaN(n2) || ((ops[i] === "/" || ops[i] === "%") && n2 === 0)) {
                return NaN;
            }
            if (ops[i] === "*") {
                nombres[i] = n1 * n2;
            } else if (ops[i] === "/") {
                nombres[i] = n1 / n2;
            } else {
                nombres[i] = n1 % n2;
            }

            for (let j = i + 1; j < nombres.length - 1; j++) {
                nombres[j] = nombres[j + 1];
            }
            nombres.length--;

            for (let j = i; j < ops.length - 1; j++) {
                ops[j] = ops[j + 1];
            }
            ops.length--;
            i--;
        }
    }

    // Addition et soustraction ensuite
    let total = nombres[0];
    for (let i = 0; i < ops.length; i++) {
        if (ops[i] === "+") {
            total = total + nombres[i + 1];
        } else if (ops[i] === "-") {
            total = total - nombres[i + 1];
        }
    }

    return total;
}

// Calcule l'expression complète lors d'un clic sur =
function calculer() {
    const ecran = document.getElementById("ecran");
    let expr = ecran.value;

    if (expr === "") {
        return;
    }

    // Résoudre les parenthèses et fonctions de l'intérieur vers l'extérieur
    while (expr.indexOf("(") !== -1) {
        let ouv = expr.lastIndexOf("(");
        let ferm = expr.indexOf(")", ouv);

        if (fer === -1) {
            ecran.value = "Erreur";
            return;
        }

        let interieur = expr.substring(ouv + 1, ferm);
        let val = calculerSimple(interieur);

        if (isNaN(val)) {
            ecran.value = "Erreur";
            return;
        }

        let debut = ouv;
        let resBloc = val;

        if (ouv >= 1 && expr[ouv - 1] === "√") {
            debut = ouv - 1;
            resBloc = executerFonction("√", val);
        } else if (ouv >= 2 && expr.substring(ouv - 2, ouv) === "1/") {
            debut = ouv - 2;
            resBloc = executerFonction("1/", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "sin") {
            debut = ouv - 3;
            resBloc = executerFonction("sin", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "cos") {
            debut = ouv - 3;
            resBloc = executerFonction("cos", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "tan") {
            debut = ouv - 3;
            resBloc = executerFonction("tan", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "log") {
            debut = ouv - 3;
            resBloc = executerFonction("log", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "exp") {
            debut = ouv - 3;
            resBloc = executerFonction("exp", val);
        } else if (ouv >= 3 && expr.substring(ouv - 3, ouv) === "10^") {
            debut = ouv - 3;
            resBloc = executerFonction("10^", val);
        } else if (ouv >= 2 && expr.substring(ouv - 2, ouv) === "ln") {
            debut = ouv - 2;
            resBloc = executerFonction("ln", val);
        }

        if (isNaN(resBloc) || !isFinite(resBloc)) {
            ecran.value = "Erreur";
            return;
        }

        expr = expr.substring(0, debut) + resBloc + expr.substring(fer + 1);
    }

    let finalRes = calculerSimple(expr);

    if (isNaN(finalRes) || !isFinite(finalRes)) {
        ecran.value = "Erreur";
        return;
    }

    ecran.value = finalRes;
}