/*
 * Thèmes d'affiche pour les Lower Thirds et la date.
 *
 * Un thème ne change QUE l'habillage (style, couleurs, police, bordure, coins,
 * ombre, majuscules / gras, transitions d'entrée et de sortie, présentation de
 * la date) : jamais la position, les marges, la taille, le logo ni les textes.
 * Il s'applique en remplissant les réglages du panneau puis en déclenchant
 * "change", donc tout est sauvegardé comme si on l'avait réglé à la main, et
 * reste modifiable ensuite.
 *
 * Les six premiers sont inspirés des maquettes 01 à 06 de hallelcast, les
 * suivants des habillages de grandes chaînes (journal TV, finance, cinéma /
 * documentaire, verre dépoli, sport, ciel clair). Polices disponibles : celles
 * de la liste du panneau.
 *
 * Rappel des couleurs selon le style du bandeau :
 *   style 1 : c1 = barre d'accent, c2 = fond, c3 = bordure
 *   style 2 : c1 = pastille du nom, c2 = pastille de l'info, c3 / c4 = leurs bordures
 *   style 3 : c1 = fond / accent, c2 = fond du texte, c3 / c4 = bordures
 *
 * Transitions (fx) : classic, fade, rise, drop, slide, wipe, zoom, bounce, blur,
 * tracking, typewriter.
 * Date : layout = line | stack | calendar | tag | plain,
 *        format = num | numshort | dots | long | longday | short,
 *        accent = couleur d'accent (barre, pastille, tuile du calendrier).
 */
