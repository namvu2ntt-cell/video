const assert = require("node:assert/strict");
const S = require("../../web/src/chibi.html");
const first = (text) => S.parse(text).loi[0];
assert.equal(S.places.length, 15);
assert.equal(S.cast.length, 10);
assert.equal(Object.keys(S.moves).length, 40);
S.places.forEach((p, i) =>
  assert.equal(first("CẢNH: " + S.label(p) + " | Nam\nNam: Chào!").room, i),
);
for (const [key, m] of Object.entries(S.moves)) {
  const row = first("[Trang: " + S.label(m) + "]\nHuy: Chào cậu.");
  assert.equal(row.action, key);
  assert.equal(row.actor, 6);
  assert.equal(row.lead, 0);
}
S.cast.forEach((name, i) => {
  const code = "sp_" + String(i).padStart(20, "0");
  const row = first(
    "TÊN: Mẫu " + i + "\nCẬN: Gel [" + code + "_100]\n" + name + ": Đây nè!",
  );
  assert.equal(row.lead, i);
  assert.equal(row.photo.id, code);
});
assert.deepEqual(S.parse("CẬN: gel\nKỂ: Nhìn này").thieuAnh, ["gel"]);
assert.throws(() => S.parse("CẬN: gel [sp_0123456789abcdefabcd_100]"));
assert.equal(first("VAI: Tú = Trang\nTú: Chào bạn.").lead, 6);
assert.equal(first("Minh rửa mặt.").room, 7);
assert.equal(first("Linh và Huy đọc sách ở thư viện.").lead, 5);
assert.equal(
  first("CẢNH: sân trường | Huy, Linh, Trang\nTrang: Xin chào!").ids.length,
  2,
);
assert.equal(
  S.parse("ĐẾM: 3\nKỂ: Một câu\nBÀI FACEBOOK: Nội dung").loi.length,
  1,
);
console.log("OK 10 mẫu, 15 cảnh, 40 động tác, ảnh và lời thoại");
