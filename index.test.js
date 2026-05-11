const { topla, carp } = require("./index");
test("topla çalışıyor", () => { expect(topla(2, 3)).toBe(5); });
test("carp çalışıyor", () => { expect(carp(4, 5)).toBe(20); });