const ALT_THEMES = [
	{
		id: "classique", name: "Classique", swatch: ["#222222", "#D54141"],
		lt: {
			style: 1, font: "Open Sans", c1: "#D54141", c2: "#222222", c3: "#D54141", c4: "#222222",
			background: true, border: false, borderSize: 4, corners: 0, shadows: false, shadowAmount: 5,
			nameColor: "#F2F2F2", infoColor: "#8A8A8A", nameUpper: true, nameBold: true, infoUpper: false, infoBold: false,
			fxIn: "classic", fxOut: "classic"
		},
		date: { font: "Open Sans", color: "#FFFFFF", background: "rgba(34,34,34,0)", layout: "line", format: "num", accent: "#D54141" }
	},
	{
		id: "aurore", name: "Aurore", swatch: ["#201646", "#FF8A7A"],
		lt: {
			style: 1, font: "Lora", c1: "#FF8A7A", c2: "rgba(32,22,70,0.85)", c3: "rgba(255,255,255,0.35)", c4: "#FF6FA5",
			background: true, border: true, borderSize: 1, corners: 4, shadows: true, shadowAmount: 5,
			nameColor: "#FFFFFF", infoColor: "#CDBEFF", nameUpper: false, nameBold: true, infoUpper: false, infoBold: false,
			fxIn: "rise", fxOut: "fade"
		},
		date: { font: "Lora", color: "#FFFFFF", background: "rgba(32,22,70,0.8)", layout: "calendar", format: "long", accent: "#FF8A7A" }
	},
	{
		id: "or-royal", name: "Or royal", swatch: ["#0A1030", "#D4AF37"],
		lt: {
			style: 1, font: "Lora", c1: "#D4AF37", c2: "#0A1030", c3: "#D4AF37", c4: "#D4AF37",
			background: true, border: true, borderSize: 2, corners: 0, shadows: true, shadowAmount: 6,
			nameColor: "#F7EBCB", infoColor: "#D4AF37", nameUpper: true, nameBold: true, infoUpper: true, infoBold: false,
			fxIn: "wipe", fxOut: "wipe"
		},
		date: { font: "Lora", color: "#F7EBCB", background: "rgba(10,16,48,0.9)", layout: "stack", format: "longday", accent: "#D4AF37" }
	},
	{
		id: "neon", name: "Néon", swatch: ["#080812", "#FF2E9A"],
		lt: {
			style: 3, font: "Poppins", c1: "#FF2E9A", c2: "#080812", c3: "#00E5FF", c4: "#00E5FF",
			background: true, border: true, borderSize: 2, corners: 0, shadows: true, shadowAmount: 8,
			nameColor: "#FFFFFF", infoColor: "#00E5FF", nameUpper: true, nameBold: true, infoUpper: true, infoBold: true,
			fxIn: "bounce", fxOut: "zoom"
		},
		date: { font: "Poppins", color: "#00E5FF", background: "rgba(8,8,18,0.8)", layout: "tag", format: "num", accent: "#FF2E9A" }
	},
	{
		id: "vitrail", name: "Vitrail", swatch: ["#140F25", "#B03A2E"],
		lt: {
			style: 1, font: "Abril Fatface", c1: "#B03A2E", c2: "#140F25", c3: "#E8C26A", c4: "#E8C26A",
			background: true, border: true, borderSize: 1, corners: 0, shadows: true, shadowAmount: 6,
			nameColor: "#F6EFDF", infoColor: "#E8C26A", nameUpper: false, nameBold: false, infoUpper: true, infoBold: true,
			fxIn: "tracking", fxOut: "fade"
		},
		date: { font: "Abril Fatface", color: "#F6EFDF", background: "rgba(20,15,37,0.9)", layout: "stack", format: "long", accent: "#E8C26A" }
	},
	{
		id: "editorial", name: "Éditorial", swatch: ["#E0643C", "#F3EFE8"],
		lt: {
			style: 2, font: "Abril Fatface", c1: "#E0643C", c2: "#F3EFE8", c3: "#17130F", c4: "#17130F",
			background: true, border: false, borderSize: 1, corners: 0, shadows: false, shadowAmount: 5,
			nameColor: "#17130F", infoColor: "#17130F", nameUpper: false, nameBold: false, infoUpper: true, infoBold: true,
			fxIn: "drop", fxOut: "rise"
		},
		date: { font: "Abril Fatface", color: "#17130F", background: "rgba(243,239,232,0.95)", layout: "tag", format: "short", accent: "#E0643C" }
	},
	{
		id: "aube", name: "Aube", swatch: ["#FFFAEE", "#F4A340"],
		lt: {
			style: 1, font: "Lora", c1: "#F4A340", c2: "#FFFAEE", c3: "#F4A340", c4: "#F4A340",
			background: true, border: false, borderSize: 1, corners: 5, shadows: true, shadowAmount: 4,
			nameColor: "#3B2410", infoColor: "#B0532A", nameUpper: false, nameBold: true, infoUpper: true, infoBold: true,
			fxIn: "fade", fxOut: "fade"
		},
		date: { font: "Lora", color: "#3B2410", background: "rgba(255,250,238,0.94)", layout: "calendar", format: "long", accent: "#F4A340" }
	},

	/* ---- Inspirés des grandes chaînes ---- */
	{
		// Journal TV : pastille blanche pour le nom, pastille rouge pour l'info (style BBC / France 24)
		id: "journal", name: "Journal", swatch: ["#FFFFFF", "#BB1919"],
		lt: {
			style: 2, font: "Poppins", c1: "#FFFFFF", c2: "#BB1919", c3: "#FFFFFF", c4: "#BB1919",
			background: true, border: false, borderSize: 1, corners: 0, shadows: true, shadowAmount: 4,
			nameColor: "#111111", infoColor: "#FFFFFF", nameUpper: false, nameBold: true, infoUpper: false, infoBold: false,
			fxIn: "slide", fxOut: "slide"
		},
		date: { font: "Poppins", color: "#FFFFFF", background: "rgba(17,17,17,0.92)", layout: "tag", format: "num", accent: "#BB1919" }
	},
	{
		// Finance : noir et ambre, police à chasse fixe (style terminal Bloomberg)
		id: "finance", name: "Finance", swatch: ["#000000", "#FFA028"],
		lt: {
			style: 1, font: "Anonymous Pro", c1: "#FFA028", c2: "#000000", c3: "#FFA028", c4: "#FFA028",
			background: true, border: false, borderSize: 1, corners: 0, shadows: false, shadowAmount: 5,
			nameColor: "#FFFFFF", infoColor: "#FFA028", nameUpper: true, nameBold: true, infoUpper: true, infoBold: false,
			fxIn: "typewriter", fxOut: "fade"
		},
		date: { font: "Anonymous Pro", color: "#FFA028", background: "rgba(0,0,0,0.92)", layout: "stack", format: "dots", accent: "#FFA028" }
	},
	{
		// Cinéma / documentaire : pas de fond, texte clair avec ombre portée (style générique de série ou de film)
		id: "cinema", name: "Cinéma", swatch: ["#1B2A3A", "#FFFFFF"],
		lt: {
			style: 1, font: "Lora", c1: "#FFFFFF", c2: "#000000", c3: "#FFFFFF", c4: "#FFFFFF",
			background: false, border: false, borderSize: 1, corners: 0, shadows: true, shadowAmount: 9,
			nameColor: "#FFFFFF", infoColor: "#E6E6E6", nameUpper: false, nameBold: false, infoUpper: true, infoBold: false,
			fxIn: "blur", fxOut: "blur"
		},
		date: { font: "Lora", color: "#FFFFFF", background: "rgba(0,0,0,0)", layout: "plain", format: "long", accent: "#FFFFFF" }
	},
	{
		// Verre dépoli : fond blanc translucide et fine bordure claire (style interfaces Apple)
		id: "verre", name: "Verre", swatch: ["#7C8FA6", "#FFFFFF"],
		lt: {
			style: 1, font: "Poppins", c1: "#FFFFFF", c2: "rgba(255,255,255,0.22)", c3: "rgba(255,255,255,0.55)", c4: "#FFFFFF",
			background: true, border: true, borderSize: 1, corners: 6, shadows: true, shadowAmount: 5,
			nameColor: "#FFFFFF", infoColor: "#F0F0F0", nameUpper: false, nameBold: true, infoUpper: false, infoBold: false,
			fxIn: "blur", fxOut: "zoom"
		},
		date: { font: "Poppins", color: "#FFFFFF", background: "rgba(255,255,255,0.22)", layout: "calendar", format: "long", accent: "#FF5A5F" }
	},
	{
		// Sport : pastille ronde rouge et barre sombre, gros caractères (style retransmission)
		id: "sport", name: "Sport", swatch: ["#101820", "#E10600"],
		lt: {
			style: 3, font: "Poppins", c1: "#E10600", c2: "#101820", c3: "#FFFFFF", c4: "#FFFFFF",
			background: true, border: true, borderSize: 2, corners: 4, shadows: true, shadowAmount: 6,
			nameColor: "#FFFFFF", infoColor: "#FFD60A", nameUpper: true, nameBold: true, infoUpper: true, infoBold: true,
			fxIn: "slide", fxOut: "slide"
		},
		date: { font: "Poppins", color: "#FFFFFF", background: "rgba(16,24,32,0.92)", layout: "tag", format: "short", accent: "#E10600" }
	},
	{
		// Ciel : carte blanche et accent bleu, très lisible sur fond sombre
		id: "ciel", name: "Ciel", swatch: ["#FFFFFF", "#2F5DA8"],
		lt: {
			style: 1, font: "Raleway", c1: "#2F5DA8", c2: "#FFFFFF", c3: "#2F5DA8", c4: "#2F5DA8",
			background: true, border: false, borderSize: 1, corners: 3, shadows: true, shadowAmount: 4,
			nameColor: "#10233F", infoColor: "#2F5DA8", nameUpper: false, nameBold: true, infoUpper: true, infoBold: true,
			fxIn: "rise", fxOut: "fade"
		},
		date: { font: "Raleway", color: "#10233F", background: "rgba(255,255,255,0.95)", layout: "line", format: "long", accent: "#2F5DA8" }
	}
];

