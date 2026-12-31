var removeAccents = require("./");

test("remove accents from string", function () {
	var input =
		"ÀÁÂÃÄÅẤẮÆẦẰẢẠẨẪẬÇḈÈÉÊËẾḖỀḔẺẼẸỂỄỆÌÍÎÏḮỈỊÐÑÒÓÔÕÖØỐṌṒỎỌỔỖỘỜỞỠỚỢÙÚÛÜỦỤỬỮỰÝàáâãäåấắæầằảạẩẫậáçḉèéêëếḗềḕẻẽẹểễệìíîïḯỉịñòóôõöøốṍṓỏọổỗộờởỡớợùúûüủụửữựýÿĀāĂăĄąĆćĈĉĊċČčĎďĐđĒēĔĕĖėĘęĚěĜĝĞğĠġĢģǴǵĤĥĦħĨĩĪīĬĭĮįİıĲĳĴĵĶķḰḱĹĺĻļĽľĿŀŁłḾḿŃńŅņŇňŉŌōŎŏŐőŒœŔŕŖŗŘřŚśŜŝŞşŠšṢṣŢţŤťŦŧŨũŪūŬŭŮůŰűŲųŴŵẂẃŶŷŸŹźŻżŽžſƒƠơƯưǍǎǏǐǑǒǓǔǕǖǗǘǙǚǛǜỨứṸṹǺǻǼǽǾǿðÞþṔṕṤṥX́x́ЃѓЌќA̋a̋E̋e̋I̋i̋ǸǹỒồṐṑỪừẀẁỲỳȀȁȄȅȈȉȌȍȐȑȔȕẲẴẶḜẳẵặḝC̆c̆ḪḫK̆k̆M̆m̆N̆n̆P̆p̆R̆r̆T̆t̆V̆v̆X̆x̆Y̆y̆ȂȆȊȎȃȇȋȏȒȓȖȗșțȘȚB̌b̌F̌f̌ǦǧȞȟJ̌ǰǨǩM̌m̌P̌p̌Q̌q̌ṦṧV̌v̌W̌w̌X̌x̌Y̌y̌A̧a̧B̧b̧ḐḑȨȩƐ̧ɛ̧ḨḩI̧i̧Ɨ̧ɨ̧M̧m̧O̧o̧Q̧q̧U̧u̧X̧x̧Z̧z";
	var output = removeAccents(input);
	var expected =
		"AAAAAAAAAEAAAAAAACCEEEEEEEEEEEEEEIIIIIIIDNOOOOOOOOOOOOOOOOOOOUUUUUUUUUYaaaaaaaaaeaaaaaaaacceeeeeeeeeeeeeeiiiiiiinooooooooooooooooooouuuuuuuuuyyAaAaAaCcCcCcCcDdDdEeEeEeEeEeGgGgGgGgGgHhHhIiIiIiIiIiIJijJjKkKkLlLlLlLlLlMmNnNnNnnOoOoOoOEoeRrRrRrSsSsSsSsSsTtTtTtUuUuUuUuUuUuWwWwYyYZzZzZzsfOoUuAaIiOoUuUuUuUuUuUuUuAaAEaeOodTHthPpSsXxГгКкAaEeIiNnOoOoUuWwYyAaEeIiOoRrUuAAAEaaaeCcHhKkMmNnPpRrTtVvXxYyAEIOaeioRrUustSTBbFfGgHhJjKkMmPpQqSsVvWwXxYyAaBbDdEeEeHhIiIiMmOoQqUuXxZz";

	expect(output).toBe(expected);
});

test("remove accents from every letter that Unicode builds on a Latin one", function () {
	var missing = [];

	// Latin-1 Supplement, Latin Extended-A and B, Latin Extended Additional
	[[0x00c0, 0x024f], [0x1e00, 0x1eff]].forEach(function (range) {
		for (var code = range[0]; code <= range[1]; code++) {
			var letter = String.fromCharCode(code);
			var base = letter.normalize("NFD").charAt(0);

			if (base !== letter && /[a-z]/i.test(base) && removeAccents(letter) !== base) {
				missing.push(letter);
			}
		}
	});

	expect(missing).toEqual([]);
});

test("remove accents from words", function () {
	expect(removeAccents("Nguyễn Thị Mỹ Thủy")).toBe("Nguyen Thi My Thuy");
	expect(removeAccents("Kỷ, Kỵ, Mỵ")).toBe("Ky, Ky, My");
	expect(removeAccents("Muḥammad, Ṭāhā, Ṛgveda")).toBe("Muhammad, Taha, Rgveda");
	expect(removeAccents("Ǣ ǣ")).toBe("AE ae");
});

test("remove cyrillic accents from string", function () {
	var input = "ЁёЙй";
	var output = removeAccents(input);
	var expected = "ЕеИи";

	expect(output).toBe(expected);
});

test("do not modify non-accented strings", function () {
	var input =
		"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789.,:;~`!@#$%^&*()-_=+[]{}'\"|\\<>?/eEиИ";
	var output = removeAccents(input);

	expect(output).toBe(input);
});

test(".has can detect accents", function () {
	expect(removeAccents.has("À")).toBe(true);
	expect(removeAccents.has("Löwe")).toBe(true);

	expect(removeAccents.has("A")).toBe(false);
	expect(removeAccents.has("Panther")).toBe(false);
});

test(".remove method", function () {
	expect(removeAccents.toString()).toBe(removeAccents.remove.toString());

	expect(removeAccents.remove("cat")).toBe("cat");
	expect(removeAccents.remove("Pokémon")).toBe("Pokemon");
});

// See https://github.com/tyxla/remove-accents/issues/12
test("ß is not accented", function () {
	expect(removeAccents.remove("Straße")).toBe("Straße");
});
