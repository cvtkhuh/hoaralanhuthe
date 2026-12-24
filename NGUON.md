# Nguồn và giấy phép

| Phần | Nguồn | Giấy phép |
|---|---|---|
| Nét chữ: `d/s0.json` đến `d/s15.json` | `graphics.txt` của [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), từ phông Arphic PL KaitiM GB và Arphic PL UKai, (c) 1999 Arphic Technology | [Arphic Public License](giay-phep/ARPHICPL.TXT) |
| Cấu tạo chữ: `d/chars.json`, một phần `d/bothu.json` | `dictionary.txt` của Make Me a Hanzi, từ Unihan và CJKlib | [LGPL 3 trở lên](giay-phep/LGPL.txt) |
| Nghĩa tiếng Anh trong `d/words.json` | [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Âm Hán Việt (đối chiếu) | [hanviet-pinyin-wordlist](https://github.com/ph0ngp/hanviet-pinyin-wordlist) | [MIT](giay-phep/hanviet-pinyin-wordlist-LICENSE.txt) |
| Danh sách từ theo cấp | Chuẩn GF0025-2021 | |
| Viết chữ theo nét | [Hanzi Writer 3.7.2](https://hanziwriter.org), nằm trong `ra.js` | [MIT](giay-phep/hanzi-writer-LICENSE.txt) |
| Giọng đọc tiếng Trung: `d/tieng/f*`, `d/tieng/m*` | Giọng tổng hợp, làm bằng [Kokoro-82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) | [Apache 2.0](giay-phep/Apache-2.0.txt) |
| Lồng tiếng Việt: `d/tieng/v*` | Giọng tổng hợp, làm bằng [VieNeu-TTS v3 Turbo](https://github.com/pnnbao97/VieNeu-TTS) và MOSS-Audio-Tokenizer-Nano | [Apache 2.0](giay-phep/Apache-2.0.txt), [ghi chú](giay-phep/VieNeu-TTS-NOTICE.txt) |
| Phòng karaoke | Video nhúng từ YouTube, bản quyền thuộc các hãng nhạc; game không chứa bản thu hay lời bài hát | Theo điều khoản của YouTube |
| Phông chữ | Be Vietnam Pro, Noto Serif SC, tải từ Google Fonts | SIL OFL 1.1 |

Thay đổi so với bản gốc (tháng 12 năm 2026): chỉ giữ các chữ cần dùng, chuyển sang JSON và chia thành nhiều file; hình nét giữ nguyên. Các file dữ liệu này tiếp tục theo giấy phép gốc của chúng.

Các giọng đọc đều là giọng máy tổng hợp, không phải người thật đọc; mỗi câu đã được máy nghe lại và so với chữ.

Truyện, tranh vẽ, âm thanh và lời giải thích bộ thủ được làm riêng cho công cụ này.