/*
 * Thèmes de transitions par lettres : même habillage que « Cinéma » (texte seul, sans boîte,
 * ombre portée), avec une transition lettre par lettre à l'entrée et à la sortie
 * (Cascade de lumière, Révélation en ligne, Pliage 3D). Ils se placent très bien en bas au centre.
 */
(function () {
	var cinemaLook = {
		style: 1, font: "Lora", c1: "#FFFFFF", c2: "#000000", c3: "#FFFFFF", c4: "#FFFFFF",
		background: false, border: false, borderSize: 1, corners: 0, shadows: true, shadowAmount: 9,
		nameColor: "#FFFFFF", infoColor: "#E6E6E6", nameUpper: false, nameBold: false, infoUpper: true, infoBold: false
	};
	var cinemaDate = { font: "Lora", color: "#FFFFFF", background: "rgba(0,0,0,0)", layout: "plain", format: "long", accent: "#FFFFFF" };
	[
		{ id: "cinema-lumiere", name: "Cinéma Lumière", fx: "cascade" },
		{ id: "cinema-ligne",   name: "Cinéma Ligne",   fx: "revelation" },
		{ id: "cinema-pliage",  name: "Cinéma Pliage",  fx: "pliage" }
	].forEach(function (t) {
		ALT_THEMES.push({
			id: t.id, name: t.name, swatch: ["#1B2A3A", "#FFFFFF"],
			lt: Object.assign({}, cinemaLook, { fxIn: t.fx, fxOut: t.fx }),
			date: cinemaDate
		});
	});
})();

/*
 * Thèmes « Capsule » (style 4), inspirés d'un habillage TV : longue barre arrondie,
 * segment plus clair et pastille pour le nom ; l'info s'écrit sur la barre.
 *   style 4 : c1 = longue barre, c2 = segment clair, c3 = pastille du nom (c4 inutilisé)
 * Entrée / sortie « classique » = animation de ce style (les couches se déploient de
 * gauche à droite, le texte est dévoilé en même temps, la sortie rétracte la barre).
 */
(function () {
	[
		{
			id: "capsule-dore", name: "Capsule Doré", swatch: ["#D4921C", "#F3E0A0"], font: "Poppins",
			c1: "#D4921C", c2: "#E6AA32", c3: "#F3E0A0", nameColor: "#8A5200", infoColor: "#3A2204",
			date: { color: "#FFF3D1", background: "rgba(58,34,4,0.92)", accent: "#D4921C" }
		},
		{
			id: "capsule-ocean", name: "Capsule Océan", swatch: ["#1B5E8A", "#E4F2FA"], font: "Poppins",
			c1: "#1B5E8A", c2: "#2F86B8", c3: "#E4F2FA", nameColor: "#0F4468", infoColor: "#F2FAFF",
			date: { color: "#F2FAFF", background: "rgba(10,38,60,0.92)", accent: "#2F86B8" }
		},
		{
			id: "capsule-ardoise", name: "Capsule Ardoise", swatch: ["#2B2F36", "#FFFFFF"], font: "Poppins",
			c1: "#2B2F36", c2: "#454B55", c3: "#FFFFFF", nameColor: "#1B1E23", infoColor: "#F0F0F0",
			date: { color: "#FFFFFF", background: "rgba(27,30,35,0.92)", accent: "#E10600" }
		}
	].forEach(function (t) {
		ALT_THEMES.push({
			id: t.id, name: t.name, swatch: t.swatch,
			lt: {
				style: 4, font: t.font, c1: t.c1, c2: t.c2, c3: t.c3, c4: t.c3,
				background: true, border: true, borderSize: 1, corners: 0, shadows: true, shadowAmount: 4,
				nameColor: t.nameColor, infoColor: t.infoColor, nameUpper: false, nameBold: true, infoUpper: false, infoBold: false,
				fxIn: "classic", fxOut: "classic"
			},
			date: { font: t.font, color: t.date.color, background: t.date.background, layout: "tag", format: "long", accent: t.date.accent }
		});
	});
})();

/*
 * Thèmes « Titre TV » (style 5), copiés d'un habillage d'émission : voile dégradé en bas de
 * l'image, petit libellé au-dessus d'un nom en capitales, filet lumineux dessous.
 *   style 5 : c1 = voile dégradé, c2 = filet lumineux (c3 / c4 inutilisés)
 * Utiliser « bas centre » ; la taille se règle dans le panneau (≈ 55 pour un nom bien visible).
 */
(function () {
	[
		{ id: "titretv-bleu",  name: "Titre TV Bleu",  swatch: ["#0B1D63", "#1E6BFF"], c1: "#0B1D63", c2: "#1E6BFF", info: "#D5DCEE" },
		{ id: "titretv-rouge", name: "Titre TV Rouge", swatch: ["#5A0A12", "#FF3B3B"], c1: "#5A0A12", c2: "#FF3B3B", info: "#F4D8D8" },
		{ id: "titretv-or",    name: "Titre TV Or",    swatch: ["#3A2604", "#FFC23A"], c1: "#3A2604", c2: "#FFC23A", info: "#F6E6BF" },
		{ id: "titretv-noir",  name: "Titre TV Noir",  swatch: ["#0A0A0A", "#FFFFFF"], c1: "#0A0A0A", c2: "#FFFFFF", info: "#D0D0D0" }
	].forEach(function (t) {
		ALT_THEMES.push({
			id: t.id, name: t.name, swatch: t.swatch,
			lt: {
				style: 5, font: "Poppins", c1: t.c1, c2: t.c2, c3: t.c2, c4: t.c2,
				background: true, border: false, borderSize: 1, corners: 0, shadows: true, shadowAmount: 3,
				nameColor: "#FFFFFF", infoColor: t.info, nameUpper: true, nameBold: true, infoUpper: false, infoBold: false,
				fxIn: "classic", fxOut: "classic"
			},
			date: { font: "Poppins", color: "#FFFFFF", background: "rgba(8,14,40,0.9)", layout: "tag", format: "long", accent: t.c2 }
		});
	});
})();

(function () {
	// Sets a plain input / number field / select and notifies the panel (saves + refreshes the source)
	function setField(id, value) {
		var $el = $("#" + id);
		if (!$el.length) { return; }
		$el.val(value).trigger("input").change();
	}

	// jscolor inputs must be updated through jscolor so the swatch follows
	function setColor(id, value) {
		var el = document.getElementById(id);
		if (!el) { return; }
		if (el.jscolor && typeof el.jscolor.fromString === "function") {
			if (el.jscolor.fromString(value) === false) { el.value = value; }
		} else {
			el.value = value;
		}
		$(el).change();
	}

	function setChecked(id, checked) {
		var $el = $("#" + id);
		if (!$el.length) { return; }
		$el.prop("checked", !!checked).change();
	}

	function setFont(id, fontName) {
		var $sel = $("#" + id);
		var $opt = $sel.find("option").filter(function () { return this.text === fontName; });
		if (!$opt.length) { return; }
		$sel.val($opt.first().val()).change();
	}

	function applyLowerThird(n, t) {
		var p = "alt-" + n + "-";
		// Style first: it enables / disables other options (center position, logo, border color)
		setField(p + "style", t.style);
		setFont(p + "font", t.font);

		setColor(p + "style-color-1", t.c1);
		setColor(p + "style-color-2", t.c2);
		setColor(p + "style-color-3", t.c3);
		setColor(p + "style-color-4", t.c4);

		setChecked(p + "background", t.background);
		// Border thickness + border color are twin checkboxes: both follow the same state
		setChecked(p + "border-thickness", t.border);
		setChecked(p + "border-color", t.border);
		setField(p + "border-thickness-amount", t.borderSize);
		setField(p + "corners", t.corners);
		setChecked(p + "shadows", t.shadows);
		setField(p + "shadow-amount", t.shadowAmount);

		setColor(p + "name-color", t.nameColor);
		setColor(p + "info-color", t.infoColor);
		setChecked(p + "name-transform", t.nameUpper);
		setChecked(p + "name-weight", t.nameBold);
		setChecked(p + "info-transform", t.infoUpper);
		setChecked(p + "info-weight", t.infoBold);

		// Entrance / exit transitions
		setField(p + "fx-in", t.fxIn || "classic");
		setField(p + "fx-out", t.fxOut || "classic");
	}

	function applyDate(d) {
		setFont("date-font", d.font);
		setColor("date-color", d.color);
		setColor("date-background-color", d.background);
		setColor("date-accent-color", d.accent || "#D54141");
		setField("date-layout", d.layout || "line");
		setField("date-format", d.format || "num");
	}

	// targets: {1: bool, 2: bool, date: bool}
	window.applyAltTheme = function (themeId, targets) {
		var theme = ALT_THEMES.filter(function (t) { return t.id === themeId; })[0];
		if (!theme) { return false; }
		targets = targets || { 1: true, 2: true, date: true };
		if (targets[1]) { applyLowerThird(1, theme.lt); }
		if (targets[2]) { applyLowerThird(2, theme.lt); }
		if (targets.date) { applyDate(theme.date); }
		localStorage.setItem("alt-last-theme", themeId);
		return true;
	};

	function buildPicker() {
		var $box = $("#theme-chips");
		if (!$box.length) { return; }
		var last = localStorage.getItem("alt-last-theme");
		ALT_THEMES.forEach(function (t) {
			var $chip = $('<button type="button" class="theme-chip"></button>')
				.attr("data-theme", t.id)
				.attr("title", "Appliquer le thème « " + t.name + " »")
				.append($('<span class="theme-swatch"></span>').css({ background: "linear-gradient(135deg," + t.swatch[0] + " 55%," + t.swatch[1] + " 55%)" }))
				.append($("<span class='theme-name'></span>").text(t.name));
			if (t.id === last) { $chip.addClass("active"); }
			$chip.on("click", function () {
				var targets = {
					1: $("#theme-target-1").is(":checked"),
					2: $("#theme-target-2").is(":checked"),
					date: $("#theme-target-date").is(":checked")
				};
				if (window.applyAltTheme(t.id, targets)) {
					$(".theme-chip").removeClass("active");
					$chip.addClass("active");
				}
			});
			$box.append($chip);
		});
	}

	$(document).ready(buildPicker);
})();
